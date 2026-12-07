// Fixed-UV image planes share one perspective camera and one card rotation.
// Background, character, text and frame occupy ordered Z positions.
const quadVertex = `
attribute vec2 position;
uniform mat4 mvp;
uniform vec2 planeSize, planeOffset;
uniform float planeZ, flipX, uvScale;
varying mediump vec2 uv;
void main(){
 uv=position*.5*uvScale+.5;
 vec3 point=vec3(position*planeSize+planeOffset,planeZ);
 point.x*=flipX;
 gl_Position=mvp*vec4(point,1.);
}`;
const screenVertex = `attribute vec2 position;varying mediump vec2 uv;void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
const materialFragment = `precision highp float;
varying mediump vec2 uv;
uniform sampler2D image,structureTex,bloomNear,bloomWide;
uniform vec2 view,resolution,texel;
uniform float kind,power,contourBrightness,emissionPass,shadowSoftness;
vec4 encodeHDR(vec3 c){float m=clamp(ceil(max(max(c.r,c.g),c.b)/64.*255.)/255.,1./255.,1.);return vec4(c/(64.*m),m);}
vec3 decodeHDR(vec4 c){return c.rgb*c.a*64.;}
vec3 rainbow(float t){return .52+.48*cos(6.28318*(t+vec3(0.,.33,.67)));}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float band(vec2 p){float f=p.x*.65+p.y*.4+view.x*1.9+view.y*.85;return pow(max(0.,1.-abs(fract(f+.16)-.5)*2.),3.);}
float alphaAt(vec2 p){return texture2D(image,p).a*step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);}
void main(){
 vec4 pixel=texture2D(image,uv);
 if(kind>4.5){
  vec2 r=texel*shadowSoftness;
  float a=(alphaAt(uv)*4.+alphaAt(uv+vec2(r.x,0.))*2.+alphaAt(uv-vec2(r.x,0.))*2.+alphaAt(uv+vec2(0.,r.y))*2.+alphaAt(uv-vec2(0.,r.y))*2.+alphaAt(uv+r)+alphaAt(uv-r)+alphaAt(uv+vec2(r.x,-r.y))+alphaAt(uv+vec2(-r.x,r.y)))/16.;
  gl_FragColor=vec4(0.,0.,0.,a*power);return;
 }
 float alpha=pixel.a;
 if(alpha<=0.){gl_FragColor=emissionPass>.5?encodeHDR(vec3(0.)):vec4(0.);return;}
 if(kind>3.5){gl_FragColor=vec4(pixel.rgb*alpha,alpha);return;}
 float light=band(uv);
 vec3 spectrum=rainbow((uv.x*.62+uv.y*.36+view.x*1.9+view.y*.8)*2.2);
 float line=kind>.5&&kind<1.5?texture2D(structureTex,uv).a*alpha:0.;
 vec3 emission=(spectrum*.85+vec3(.15))*line*smoothstep(.025,.42,light)*power*40.*contourBrightness;
 if(emissionPass>.5){gl_FragColor=encodeHDR(max(emission-vec3(1.),vec3(0.)));return;}
 vec3 color=pixel.rgb;
 if(kind<1.5){
  color=mix(color,color*(.64+spectrum*.7)+spectrum*.07,light*.48*power);
  if(kind<.5){
   float micro=pow(hash(floor(uv*vec2(620.,868.))),28.);
   color+=spectrum*micro*light*.12*power;
  }
 }
 float glare=pow(max(0.,1.-length((uv-vec2(.5+view.x,.6+view.y))*vec2(1.,.75))),5.);
 color+=vec3(glare*(kind<1.5?.12:.035)*power);
 vec2 screenUV=gl_FragCoord.xy/resolution;
 vec3 bloom=(decodeHDR(texture2D(bloomNear,screenUV))*.55+decodeHDR(texture2D(bloomWide,screenUV))*.8)*line*step(.00001,contourBrightness);
 vec3 linear=pow(clamp(color,0.,1.),vec3(2.2));
 vec3 combined=1.-(1.-linear)*exp(-(emission*.38+bloom*.85));
 gl_FragColor=vec4(pow(clamp(combined,0.,1.),vec3(1./2.2))*alpha,alpha);
}`;
const maskFragment = `precision highp float;
varying mediump vec2 uv;uniform sampler2D sceneTex,aperture;uniform vec2 resolution;
void main(){vec4 scene=texture2D(sceneTex,gl_FragCoord.xy/resolution);float a=texture2D(aperture,uv).a;gl_FragColor=scene*a;}`;
const blurFragment = `precision highp float; varying mediump vec2 uv;uniform sampler2D source;uniform vec2 stepSize;
vec3 decodeHDR(vec4 c){return c.rgb*c.a*64.;}
vec4 encodeHDR(vec3 c){float m=clamp(ceil(max(max(c.r,c.g),c.b)/64.*255.)/255.,1./255.,1.);return vec4(c/(64.*m),m);}
void main(){vec3 c=vec3(0.);float total=0.;for(int i=-4;i<=4;i++){float f=float(i);float w=exp(-f*f/8.);c+=decodeHDR(texture2D(source,uv+stepSize*f))*w;total+=w;}gl_FragColor=encodeHDR(c/total);}`;

function multiply(a,b){
 const result=new Float32Array(16);
 for(let col=0;col<4;col++)for(let row=0;row<4;row++){
  let value=0;for(let k=0;k<4;k++)value+=a[k*4+row]*b[col*4+k];
  result[col*4+row]=value;
 }
 return result;
}

export function createCardScene(aspect,depth,x,y,viewportAspect=1/aspect,fill=false){
 const rx=x*Math.PI/180,ry=y*Math.PI/180;
 const sx=Math.sin(rx),cx=Math.cos(rx),sy=Math.sin(ry),cy=Math.cos(ry);
 const rotateX=[1,0,0,0,0,cx,sx,0,0,-sx,cx,0,0,0,0,1];
 const rotateY=[cy,0,-sy,0,0,1,0,0,sy,0,cy,0,0,0,0,1];
 const cameraDistance=6,near=.1,far=30;
 const f=cameraDistance/(aspect*(fill?1:1.12));
 const projection=[f/viewportAspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
 const camera=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,-cameraDistance,1];
 const d=Math.max(-3,Math.min(3,Number.isFinite(depth)?depth:0));
 const gap=Math.abs(d)*.18;
 const mvp=multiply(projection,multiply(camera,multiply(rotateX,rotateY)));
 if(fill){
  // Zoom the whole camera projection, never individual layers or their UVs.
  // Fit the projected card polygon over the viewport, including its corners.
  const points=[[-1,-aspect],[1,-aspect],[1,aspect],[-1,aspect]].map(([px,py])=>{
   const w=mvp[3]*px+mvp[7]*py+mvp[15];
   return [(mvp[0]*px+mvp[4]*py+mvp[12])/w,(mvp[1]*px+mvp[5]*py+mvp[13])/w];
  });
  let zoom=1;
  for(let i=0;i<4;i++){
   const a=points[i],b=points[(i+1)%4],ex=b[0]-a[0],ey=b[1]-a[1];
   const distance=Math.abs(ex*a[1]-ey*a[0]);
   if(distance>1e-5)zoom=Math.max(zoom,(Math.abs(ex)+Math.abs(ey))/distance);
  }
  // A card seen exactly edge-on has no area; bound zoom through a flip.
  zoom=Math.min(3,zoom);
  for(const i of [0,4,8,12,1,5,9,13])mvp[i]*=zoom;
 }
 return {
  mvp,
  front:cx*cy>=0,
  view:[-sy*cx,sx],
  // At zero all layers are coplanar. Positive depth keeps the subject nearer
  // the rim; negative depth places it deeper in the recessed card interior.
  planes:{background:{z:-gap,scale:2},character:{z:-gap*(d<0?.75:.25),scale:1},text:{z:-gap*.08,scale:1},frame:{z:0,scale:1}},
  gap,
 };
}

export async function createCardRenderer(canvas,assets){
 const mobile=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
 const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:!mobile,depth:false,stencil:false,preserveDrawingBuffer:false});
 if(!gl)throw new Error('浏览器未提供 WebGL，请在 Safari 或 Chrome 中打开并检查硬件加速');
 const shaders=[],programs=[],textures=[],frames=[];
 const buffer=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
 function compile(type,source){
  if(type===gl.FRAGMENT_SHADER&&!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision)source=source.replace('precision highp float;','precision mediump float;');
  const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);shaders.push(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader)||'Shader error');
  return shader;
 }
 function program(vertex,fragment){
  const p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(p);programs.push(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)||'Shader link error');
  const uniform={};
  for(const name of ['mvp','planeSize','planeOffset','planeZ','flipX','uvScale','image','structureTex','bloomNear','bloomWide','view','resolution','texel','kind','power','contourBrightness','emissionPass','shadowSoftness','sceneTex','aperture','source','stepSize'])uniform[name]=gl.getUniformLocation(p,name);
  return {p,uniform,position:gl.getAttribLocation(p,'position')};
 }
 const material=program(quadVertex,materialFragment),finish=program(quadVertex,maskFragment),blur=program(screenVertex,blurFragment);
 function use(p){gl.useProgram(p.p);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(p.position);gl.vertexAttribPointer(p.position,2,gl.FLOAT,false,0,0);}
 function texture(filter){
  const t=gl.createTexture();textures.push(t);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;
 }
 const names=['background','character','text','frame','structure','cardMask','back','backMask'];
 const maxTexture=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),mobile?2048:4096);
 const art={};let imageWidth,imageHeight;
 // Decode/upload one layer at a time instead of retaining eight full-size
 // decoded PNGs. All layers use one scale, preserving their exact alignment.
 for(const name of names){
  const image=await new Promise((resolve,reject)=>{
   const image=new Image();
   const timer=setTimeout(()=>{image.onload=image.onerror=null;image.src='';reject(new Error('图层加载超时：'+name));},20000);
   image.onload=()=>{clearTimeout(timer);resolve(image);};
   image.onerror=()=>{clearTimeout(timer);reject(new Error('图层无法解码：'+name));};image.src=assets[name];
  });
  const scale=Math.min(1,maxTexture/Math.max(image.width,image.height),Math.sqrt((mobile?2_000_000:8_000_000)/(image.width*image.height)));
  imageWidth=Math.max(1,Math.round(image.width*scale));imageHeight=Math.max(1,Math.round(image.height*scale));
  let source=image;
  if(scale<1){source=document.createElement('canvas');source.width=imageWidth;source.height=imageHeight;source.getContext('2d').drawImage(image,0,0,imageWidth,imageHeight);}
  const t=texture(gl.LINEAR);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())throw new Error('图层纹理加载失败，设备图形内存不足：'+name);
  art[name]=t;image.src='';if(source!==image){source.width=source.height=1;}
 }
 const aspect=imageHeight/imageWidth;
 const limits=gl.getParameter(gl.MAX_VIEWPORT_DIMS);
 const maxBuffer=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),gl.getParameter(gl.MAX_TEXTURE_SIZE),limits[0],limits[1]);
 const width=mobile?Math.min(1036,Math.round(innerWidth*Math.min(devicePixelRatio||1,2))):1408;
 const renderScale=Math.min(1,maxBuffer/Math.max(width,width*aspect),Math.sqrt((mobile?1_000_000:2_000_000)/(width*width*aspect)));
 canvas.width=Math.max(1,Math.floor(width*renderScale));canvas.height=Math.max(1,Math.floor(width*aspect*renderScale));
 function target(scale){
  const w=Math.max(1,Math.round(canvas.width*scale)),h=Math.max(1,Math.round(canvas.height*scale));
  const t=texture(gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  const f=gl.createFramebuffer();frames.push(f);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('Card framebuffer unavailable');
  return {t,f,w,h};
 }
 const scene=target(1),emission=target(.5),temp=target(.5),near=target(.5),wideTemp=target(.25),wide=target(.25);
 function bind(t,unit=0){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);}
 function select(target){gl.bindFramebuffer(gl.FRAMEBUFFER,target?.f??null);gl.viewport(0,0,target?.w??canvas.width,target?.h??canvas.height);}
 function geometry(program,state,plane,flip=1,offset=[0,0]){
  const u=program.uniform;gl.uniformMatrix4fv(u.mvp,false,state.mvp);gl.uniform2f(u.planeSize,plane.scale,plane.scale*aspect);gl.uniform2fv(u.planeOffset,offset);gl.uniform1f(u.planeZ,plane.z);gl.uniform1f(u.flipX,flip);gl.uniform1f(u.uvScale,plane.scale);
 }
 function drawLayer(state,name,plane,kind,strength,glow,options={}){
  use(material);geometry(material,state,plane,options.flip??1,options.offset??[0,0]);
  const u=material.uniform;
  bind(art[name],0);bind(art.structure,1);bind(near.t,2);bind(wide.t,3);
  gl.uniform1i(u.image,0);gl.uniform1i(u.structureTex,1);gl.uniform1i(u.bloomNear,2);gl.uniform1i(u.bloomWide,3);
  gl.uniform2fv(u.view,state.view);gl.uniform2f(u.resolution,canvas.width,canvas.height);gl.uniform2f(u.texel,1/imageWidth,1/imageHeight);
  gl.uniform1f(u.kind,kind);gl.uniform1f(u.power,strength);gl.uniform1f(u.contourBrightness,glow);gl.uniform1f(u.emissionPass,options.emission?1:0);gl.uniform1f(u.shadowSoftness,options.softness??2);
  gl.drawArrays(gl.TRIANGLES,0,6);
 }
 function blurPass(source,dest,x,y){
  use(blur);select(dest);bind(source.t);gl.uniform1i(blur.uniform.source,0);gl.uniform2f(blur.uniform.stepSize,x/source.w,y/source.h);gl.drawArrays(gl.TRIANGLES,0,6);
 }
 return {
  draw(x,y,strength,depth=0,contourBrightness=.15,fill=false){
   const state=createCardScene(aspect,depth,x,y,canvas.width/canvas.height,fill);
   gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
   if(state.front&&contourBrightness>0){
    select(emission);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    drawLayer(state,'character',state.planes.character,1,strength,contourBrightness,{emission:true});
    blurPass(emission,temp,1.2,0);blurPass(temp,near,0,1.2);blurPass(near,wideTemp,5,0);blurPass(wideTemp,wide,0,2.5);
   }
   select(scene);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   if(state.front){
    const p=state.planes;
    drawLayer(state,'background',p.background,0,strength,0);
    if(state.gap>0)drawLayer(state,'character',{z:p.background.z+.001,scale:1},5,.32,0,{offset:[state.gap*.12,-state.gap*.18],softness:2+state.gap*8});
    drawLayer(state,'character',p.character,1,strength,contourBrightness);
    if(state.gap>0)drawLayer(state,'text',{z:p.character.z+.001,scale:1},5,.18,0,{offset:[state.gap*.03,-state.gap*.04],softness:2});
    drawLayer(state,'text',p.text,2,strength,0);
    if(state.gap>0)drawLayer(state,'frame',{z:p.text.z+.001,scale:1},5,.18,0,{offset:[state.gap*.02,-state.gap*.025],softness:2});
    drawLayer(state,'frame',p.frame,3,strength,0);
   }else drawLayer(state,'back',{z:0,scale:1},4,0,0,{flip:-1});
   // Composite through the projected frame aperture using the SAME camera.
   // This retains the frame's soft alpha edge and prevents every layer/light
   // from leaking beyond the rim, without screen-space UV displacement.
   gl.disable(gl.BLEND);select(null);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   use(finish);geometry(finish,state,{z:0,scale:1},state.front?1:-1);
   bind(scene.t,0);bind(state.front?art.cardMask:art.backMask,1);
   gl.uniform1i(finish.uniform.sceneTex,0);gl.uniform1i(finish.uniform.aperture,1);gl.uniform2f(finish.uniform.resolution,canvas.width,canvas.height);
   gl.drawArrays(gl.TRIANGLES,0,6);
  },
  dispose(){frames.forEach(f=>gl.deleteFramebuffer(f));textures.forEach(t=>gl.deleteTexture(t));programs.forEach(p=>gl.deleteProgram(p));shaders.forEach(s=>gl.deleteShader(s));gl.deleteBuffer(buffer);},
 };
}
