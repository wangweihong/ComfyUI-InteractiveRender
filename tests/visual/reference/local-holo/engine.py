"""In-memory five-layer Holo Card preview. No file exports."""
import base64
from collections import OrderedDict
import io
import json
from pathlib import Path
import secrets
import threading
import time
import numpy as np
from PIL import Image, ImageChops, ImageFilter, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent
ROLES = ('subject', 'back', 'background', 'text', 'frame')
DISPLAY_MODES = {'完整显示': 'contain', '等比例铺满': 'cover', '拉伸铺满': 'stretch'}

class PreviewCache:
    def __init__(self, max_bytes=128 * 1024 * 1024, ttl=3600):
        self.items = OrderedDict()
        self.max_bytes, self.ttl = max_bytes, ttl
        self.lock = threading.Lock()
    def put(self, html):
        data = html.encode('utf-8')
        if len(data) > self.max_bytes:
            raise ValueError('预览过大，请降低生成分辨率')
        with self.lock:
            self._prune()
            while self.items and sum(len(v[1]) for v in self.items.values()) + len(data) > self.max_bytes:
                self.items.popitem(last=False)
            token = secrets.token_urlsafe(18)
            self.items[token] = (time.monotonic(), data)
            return token
    def _prune(self):
        now = time.monotonic()
        for key in list(self.items):
            if now - self.items[key][0] > self.ttl:
                del self.items[key]
    def get(self, token):
        with self.lock:
            self._prune()
            value = self.items.get(token)
            if value is None:
                return None
            self.items.move_to_end(token)
            self.items[token] = (time.monotonic(), value[1])
            return value[1]

CACHE = PreviewCache()

def validate_layers(layers):
    size = layers['subject'].size
    if min(size) < 1 or size[0] * size[1] > 24_000_000:
        raise ValueError('预览画布须为 1 至 2400 万像素')
    for role in ROLES:
        image = layers[role]
        if image.size != size:
            raise ValueError(f'{role} 尺寸与主体不同，不自动缩放或裁切')
        if role in ('subject', 'text', 'frame'):
            if image.mode != 'RGBA':
                raise ValueError(f'{role} 需要真实透明通道')
            low, high = image.getchannel('A').getextrema()
            if low == 255 or high == 0:
                raise ValueError(f'{role} 必须同时包含可见内容与透明区域')
        elif image.convert('RGBA').getchannel('A').getextrema()[0] < 255:
            raise ValueError(f'{role} 必须为完整的不透明底图')
    return size

def data_url(image):
    buf = io.BytesIO()
    image.save(buf, format='PNG')
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode('ascii')

def _largest_region(mask):
    """Measure the largest 4-connected region with scanline runs, without SciPy."""
    parents, areas, bounds = [], [], []

    def root(label):
        while parents[label] != label:
            parents[label] = parents[parents[label]]
            label = parents[label]
        return label

    previous = []
    for y, row in enumerate(np.asarray(mask) > 0):
        edges = np.flatnonzero(np.diff(np.pad(row.astype(np.int8), (1, 1))))
        current, j = [], 0
        for start, end in zip(edges[::2], edges[1::2]):
            start, end = int(start), int(end)
            label = len(parents)
            parents.append(label)
            areas.append(end - start)
            bounds.append((start, y, end, y + 1))
            while j < len(previous) and previous[j][1] <= start:
                j += 1
            k = j
            while k < len(previous) and previous[k][0] < end:
                a, b = root(label), root(previous[k][2])
                if a != b:
                    if areas[a] < areas[b]:
                        a, b = b, a
                    parents[b] = a
                    areas[a] += areas[b]
                    ax, ay, ar, ab = bounds[a]
                    bx, by, br, bb = bounds[b]
                    bounds[a] = (min(ax, bx), min(ay, by), max(ar, br), max(ab, bb))
                k += 1
            current.append((start, end, label))
        previous = current
    roots = (i for i, parent in enumerate(parents) if i == parent)
    largest = max(roots, key=lambda i: areas[i], default=None)
    return (areas[largest], bounds[largest]) if largest is not None else (0, None)


