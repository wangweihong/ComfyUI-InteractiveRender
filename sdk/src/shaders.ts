// Optical spectrum/band and separable Gaussian blur adapted from Holo Card.
// Copyright (c) 2026 Holo Card contributors, MIT: third_party/holo-card-LICENSE.
export const vertex = `#version 300 es
out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;
export const layerFragment = `#version 300 es
precision highp float;in vec2 uv;layout(location=0) out vec4 color;layout(location=1) out vec4 emitted;
uniform sampler2D image,nextImage,previous,holoMask,emissionMask,nextHoloMask,nextEmissionMask;uniform vec2 canvasSize,imageSize,position,anchor,scale,view;uniform float angle,opacity,holographic,contour,hasHoloMask,hasEmissionMask,frameMix,stripeDensity;uniform int blendMode;
uniform mat3 screenToLayer;uniform float projected,clampOutside;
uniform float foilStrength,glitterStrength,starsStrength,glareStrength;
uniform sampler2D previousEmission;uniform float emissionEnabled;
uniform int holoChannel,emissionChannel;
uniform float shadowOpacity,shadowSoftness;
float maskCoverage(vec4 mask,int channel){return channel==1?mask.a:channel==2?dot(mask.rgb,vec3(.2126,.7152,.0722))*mask.a:mask.r*mask.a;}
uniform sampler2D aperture;uniform mat3 screenToCard;uniform float applyCardClip,hasAperture,cornerRadius,cardAspect;
float cardCoverage(){vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;float aa=max(fwidth(distance),.000001);return hasAperture>.5?texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.):1.-smoothstep(-aa*.5,aa*.5,distance);}
vec3 linearize(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
vec4 texel(sampler2D source,ivec2 p){vec4 c=texelFetch(source,clamp(p,ivec2(0),ivec2(imageSize)-1),0);return vec4(linearize(c.rgb)*c.a,c.a);}
vec4 sampleLinear(sampler2D source,vec2 q){vec2 p=q*imageSize-.5;ivec2 b=ivec2(floor(p));vec2 f=fract(p);return mix(mix(texel(source,b),texel(source,b+ivec2(1,0)),f.x),mix(texel(source,b+ivec2(0,1)),texel(source,b+ivec2(1,1)),f.x),f.y);}
float sampleAlpha(vec2 q,float fm){return fm<=0.?texture(image,q).a:mix(texture(image,q).a,texture(nextImage,q).a,fm);}
float alphaAt(vec2 p,float fm){return sampleAlpha(p,fm)*step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);}
vec3 rainbow(float t){return .52+.48*cos(6.28318*(t+vec3(0.,.33,.67)));}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
// Integrate the periodic lens coverage over a pixel footprint, including
// both sides of the wrap. At subpixel frequency this converges to frameMix.
float stripeIntegral(float x,float duty){return floor(x)*duty+min(fract(x),duty);}
float stripeCoverage(float phase,float duty){float footprint=max(fwidth(phase),.00001);return clamp((stripeIntegral(phase+footprint*.5,duty)-stripeIntegral(phase-footprint*.5,duty))/footprint,0.,1.);}
void main(){vec2 p=vec2(uv.x,1.-uv.y)*canvasSize-position;float c=cos(angle),s=sin(angle);p=mat2(c,-s,s,c)*p;vec2 q=p/(imageSize*scale)+anchor;if(projected>.5){vec3 local=screenToLayer*vec3(uv,1);q=local.xy/local.z;}vec2 lensUV=vec2(uv.x,1.-uv.y);if(projected>.5){vec3 lens=screenToCard*vec3(uv,1);lensUV=lens.xy/lens.z;}float lensPhase=lensUV.x*stripeDensity;float fm=frameMix<=0.?0.:frameMix>=1.?1.:stripeDensity>0.?stripeCoverage(lensPhase,frameMix):frameMix;vec4 src;
 if(shadowOpacity>=0.){vec2 r=shadowSoftness/imageSize;float a=(alphaAt(q,fm)*4.+alphaAt(q+vec2(r.x,0.),fm)*2.+alphaAt(q-vec2(r.x,0.),fm)*2.+alphaAt(q+vec2(0.,r.y),fm)*2.+alphaAt(q-vec2(0.,r.y),fm)*2.+alphaAt(q+r,fm)+alphaAt(q-r,fm)+alphaAt(q+vec2(r.x,-r.y),fm)+alphaAt(q+vec2(-r.x,r.y),fm))/16.;src=vec4(0.,0.,0.,a*shadowOpacity);}
 else{src=sampleLinear(image,q);if(fm>0.)src=mix(src,sampleLinear(nextImage,q),fm);}
// Small cylindrical reflection on the shared card surface. Filter it out
// when individual lenses are subpixel; keep both transition endpoints pure.
if(stripeDensity>0.&&frameMix>0.&&frameMix<1.&&shadowOpacity<0.){float resolveLens=1.-smoothstep(.25,1.,fwidth(lensPhase));float highlight=pow(.5+.5*cos(6.2831853*lensPhase),8.)*.018*sin(3.14159265*frameMix)*resolveLens;src.rgb+=vec3(highlight)*src.a;}
if(clampOutside<.5&&(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))))src=vec4(0);
 vec3 sourceEmission=vec3(0);float sourceLine=0.;
 if(applyCardClip>.5)src*=cardCoverage();
 if(src.a>0.&&(holographic>0.||contour>0.)){
  vec2 optical=projected>.5?vec2(q.x,1.-q.y):q;
  float phase=optical.x*.62+optical.y*.36+view.x*1.9+view.y*.8;
  vec3 spectrum=rainbow(phase*2.2);
  float bandPhase=optical.x*.65+optical.y*.4+view.x*1.9+view.y*.85;
  float band=pow(max(0.,1.-abs(fract(bandPhase+.16)-.5)*2.),3.);
  if(holographic>0.){
   float coverage=1.;
   if(hasHoloMask>.5){coverage=maskCoverage(texture(holoMask,q),holoChannel);if(fm>0.)coverage=mix(coverage,maskCoverage(texture(nextHoloMask,q),holoChannel),fm);}
   // Reference optics modulate artwork in display color, before the
   // independently composed linear HDR light. Do not tint linear texels.
   vec3 base=srgb(src.rgb/max(src.a,.000001));
   base=mix(base,base*(.64+spectrum*.7)+spectrum*.07,band*.48*holographic*coverage*foilStrength);
   float micro=pow(hash(floor(optical*vec2(620.,868.))),28.);
   vec2 cell=fract(optical*vec2(24.,34.))-.5;
   float seed=hash(floor(optical*vec2(24.,34.)));
   float star=pow(max(0.,1.-abs(cell.x)*18.),14.)*pow(max(0.,1.-abs(cell.y)*2.),6.)+pow(max(0.,1.-abs(cell.y)*18.),14.)*pow(max(0.,1.-abs(cell.x)*2.),6.);
   base+=spectrum*(star*step(.965,seed)*starsStrength+micro*glitterStrength)*band*holographic*coverage;
   float glare=pow(max(0.,1.-length((optical-vec2(.5+view.x,.6+view.y))*vec2(1.,.75))),5.);
   base+=vec3(glare*glareStrength*holographic*coverage);
   src.rgb=linearize(clamp(base,0.,1.))*src.a;
  }
  if(contour>0.){
   float line;
   if(hasEmissionMask>.5){line=maskCoverage(texture(emissionMask,q),emissionChannel);if(fm>0.)line=mix(line,maskCoverage(texture(nextEmissionMask,q),emissionChannel),fm);}
   else{vec2 d=1./imageSize;line=max(0.,src.a-min(min(sampleAlpha(q+vec2(d.x,0),fm),sampleAlpha(q-vec2(d.x,0),fm)),min(sampleAlpha(q+vec2(0,d.y),fm),sampleAlpha(q-vec2(0,d.y),fm))));}
   sourceLine=line*src.a;
   sourceEmission=(spectrum*.85+vec3(.15))*sourceLine*contour*40.*smoothstep(.025,.42,band);
  }
 }
 src*=opacity;vec4 dst=texture(previous,uv);vec3 cs=src.rgb/max(src.a,.000001),cd=dst.rgb/max(dst.a,.000001),blended=cs;if(blendMode==1)blended=cs+cd;if(blendMode==2)blended=cs*cd;if(blendMode==3)blended=cs+cd-cs*cd;
 color=vec4(src.rgb*(1.-dst.a)+dst.rgb*(1.-src.a)+blended*src.a*dst.a,src.a+dst.a*(1.-src.a));
 vec4 previousLight=emissionEnabled>.5?texture(previousEmission,uv):vec4(0);
 emitted=vec4(sourceEmission*opacity+previousLight.rgb*(1.-src.a),sourceLine*opacity+previousLight.a*(1.-src.a));}`;
export const outputFragment = `#version 300 es
precision highp float;in vec2 uv;out vec4 color;
uniform sampler2D image,bloom,bloomWide,emissionTexture,aperture,backImage;
uniform mat3 screenToCard;
uniform float bloomIntensity,hdrEnabled,cameraEnabled,cardVisible,isBack,hasAperture,hasBack,cornerRadius,cardAspect,clipOnOutput;
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
void main(){
 float coverage=1.;
 if(cameraEnabled>.5){
  if(cardVisible<.5){color=vec4(0);return;}
  vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;
  vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));
  float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;
  float aa=max(fwidth(distance),.000001);
  coverage=1.-smoothstep(-aa*.5,aa*.5,distance);
  if(hasAperture>.5)coverage=texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
  if(isBack>.5){vec4 back=hasBack>.5?texture(backImage,vec2(1.-q.x,q.y)):vec4(0);color=vec4(back.rgb*back.a,back.a)*coverage;return;}
  if(clipOnOutput<.5)coverage=1.;
 }
 vec4 c=texture(image,uv);
 vec3 base=clamp(c.rgb/max(c.a,.000001),0.,1.);
 if(hdrEnabled>.5){
  vec4 emission=texture(emissionTexture,uv);
  vec3 halo=vec3(0);
  if(bloomIntensity>0.)halo=(texture(bloom,uv).rgb*.55+texture(bloomWide,uv).rgb*.8)*emission.a*bloomIntensity*.85;
  vec3 light=emission.rgb*.38+halo;
  // Reference display mapping AFTER the independent HDR emission and both
  // bloom scales. Base artwork stays unchanged wherever there is no light.
  if(any(greaterThan(light,vec3(0))))base=1.-(1.-base)*exp(-max(light,vec3(0)));
 }
 color=vec4(srgb(base)*c.a,c.a)*coverage;
}`;
export const blurFragment = `#version 300 es
precision highp float;in vec2 uv;out vec4 color;uniform sampler2D image;uniform vec2 stepSize;uniform float extract;
void main(){vec3 c=vec3(0);float total=0.;for(int i=-4;i<=4;i++){float f=float(i),w=exp(-f*f/8.);vec3 v=texture(image,uv+stepSize*f).rgb;if(extract>.5)v=max(v-vec3(1.),vec3(0));c+=v*w;total+=w;}color=vec4(c/total,1.);}`;
