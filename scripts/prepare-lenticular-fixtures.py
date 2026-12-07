"""Private real-image sequence fixtures. No network, generation or source replacement."""
from pathlib import Path
from PIL import Image, ImageFilter
import json, hashlib
root=Path(__file__).resolve().parents[1]
source=Path('/media/wwhvw/备份/comfyui/output/images/qwen-image-2.1/flashcard')
out=root/'.local/quality/fix07/fixtures';out.mkdir(parents=True,exist_ok=True)
provenance=[]
for i,n in enumerate((14,8,9)):
 p=source/f'01_主体_{n:05d}_.png';im=Image.open(p).convert('RGBA')
 original=im.size;factor=min(1,1024/im.width,1536/im.height)
 if factor<1: im=im.resize((round(im.width*factor),round(im.height*factor)),Image.Resampling.LANCZOS)
 canvas=Image.new('RGBA',(1024,1536));canvas.alpha_composite(im,((1024-im.width)//2,(1536-im.height)//2));canvas.save(out/f'person-{i}.png')
 provenance.append({'path':str(p),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'originalDimensions':original,'derivation':'aspect-preserving downscale only when needed; transparent padding to 1024x1536, no upscaling'})
fixture=root/'tests/visual/fixtures/qwen-photo-bird-run3/assets'
# Continuous camera animation: crop native 1280x1706 without scaling. It is
# deliberately labelled camera motion, not newly generated character motion.
subject=Image.open(fixture/'subject.png').convert('RGBA')
bg=Image.open(fixture/'background.png').convert('RGBA')
for i in range(16):
 x=round(256*i/15);y=round(170*i/15);box=(x,y,x+1024,y+1536)
 c=subject.crop(box);c.save(out/f'frame-{i:02d}.png')
 bg.crop(box).save(out/f'background-{i:02d}.png')
 a=c.getchannel('A');edge=Image.new('RGBA',c.size,'white');
 # Alpha contour derived after the same crop, so auxiliary content follows it.
 from PIL import ImageChops
 edge.putalpha(ImageChops.subtract(a.filter(ImageFilter.MaxFilter(3)),a.filter(ImageFilter.MinFilter(3))))
 edge.save(out/f'mask-{i:02d}.png')
for role in ('subject','background'):
 p=fixture/f'{role}.png';provenance.append({'path':str(p),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'derivation':'16 continuous native-pixel camera crops, x=0..256/y=0..170, 1024x1536, no scaling'})
(out/'provenance.json').write_text(json.dumps(provenance,ensure_ascii=False,indent=2)+'\n')
print(out)

assert len({hashlib.sha256((out/f'person-{i}.png').read_bytes()).hexdigest() for i in range(3)})==3, 'Discrete art must actually differ'
