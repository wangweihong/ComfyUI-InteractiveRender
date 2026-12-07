# Aperture algorithm adapted from the installed Holo Card, MIT.
# Copyright (c) 2026 Holo Card contributors; see third_party/holo-card-LICENSE.
import numpy as np
from PIL import Image, ImageOps, ImageDraw, ImageChops, ImageFilter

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

