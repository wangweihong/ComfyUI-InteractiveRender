"""Local real-art APIs; original files referenced via the media library, no generation."""
from pathlib import Path
import json, shutil, os, subprocess
root = Path(__file__).resolve().parents[1]
output = Path('/media/wwhvw/备份/comfyui/output')
server = Path('/root/ComfyUI/output')
runtime = output/'images/qwen-image-2.1/interactive-render-quality'
if not runtime.exists():
    # ComfyUI's output parent is owned by the container. Create/chown only this
    # new task-owned runtime directory; never change existing asset permissions.
    subprocess.run(['docker','exec',os.environ.get('IR_CONTAINER','comfyui-test-cu130-megapak-pt211'),'python3.13','-c',
        'import os,sys; p=sys.argv[1]; os.mkdir(p); os.chown(p,int(sys.argv[2]),int(sys.argv[3]))',
        str(server/runtime.relative_to(output)),str(os.getuid()),str(os.getgid())],check=True)
workflows = root/'examples/workflows'
recipes = []
def keep_copy(src, dst):
    dst.parent.mkdir(parents=True, exist_ok=True)
    if dst.exists():
        assert dst.read_bytes() == src.read_bytes(), f'Refuse to replace differing runtime asset: {dst}'
    else: shutil.copyfile(src, dst)
def server_path(p): return str(server/p.relative_to(output))
class Graph:
    def __init__(self, name): self.name, self.api = name, {}
    def add(self, cls, title, pos, **inputs):
        key = str(len(self.api)+1)
        self.api[key] = {'class_type':cls,'inputs':inputs,'_meta':{'title':title,'ir_pos':pos}}
        return [key, 0]
    def load(self, path, label, y):
        entry = self.add('ToolBoxMediaLibrary','tb-media-library - '+label,[0,y],file_path=server_path(path),asset_id='')
        return self.add('ToolBoxLoadImagePath','tb-load-image-path - '+label,[400,y],path=entry)
    def image(self, load, id, y):
        return self.add('IRImageLayer','IR Image Layer - '+id,[760,y],image=load,mask=[load[0],1],layer_id=id,mask_mode='inverted_alpha')
    def transform(self, layer, w, h, z, y, dx=0, dy=0, overflow='transparent'):
        return self.add('IRLayerTransform','IR Layer Transform - 深度与位置',[1100,y],layer=layer,x=w/2+dx,y=h/2+dy,scale_x=1,scale_y=1,rotation=0,anchor_x=.5,anchor_y=.5,z=z,overflow=overflow,clip_to_card=True)
    def finish(self, layers, w, h, back=None, frame=None, bloom=False, camera=True):
        merged=None
        for i,l in enumerate(layers):
            merged=self.add('IRMergeLayers','IR Merge Layers - 显式图层顺序',[1900,i*220],layer=l,**({'layers':merged} if merged else {}))
        scene=self.add('IRCreateScene','IR Create Scene - 原始尺寸画布',[2250,0],layers=merged,name=self.name,width=w,height=h,background='#00000000')
        if bloom: scene=self.add('IRSceneBloom','IR Scene Bloom - 原版双尺度光晕',[2250,300],scene=scene,intensity=1)
        kwargs={}
        if back: kwargs['back']=back
        if frame: kwargs.update(frame=frame,frame_mask=[frame[0],1],frame_mask_mode='inverted_alpha')
        scene=self.add('IRCardPresentation','IR Card Presentation - 共享透视与边框',[2600,0],scene=scene,corner_radius=0,max_rotation=32,projection='perspective' if camera else 'flat',camera_distance=6,framing=1.12,**kwargs)
        for i,(cls,caption) in enumerate([('IRPreviewScene','交互预览'),('IRExportHTML','离线单文件'),('IRExportPackage','可移植场景包')]):
            self.add(cls,{'IRPreviewScene':'IR Preview Scene','IRExportHTML':'IR Export HTML','IRExportPackage':'IR Export Package'}[cls]+' - '+caption,[3000,i*460],scene=scene,**({} if cls=='IRPreviewScene' else {'filename':self.name}))
    def save(self, notes):
        (workflows/(self.name+'.api.json')).write_text(json.dumps(self.api,ensure_ascii=False,indent=2)+'\n')
        recipes.append({'name':self.name,'notes':notes,'nodes':len(self.api)})