def frame_aperture(frame):
    """Fill the actual frame's enclosed interior, preserving its soft outer edge."""
    alpha = frame.getchannel('A')
    barrier = alpha.point(lambda p: 255 if p >= 64 else 0)
    def fill(binary):
        outside = ImageOps.expand(binary, border=1, fill=0)
        ImageDraw.floodfill(outside, (0, 0), 128)
        return outside.point(lambda p: 0 if p == 128 else 255).crop((1, 1, frame.width + 1, frame.height + 1))
    # Ornament holes do not establish a closed card interior. Require one large
    # connected cavity before accepting the fill or deciding to skip gap repair.
    for repair in (False, True):
        boundary = barrier
        if repair:
            # Close only one-pixel extraction gaps; keep the actual outer shape.
            boundary = barrier.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
        solid = fill(boundary)
        area, box = _largest_region(ImageChops.subtract(solid, boundary))
        if (box is not None and area >= frame.width * frame.height * .1
                and box[2] - box[0] >= frame.width * .35
                and box[3] - box[1] >= frame.height * .35):
            break
    else:
        raise ValueError('边框未围合出有效卡面，微缝修补后仍无法识别主要内部区域，请使用闭合边框图层')
    edge_alpha = ImageChops.multiply(alpha, solid.filter(ImageFilter.MaxFilter(5)))
    coverage = ImageChops.lighter(solid.filter(ImageFilter.GaussianBlur(.4)), edge_alpha)
    aperture = Image.new('RGBA', frame.size, 'white')
    aperture.putalpha(coverage)
    return aperture

def build_preview(layers, name, structure_mask=None, depth=1.6, contour_glow=.15, include_html=False, default_fullscreen=False, default_fill=True, display_mode='等比例铺满'):
    if display_mode not in DISPLAY_MODES:
        raise ValueError('无效的显示模式')
    size = validate_layers(layers)
    alpha = layers['subject'].getchannel('A')
    if structure_mask is None:
        binary = alpha.point(lambda p: 255 if p >= 128 else 0)
        mask = ImageChops.subtract(binary, binary.filter(ImageFilter.MinFilter(7))).filter(ImageFilter.GaussianBlur(.45))
    else:
        if structure_mask.size != size:
            raise ValueError('轮廓遮罩必须与主体同尺寸')
        mask = structure_mask.convert('L')
    structure = Image.new('RGBA', size, 'white')
    structure.putalpha(ImageChops.multiply(mask, alpha))
    aperture = frame_aperture(layers['frame'])
    manifest = {'name':str(name)[:200], 'width':size[0], 'height':size[1],
                'assets':{'character':data_url(layers['subject']), 'background':data_url(layers['background']),
                          'text':data_url(layers['text']), 'frame':data_url(layers['frame']),
                          'back':data_url(layers['back']), 'structure':data_url(structure),
                          'cardMask':data_url(aperture), 'backMask':data_url(ImageOps.mirror(aperture))},
                'renderer':'z-layers-v1', 'defaults':{'depth':float(depth), 'contourGlow':float(contour_glow),
                                                     'fullscreen':bool(default_fullscreen), 'fill':bool(default_fill),
                                                     'displayMode':DISPLAY_MODES[display_mode]}}
    encoded = json.dumps(manifest, ensure_ascii=True).replace('<', '\\u003c')
    renderer = (ROOT/'renderer/renderer.js').read_text().replace('export async function createCardRenderer', 'async function createCardRenderer').replace('export function createCardScene', 'function createCardScene')
    # Bundle as a classic script: local phone browsers need no module loader,
    # network imports, or top-level-await support to open the saved HTML.
    viewer = (ROOT/'renderer/viewer.js').read_text()
    start = viewer.index('  const query = location.search;')
    end = viewer.index('  // The embedded 3D viewer', start)
    viewer = viewer[:start] + '  const factory = globalThis.HOLO_CREATE_RENDERER;\n  const manifest = globalThis.HOLO_MANIFEST;\n' + viewer[end:]
    script = 'globalThis.HOLO_MANIFEST='+encoded+';\n'+renderer+'\nglobalThis.HOLO_CREATE_RENDERER=createCardRenderer;\n(async function(){\n'+viewer+'\n})().catch(function(error){var s=document.querySelector(".status");s.hidden=false;s.textContent="闪卡启动失败："+error.message;});'
    html = (ROOT/'renderer/index.html').read_text().replace('<link rel="stylesheet" href="viewer.css?access=__ACCESS__">', '<style>'+(ROOT/'renderer/viewer.css').read_text()+'</style>')
    html = html.replace('<script type="module" src="viewer.js?access=__ACCESS__"></script>', '<script>'+script+'</script>')
    token = CACHE.put(html)
    record = {'name':str(name)[:200], 'width':size[0], 'height':size[1], 'url':'/holo-card/preview/'+token}
    return (record, html) if include_html else record
