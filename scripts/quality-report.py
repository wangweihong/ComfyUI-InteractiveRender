"""Full-resolution auxiliary SSIM and a local review index. Never changes captures."""
from pathlib import Path
import json, html, sys
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1]
visual=root/'tests/visual'
output=root/'.local/quality';output.mkdir(parents=True,exist_ok=True)
angles=['front','left','right','top','bottom','diagonal','back']
fixtures=['qwen-anime-card','qwen-wide-illustration','qwen-realistic-style-card']
weights=np.exp(-np.arange(-5,6,dtype=np.float64)**2/(2*1.5**2));weights/=weights.sum()
def blur(a):
    for axis in (0,1):
        pads=[(0,0),(0,0)];pads[axis]=(5,5);p=np.pad(a,pads,mode='reflect');out=np.zeros_like(a)
        for i,w in enumerate(weights):
            slices=[slice(None),slice(None)];slices[axis]=slice(i,i+a.shape[axis]);out+=w*p[tuple(slices)]
        a=out
    return a

def ssim(x,y):
    ux,uy=blur(x),blur(y);xx,yy,xy=blur(x*x)-ux*ux,blur(y*y)-uy*uy,blur(x*y)-ux*uy
    c1,c2=(.01*255)**2,(.03*255)**2
    return float((((2*ux*uy+c1)*(2*xy+c2))/((ux*ux+uy*uy+c1)*(xx+yy+c2)))[5:-5,5:-5].mean())
assert abs(ssim(np.zeros((32,32)),np.zeros((32,32)))-1)<1e-12
assert abs(ssim(np.zeros((32,32)),np.full((32,32),255.))-(.01**2/(1+.01**2)))<1e-12

def luma(path):
    im=Image.open(path).convert('RGBA');stage=Image.new('RGBA',im.size,(20,26,35,255));rgb=np.asarray(Image.alpha_composite(stage,im).convert('RGB'),dtype=np.float64)
    return rgb@np.array([.2126,.7152,.0722])
if '--reuse-metrics' in sys.argv:
    rows=json.loads((output/'fix10/ssim.json').read_text())['rows']
else:
    rows=[]
    for fixture in fixtures:
        for angle in angles:
            base=luma(visual/f'reference/captures/local/chromium/{fixture}/{angle}.canvas.png')
            for engine,folder in [('before','baseline/interactive-render/captures'),('after','actual')]:
                actual=luma(visual/f'{folder}/chromium/{fixture}/{angle}.canvas.png');assert actual.shape==base.shape
                rows.append({'fixture':fixture,'angle':angle,'engine':engine,'width':base.shape[1],'height':base.shape[0],'ssim':ssim(base,actual),'meanAbsoluteLumaError':float(np.abs(base-actual).mean())})
    report={'method':'Full-resolution single-scale SSIM, Gaussian11 sigma1.5, population moments, valid 5px-border crop, K1=.01/K2=.03/L=255; encoded Rec709-weighted grayscale after common #141a23 alpha stage. No downsampling. Auxiliary only; includes geometry/material/host differences; no acceptance threshold.', 'source':'https://ece.uwaterloo.ca/~z70wang/research/ssim/','rows':rows}
    (output/'fix10').mkdir(exist_ok=True);(output/'fix10/ssim.json').write_text(json.dumps(report,indent=2)+'\n')
recipes=json.loads((root/'examples/real-workflows.json').read_text());links=''.join(f'<a href="../acceptance/{r["name"]}.html">{html.escape(r["name"])}<small>{html.escape(r["notes"])}</small></a>' for r in recipes)
metric_rows=''.join(f'<tr><td>{html.escape(f)}</td><td>{np.mean([r["ssim"] for r in rows if r["fixture"]==f and r["engine"]=="before"]):.5f}</td><td>{np.mean([r["ssim"] for r in rows if r["fixture"]==f and r["engine"]=="after"]):.5f}</td></tr>' for f in fixtures)
page='''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>P4.5 真实素材修复审阅</title><style>body{max-width:1250px;margin:28px auto;padding:0 20px;background:#141a23;color:#eee;font:16px/1.6 system-ui}a{color:#a8d9ff}nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px}nav a{display:block;padding:14px;background:#202d3b;border-radius:10px;text-decoration:none}small{display:block;color:#becbda}img,video{max-width:100%;height:auto}table{border-collapse:collapse}td,th{padding:8px 16px;border:1px solid #53647a}h2{margin-top:2em}</style><h1>P4.5 真实素材修复审阅</h1><p>以本地成熟 ComfyUI-HoloCard 为主要对照；仅 Chromium。真人/VLM 暂缓。以下为本机私有素材，未发布到公网。</p><h2>直接运行</h2><p>移动指针或拖动，Enter 翻面，回正按钮。先刷新 ComfyUI，再打开“002 i2i / 交互式引擎 / 真实素材”。</p><nav>'''+links+'''</nav><h2>三种风格：本地原版 / 修复前 / 修复后</h2><p>点击可查看大图；完整固定角度原图保留，未覆盖冻结基线。旧版无法表达相同的透视参数，所列为其原始实现行为；原版与修复版使用等效相机/光效。</p><a href="fix09/three-styles-comparison.jpg"><img src="fix09/three-styles-comparison.jpg" alt="三种风格前后比较"></a><p><a href="../../tests/visual/comparison/index.html">所有固定角度的完整分辨率对比与差分</a></p><h2>交互同轨迹视频</h2><video controls preload="metadata" src="fix06/comparison.mp4"></video><p>原版固定步长和修复版按时间平滑；全分辨率软件渲染存在GPU等待，视频不能证明物理GPU帧率。</p><h2>光栅切换边界</h2><img loading="lazy" src="fix07/boundary-comparison.jpg" alt="边界重置修复"><p><a href="fix07/scans.json">2/3/16帧往返扫描数据</a> · <a href="fix07/before-after-mapping.json">映射根因与修复值</a></p><h2>辅助 SSIM</h2><table><tr><th>素材</th><th>修复前对原版</th><th>修复后对原版</th></tr>'''+metric_rows+'''</table><p>七个角度算术均值，仅辅助观察，不是光学质量通过阈值。按原始渲染分辨率计算，没有缩图。灰度、背景及边界规则见 <a href="fix10/ssim.json">完整方法/逐角度数据</a>。算法来源：<a href="https://ece.uwaterloo.ca/~z70wang/research/ssim/">Wang 等，SSIM</a>。</p><h2>验证和边界</h2><p><a href="fix10/performance.json">软件性能基线</a> · <a href="fix10/hardware-performance.json">RTX5090D性能实测</a> · <a href="fix08/parity-dpr1.json">DPR1 三宿主精确一致</a> · <a href="fix08/parity-dpr2.json">DPR2 三宿主精确一致</a> · <a href="../../docs/render-quality-progress.md">逐项修复记录</a></p><p>最终视觉验收仍由素材所有者确认。真实手机与传感器尚未验收；物理GPU结果以RTX5090D实测文件为准，其他GPU未验收。二次元832×1232、写实风944×1680仍为原始尺寸；16帧1024×1536为现有鸟类素材的连续原生像素相机裁切，不是新生成人物动作。高级非正常混合模式下的所有HDR组合未逐项视觉认证。</p></html>'''
(output/'index.html').write_text(page)
print(output/'index.html')
for fixture in fixtures:
 print(fixture,{engine:round(np.mean([r['ssim'] for r in rows if r['fixture']==fixture and r['engine']==engine]),5) for engine in ('before','after')})