def holo(fixture_id, name, mode='holo'):
    fixture=json.loads((root/f'tests/visual/fixtures/{fixture_id}/fixture.json').read_text());w,h=fixture['width'],fixture['height'];gap=1.6*.18*w/2
    g=Graph(name);loads={role:g.load(Path(fixture['assets'][role]['source']),role,i*500) for i,role in enumerate(['background','subject','text','frame','back'])}
    if mode == 'holo':
        structure=runtime/fixture_id/'structure.png';keep_copy(root/f'tests/visual/fixtures/{fixture_id}/assets/structure.png',structure)
        structure_load=g.load(structure,'结构轮廓',2500)
    layers={};shadow_layers={}
    for i,role in enumerate(['background','subject','text','frame']):
        y=i*650;l=g.image(loads[role],role,y);l=g.transform(l,w,h,[-gap,-gap*.25,-gap*.08,0][i],y,overflow='clamp' if i==0 else 'transparent')
        if mode in ['holo','material']:
            intensity=1 if mode=='holo' or role=='frame' else 0
            l=g.add('IRLayerHolographic','IR Layer Holographic - '+role,[1450,y],layer=l,intensity=intensity,mask_mode='alpha',foil=1 if i<2 or mode=='material' else 0,glitter=.12 if i==0 else 0,stars=0,glare=.12 if i<2 else .035)
            if role=='subject' and mode=='holo': l=g.add('IRLayerContourGlow','IR Layer Contour Glow - 对齐主体结构',[1450,y+300],layer=l,intensity=.15,mask_mode='inverted_alpha',mask=[structure_load[0],1])
        layers[role]=l
    for i,(caster,receiver,dx,dy,softness,opacity) in enumerate([('subject','background',gap*.12,gap*.18,2+1.6*.18*8,.32),('text','subject',gap*.03,gap*.04,2,.18),('frame','text',gap*.02,gap*.025,2,.18)]):
        y=3000+i*600;l=g.image(loads[caster],'shadow_'+caster,y);z={'background':-gap,'subject':-gap*.25,'text':-gap*.08}[receiver]+w*.0005
        l=g.transform(l,w,h,z,y,dx,dy)
        shadow_layers[caster]=g.add('IRLayerBlend','IR Layer Blend - 独立投影',[1450,y],layer=l,blend_mode='shadow',shadow_opacity=opacity,shadow_softness=softness)
    g.finish([layers['background'],shadow_layers['subject'],layers['subject'],shadow_layers['text'],layers['text'],shadow_layers['frame'],layers['frame']],w,h,back=loads['back'],frame=loads['frame'],bloom=mode=='holo')
    g.save(f'原始{w}×{h}；Depth等效1.6；本地成熟节点相同相机/光效/投影；'+('仅边框镭射' if mode=='material' else mode))
for fixture,name in [('qwen-anime-card','03_holo_card_anime_real'),('qwen-wide-illustration','03_holo_card_game_style_real'),('qwen-realistic-style-card','03_holo_card_realistic_real')]:holo(fixture,name)
holo('qwen-anime-card','04_material_holo_card_real','material')
holo('qwen-anime-card','02_parallax_scene_real','parallax')
# Transparent subject detail viewer, native size and scale, no foil/glow.
f=json.loads((root/'tests/visual/fixtures/qwen-anime-card/fixture.json').read_text());g=Graph('08_character_viewer_real');l=g.load(Path(f['assets']['subject']['source']),'原始透明主体',0);g.finish([g.image(l,'subject',0)],f['width'],f['height']);g.save('832×1232原始主体，无光效；透明边缘检查')
# Prepared private sequences: each folder has only its intended ordered frames.
prepared=root/'.local/quality/fix07/fixtures'
for kind,prefix,count in [('art','frame',16),('background','background',16),('mask','mask',16),('people','person',3)]:
    for i in range(count):
        name=f'{prefix}-{i:02d}.png' if count==16 else f'{prefix}-{i}.png'
        keep_copy(prepared/name,runtime/'sequence'/kind/f'{i:02d}.png')
for name,animate,discrete in [('05_lenticular_card_real',False,True),('06_motion_lenticular_real',False,False),('07_animated_card_real',True,False)]:
    g=Graph(name);layers=[]
    for index,kind in enumerate(['people'] if discrete else ['background','art']):
        load=g.add('VHS_LoadImagesPath','Load Images (Path) - 按名称顺序批量读取',[0,index*700],directory=server_path(runtime/'sequence'/kind),image_load_cap=3 if discrete else 16,skip_first_images=0,select_every_nth=1)
        l=g.add('IRSequenceLayer','IR Sequence Layer - 原始分辨率共享序列',[500,index*700],images=load,mask=[load[0],1],layer_id=kind,mask_mode='inverted_alpha')
        if animate:l=g.add('IRLayerAnimation','IR Layer Animation - 12fps时间驱动',[1200,index*700],layer=l,fps=12,loop=True)
        else:l=g.add('IRLayerLenticular','IR Layer Lenticular - 连续角度驱动',[1200,index*700],layer=l,axis='yaw',min_angle=-30,max_angle=30,transition='stripe' if discrete else 'crossfade',width_degrees=6 if discrete else 4,lens_density=120)
        if kind=='art':
            masks=g.add('VHS_LoadImagesPath','Load Images (Path) - 同步结构序列',[0,1600],directory=server_path(runtime/'sequence/mask'),image_load_cap=16,skip_first_images=0,select_every_nth=1)
            l=g.add('IRSequenceMaterialMasks','IR Sequence Material Masks - 逐帧对齐发光',[850,1600],layer=l,masks=[masks[0],1],target='emissionFrames',mask_mode='inverted_alpha')
            l=g.add('IRLayerContourGlow','IR Layer Contour Glow - 微量结构光',[1500,700],layer=l,intensity=.15,mask_mode='alpha')
        layers.append(l)
    g.finish(layers,1024,1536,bloom=not discrete)
    g.save('1024×1536；'+('三张不同现有插画，保留比例不放大，透明补画布' if discrete else '16帧原生像素连续相机裁切，非新生成人物动画；06/07同源'))
(root/'examples/real-workflows.json').write_text(json.dumps(recipes,ensure_ascii=False,indent=2)+'\n')
print('\n'.join(r['name'] for r in recipes))
