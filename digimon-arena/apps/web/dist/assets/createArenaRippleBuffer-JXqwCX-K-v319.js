import{e as u,j as t}from"./react-vendor-bQQxGXEr-v319.js";import{b as L,R as b,c as _,S as R}from"./arenaSceneLayout-Cvd5Iix9-v319.js";import{v as j,d,J as g,m as T,N as M,A as P,x as W,S as $,b as V,a as C,o as I,O as K,F as X}from"./three-vendor-C4xQOH4x-v319.js";import{c as h}from"./EntranceCinematicOverlay-BzurrsF3-v319.js";const Z=`
  float hash21(vec2 point) {
    point = fract(point * vec2(123.34, 456.21));
    point += dot(point, point + 45.32);
    return fract(point.x * point.y);
  }

  float valueNoise(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    vec2 blend = local * local * (3.0 - 2.0 * local);
    float a = hash21(cell);
    float b = hash21(cell + vec2(1.0, 0.0));
    float c = hash21(cell + vec2(0.0, 1.0));
    float d = hash21(cell + vec2(1.0, 1.0));
    return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
  }

  float fbm(vec2 point) {
    float total = 0.0;
    float amplitude = 0.5;
    for (int octave = 0; octave < 3; octave++) {
      total += valueNoise(point) * amplitude;
      point = point * 2.03 + 17.1;
      amplitude *= 0.5;
    }
    return total;
  }
`,N=`
  #define RIPPLE_SLOTS ${L}
  uniform float uTime;
  uniform vec4 uRipples[RIPPLE_SLOTS];
  uniform vec3 uRippleColors[RIPPLE_SLOTS];
  uniform float uSweepStart;
  uniform float uSweepDirection;
  uniform vec3 uSweepColor;
  uniform float uRippleActive;

  vec4 getArenaRipple(vec2 point) {
    if (uRippleActive < 0.5) {
      return vec4(0.0);
    }
    vec3 light = vec3(0.0);
    float wave = 0.0;
    for (int index = 0; index < RIPPLE_SLOTS; index++) {
      vec4 ripple = uRipples[index];
      float age = uTime - ripple.z;
      if (ripple.w > 0.0 && age >= 0.0 && age < ${b.toFixed(1)}) {
        float life = 1.0 - age / ${b.toFixed(1)};
        float front = age * 6.0;
        float gap = abs(length(point - ripple.xy) - front);
        float ring = exp(-gap * gap * 3.5) * life * life * ripple.w;
        float core = exp(-length(point - ripple.xy) * 1.2) * life * life * ripple.w;
        light += uRippleColors[index] * (ring * 0.7 + core * 0.4);
        wave += ring;
      }
    }
    float sweepAge = uTime - uSweepStart;
    if (sweepAge >= 0.0 && sweepAge < ${_.toFixed(1)}) {
      float progress = sweepAge / ${_.toFixed(1)};
      float front = mix(-16.0, 16.0, progress) * uSweepDirection;
      float gap = abs(point.y - front);
      float band = exp(-gap * gap * 0.6) * (1.0 - progress);
      light += uSweepColor * band * 0.6;
      wave += band * 0.4;
    }
    return vec4(light, wave);
  }
`,x=`
  uniform float uActive;
  uniform float uLight;
  uniform vec3 uSurface;
  uniform vec3 uPlayer;
  uniform vec3 uOpponent;
  varying vec3 vWorld;
  ${N}
  ${Z}

  vec3 toLinear(vec3 color) {
    return pow(color, vec3(2.2));
  }
`;function F(e,o){return e>=0&&e<o}function J({buffer:e,time:o}){return F(o-e.sweepStart,_)?!0:e.ripples.some(i=>i.w>0&&F(o-i.z,b))}const H=90,q=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function A({fragmentShader:e,vertexShader:o=q,segments:i=1,waveStrength:s=0,colors:n,ripples:a,activeSide:c}){const r=u.useMemo(()=>new j({vertexShader:o,fragmentShader:e,depthWrite:!1,uniforms:{uTime:{value:0},uRipples:{value:a.ripples},uRippleColors:{value:a.colors},uSweepStart:{value:-100},uSweepDirection:{value:1},uSweepColor:{value:a.sweepColor},uRippleActive:{value:0},uActive:{value:0},uLight:{value:0},uSurface:{value:new d},uPlayer:{value:new d},uOpponent:{value:new d},uWaveStrength:{value:s}}}),[e,o,a]);return u.useEffect(()=>()=>r.dispose(),[r]),u.useEffect(()=>{const l=r.uniforms;l.uSurface.value.set(n.surface),l.uPlayer.value.set(n.player),l.uOpponent.value.set(n.opponent),l.uLight.value=n.isLight?1:0},[r,n]),u.useEffect(()=>{r.uniforms.uWaveStrength.value=s},[r,s]),g((l,f)=>{const p=r.uniforms;p.uTime.value=l.clock.elapsedTime,p.uSweepStart.value=a.sweepStart,p.uSweepDirection.value=a.sweepDirection,p.uRippleActive.value=J({buffer:a,time:l.clock.elapsedTime})?1:0,p.uActive.value+=(c-p.uActive.value)*Math.min(1,f*.8)}),t.jsx("mesh",{"rotation-x":-Math.PI/2,material:r,renderOrder:-10,children:t.jsx("planeGeometry",{args:[H,H,i,i]})})}const Q=`
  ${x}

  void main() {
    vec2 point = vWorld.xz;
    float viewerHalf = smoothstep(-0.8, 0.8, point.y);
    vec3 sideColor = mix(uOpponent, uPlayer, viewerHalf);
    float wave = fbm(point * 0.05 + vec2(uTime * 0.02, -uTime * 0.015));
    float blend = clamp(0.5 + (point.x * 0.03 - point.y * 0.035) + (wave - 0.5) * 0.9, 0.0, 1.0);
    vec3 lightColor = mix(vec3(1.0, 0.68, 0.8), vec3(0.6, 0.86, 1.0), blend);
    vec3 darkColor = mix(vec3(0.3, 0.1, 0.42), vec3(0.04, 0.3, 0.4), blend);
    vec3 color = toLinear(mix(darkColor, lightColor, uLight));
    float band = exp(-pow((blend - 0.5) * 6.0, 2.0)) * (0.5 + 0.5 * sin(uTime * 0.4 + point.x * 0.08));
    color += toLinear(mix(vec3(0.5, 0.4, 1.0), vec3(1.0, 1.0, 1.0), uLight)) * band * mix(0.12, 0.18, uLight);
    float activeBoost = clamp(uActive * (viewerHalf * 2.0 - 1.0), 0.0, 1.0);
    float divider = exp(-abs(point.y) * 8.0) * (0.5 + 0.5 * sin(uTime * 1.4 + point.x * 0.5));
    vec4 ripple = getArenaRipple(point);
    color += sideColor * (activeBoost * 0.05 + divider * mix(0.12, 0.08, uLight));
    color += ripple.rgb * mix(1.0, 0.45, uLight);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;function Y({colors:e,ripples:o,activeSide:i}){return t.jsx(A,{fragmentShader:Q,colors:e,ripples:o,activeSide:i})}const w=[2.2,2.6,1.8];function ee({isLight:e,energy:o,reducedMotion:i}){const s=u.useRef(null),n=u.useMemo(()=>({warm:new T({transparent:!0,depthWrite:!1,flatShading:!0}),cool:new T({transparent:!0,depthWrite:!1,flatShading:!0})}),[]);return u.useEffect(()=>()=>{n.warm.dispose(),n.cool.dispose()},[n]),u.useEffect(()=>{n.warm.color.set(e?"#ff8fb8":"#b45cff"),n.cool.color.set(e?"#6fc8ff":"#2fd6e8");for(const a of[n.warm,n.cool])a.emissive.copy(a.color).multiplyScalar(e?.25:.5),a.blending=e?M:P,a.needsUpdate=!0},[n,e]),g(a=>{const c=(e?.32:.22)+o.current*.2;if(n.warm.opacity=c,n.cool.opacity=c,!s.current||i)return;const r=a.clock.elapsedTime;s.current.children.forEach((l,f)=>{l.rotation.y=r*(.05+f*.02),l.rotation.x=Math.sin(r*.1+f)*.3,l.position.y=w[f]+Math.sin(r*.3+f*2)*.4})}),t.jsxs("group",{ref:s,children:[t.jsx("mesh",{position:[-12.5,w[0],-11],material:n.warm,children:t.jsx("icosahedronGeometry",{args:[3,0]})}),t.jsx("mesh",{position:[12.5,w[1],-10],material:n.cool,children:t.jsx("torusGeometry",{args:[2.6,.6,6,24]})}),t.jsx("mesh",{position:[1,w[2],-17],material:n.warm,children:t.jsx("tetrahedronGeometry",{args:[3.2,0]})})]})}function te({colors:e,ripples:o,activeSide:i,energy:s,reducedMotion:n}){const a=e.isLight?"#f3dcef":"#140c26";return t.jsxs(t.Fragment,{children:[t.jsx("color",{attach:"background",args:[a]}),t.jsx("fog",{attach:"fog",args:[a,26,70]}),t.jsx("hemisphereLight",{args:[e.isLight?"#ffffff":"#c9a6ff",e.isLight?"#bfe6ff":"#0b2a3a",e.isLight?2:1.2]}),t.jsx(Y,{colors:e,ripples:o,activeSide:i}),t.jsx(ee,{isLight:e.isLight,energy:s,reducedMotion:n})]})}const D=96;function oe({src:e,isLight:o}){const[i,s]=u.useState(null);if(u.useEffect(()=>{if(!e){s(null);return}let c=!1,r=null;return new W().load(e,l=>{if(l.colorSpace=$,r=l,c){l.dispose();return}s(l)},void 0,()=>{c||s(null)}),()=>{c=!0,r?.dispose()}},[e]),!i)return null;const n=i.image,a=n?.width&&n.height?n.width/n.height:16/9;return t.jsxs("mesh",{position:[0,8,-34],"rotation-x":.12,children:[t.jsx("planeGeometry",{args:[D,D/a]}),t.jsx("meshBasicMaterial",{map:i,transparent:!0,opacity:o?.55:.4,depthWrite:!1,toneMapped:!1})]})}const ie=`
  ${x}

  float hexEdge(vec2 point, float scale) {
    point *= scale;
    vec2 ratio = vec2(1.0, 1.7320508);
    vec2 half_ = ratio * 0.5;
    vec2 a = mod(point, ratio) - half_;
    vec2 b = mod(point - half_, ratio) - half_;
    vec2 cell = dot(a, a) < dot(b, b) ? a : b;
    vec2 q = abs(cell);
    float distanceToCenter = max(dot(q, normalize(ratio)), q.x);
    float edge = 0.5 - distanceToCenter;
    float width = fwidth(distanceToCenter) * 1.5;
    return 1.0 - smoothstep(0.0, 0.035 + width, edge);
  }

  void main() {
    vec2 point = vWorld.xz;
    float viewerHalf = smoothstep(-0.8, 0.8, point.y);
    vec3 sideColor = mix(uOpponent, uPlayer, viewerHalf);
    float radius = length(point * vec2(0.8, 1.0));
    float fade = 1.0 - smoothstep(5.0, 24.0, radius);
    float hex = hexEdge(point, 0.85);
    float breathing = 0.16 + 0.1 * sin(uTime * 0.9 - radius * 0.55);
    float activeBoost = 1.0 + 1.1 * clamp(uActive * (viewerHalf * 2.0 - 1.0), 0.0, 1.0);
    float grid = hex * breathing * activeBoost;
    float divider = exp(-abs(point.y) * 7.0) * (0.55 + 0.45 * sin(uTime * 2.4 + point.x * 0.9));
    vec4 ripple = getArenaRipple(point);
    vec3 light = ripple.rgb;
    grid += hex * ripple.a * 2.2;

    vec3 color;
    if (uLight > 0.5) {
      vec3 ink = sideColor * 0.6;
      color = mix(uSurface, ink, clamp((grid * 2.6 + divider * 0.6) * fade, 0.0, 0.9));
      color *= 0.9 + 0.1 * fade;
      color += light * 0.45 * fade;
    } else {
      vec3 floorTone = uSurface * (0.55 + 0.45 * fade) + sideColor * 0.025 * fade;
      color = floorTone + (sideColor * (grid * 1.05 + divider * 0.7) + light) * fade;
    }
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ae({colors:e,ripples:o,activeSide:i}){return t.jsx(A,{fragmentShader:ie,colors:e,ripples:o,activeSide:i})}const ne=34,re=26,S=9,se=`
  uniform float uTime;
  uniform float uEnergy;
  uniform float uPixelRatio;
  uniform float uRiseSpeed;
  uniform float uSize;
  uniform float uSway;
  attribute float aSeed;
  varying float vSeed;
  varying float vAlpha;
  void main() {
    vec3 point = position;
    float rise = mod(point.y + uTime * (0.25 + aSeed * 0.45) * uRiseSpeed, ${S.toFixed(1)});
    point.y = rise;
    point.x += sin(uTime * 0.4 + aSeed * 40.0) * 0.5 * uSway;
    point.z += cos(uTime * 0.3 + aSeed * 25.0) * 0.4 * uSway;
    vec4 view = modelViewMatrix * vec4(point, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = (14.0 + aSeed * 22.0) * uSize * (1.0 + uEnergy) * uPixelRatio / -view.z;
    vSeed = aSeed;
    vAlpha = smoothstep(0.0, 1.2, rise) * (1.0 - smoothstep(${(S-3).toFixed(1)}, ${S.toFixed(1)}, rise));
  }
`,le=`
  uniform vec3 uPlayer;
  uniform vec3 uOpponent;
  uniform float uEnergy;
  uniform float uBrightness;
  varying float vSeed;
  varying float vAlpha;
  void main() {
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float soft = smoothstep(0.5, 0.0, distanceToCenter);
    vec3 color = mix(uPlayer, uOpponent, step(0.5, vSeed));
    gl_FragColor = vec4(color * (uBrightness + uEnergy * 2.0), soft * vAlpha * (0.55 + uEnergy * 0.4));
    #include <colorspace_fragment>
  }
`;function ce(e){const o=new Float32Array(e*3),i=new Float32Array(e);for(let n=0;n<e;n++)o[n*3]=(Math.random()-.5)*ne,o[n*3+1]=Math.random()*S,o[n*3+2]=(Math.random()-.5)*re-2,i[n]=Math.random();const s=new V;return s.setAttribute("position",new C(o,3)),s.setAttribute("aSeed",new C(i,1)),s}function z({primary:e,secondary:o,isLight:i,energy:s,reducedMotion:n,moteStyle:a}){const c=u.useMemo(()=>ce(a.count),[a.count]),r=u.useMemo(()=>new j({vertexShader:se,fragmentShader:le,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uEnergy:{value:0},uPixelRatio:{value:1},uRiseSpeed:{value:1},uSize:{value:1},uSway:{value:1},uBrightness:{value:1.4},uPlayer:{value:new d},uOpponent:{value:new d}}}),[]);return u.useEffect(()=>()=>{c.dispose(),r.dispose()},[c,r]),u.useEffect(()=>{const l=r.uniforms;l.uPlayer.value.set(e),l.uOpponent.value.set(o),l.uRiseSpeed.value=a.riseSpeed,l.uSize.value=a.size,l.uSway.value=a.sway,l.uBrightness.value=a.brightness,r.blending=i?M:P,r.needsUpdate=!0},[r,e,o,i,a]),g((l,f)=>{const p=r.uniforms;p.uPixelRatio.value=l.gl.getPixelRatio()*4,p.uEnergy.value=s.current,n||(p.uTime.value+=f*(1+s.current*3))}),t.jsx("points",{geometry:c,material:r,frustumCulled:!1})}const k=12,ue=Math.PI-.35,pe=Math.PI+.7,fe=15,de=11;function ve(){return Array.from({length:k},(e,o)=>{const i=ue+o/(k-1)*pe,s=Math.sin(i)*de-1;return{x:Math.cos(i)*fe,z:s,height:3+o*7%5*.9,phase:o*1.7,opponentSide:o%2===1}})}function me({colors:e,energy:o,reducedMotion:i}){const s=u.useMemo(ve,[]),n=u.useRef(null),a=u.useMemo(()=>({player:new I({roughness:.25,metalness:.6,transparent:!0,opacity:.85}),opponent:new I({roughness:.25,metalness:.6,transparent:!0,opacity:.85})}),[]);return u.useEffect(()=>()=>{a.player.dispose(),a.opponent.dispose()},[a]),u.useEffect(()=>{const c=new d(e.surface);a.player.color.copy(c).lerp(new d(e.player),.25),a.player.emissive.set(e.player),a.opponent.color.copy(c).lerp(new d(e.opponent),.25),a.opponent.emissive.set(e.opponent)},[a,e]),g(c=>{const r=c.clock.elapsedTime,l=.35+o.current*2.2;a.player.emissiveIntensity=l+(i?0:Math.sin(r*1.1)*.12),a.opponent.emissiveIntensity=l+(i?0:Math.sin(r*1.1+1.6)*.12),!(!n.current||i)&&n.current.children.forEach((f,p)=>{const m=s[p];f.position.y=m.height/2+Math.sin(r*.6+m.phase)*.25,f.rotation.y=r*.15+m.phase})}),t.jsx("group",{ref:n,children:s.map((c,r)=>t.jsx("mesh",{position:[c.x,c.height/2,c.z],scale:[1,c.height/1.1,1],material:c.opponentSide?a.opponent:a.player,children:t.jsx("octahedronGeometry",{args:[.55,0]})},r))})}const ge={count:360,riseSpeed:1,size:1,sway:1,brightness:1.4};function he({colors:e,ripples:o,activeSide:i,energy:s,artSrc:n,reducedMotion:a}){return t.jsxs(t.Fragment,{children:[t.jsx("color",{attach:"background",args:[e.surface]}),t.jsx("fog",{attach:"fog",args:[e.surface,18,52]}),t.jsx("ambientLight",{intensity:e.isLight?1.2:.35}),t.jsx("pointLight",{position:[0,4,R+2],color:e.player,intensity:40,distance:30}),t.jsx("pointLight",{position:[0,4,-R-2],color:e.opponent,intensity:40,distance:30}),t.jsx(oe,{src:n,isLight:e.isLight}),t.jsx(ae,{colors:e,ripples:o,activeSide:i}),t.jsx(me,{colors:e,energy:s,reducedMotion:a}),t.jsx(z,{primary:e.playerAccent,secondary:e.opponentAccent,isLight:e.isLight,energy:s,reducedMotion:a,moteStyle:ge})]})}const xe=`
  ${x}
  const float TAU = 6.2831853;

  float drawLine(float value, float width) {
    float pixel = fwidth(value);
    return 1.0 - smoothstep(width, width + pixel * 1.5, abs(value));
  }

  void main() {
    vec2 point = vWorld.xz;
    float viewerHalf = smoothstep(-0.8, 0.8, point.y);
    vec3 sideColor = mix(uOpponent, uPlayer, viewerHalf);
    vec2 center = point - vec2(0.0, -1.0);
    float radius = length(center * vec2(0.85, 1.0));
    float angle = atan(center.y, center.x);
    vec4 ripple = getArenaRipple(point);

    float ringIndex = floor(radius / 3.2);
    float ringPhase = fract(radius / 3.2) - 0.5;
    float rings = drawLine(ringPhase * 3.2, 0.035) * step(1.0, ringIndex);
    float direction = mod(ringIndex, 2.0) * 2.0 - 1.0;
    float dashes = step(0.35, fract((angle + uTime * 0.03 * direction) * (4.0 + ringIndex * 2.0) / TAU));
    float boldRing = drawLine(radius - 12.8, 0.09);
    float spokes = drawLine(sin(angle * 12.0) * radius * 0.08, 0.012) * smoothstep(5.0, 8.0, radius);
    float pattern = rings * mix(1.0, dashes, step(2.0, ringIndex)) + boldRing + spokes * 0.2;
    pattern *= 1.0 - smoothstep(13.0, 26.0, radius);
    pattern += ripple.a * rings * 1.5;

    vec3 lightBase = mix(vec3(0.98, 0.96, 0.92), vec3(0.93, 0.9, 0.86), smoothstep(0.0, 30.0, radius));
    vec3 darkBase = mix(vec3(0.12, 0.13, 0.2), vec3(0.06, 0.07, 0.11), smoothstep(0.0, 30.0, radius));
    vec3 lightInk = vec3(0.87, 0.45, 0.36);
    vec3 darkInk = vec3(0.96, 0.77, 0.42);
    vec3 base = toLinear(mix(darkBase, lightBase, uLight));
    vec3 ink = toLinear(mix(darkInk, lightInk, uLight));
    float activeBoost = clamp(uActive * (viewerHalf * 2.0 - 1.0), 0.0, 1.0);
    float divider = drawLine(point.y, 0.02) * (1.0 - smoothstep(10.0, 16.0, abs(point.x)));
    vec3 color = mix(base, ink, clamp(pattern * mix(0.75, 0.6, uLight), 0.0, 1.0));
    color = mix(color, sideColor, clamp(divider * 0.6 + activeBoost * rings * 0.25, 0.0, 1.0));
    color += ripple.rgb * mix(1.0, 0.45, uLight);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;function Ae({colors:e,ripples:o,activeSide:i}){return t.jsx(A,{fragmentShader:xe,colors:e,ripples:o,activeSide:i})}function we({colors:e,ripples:o,activeSide:i}){const s=e.isLight?"#ede8e0":"#0e1019";return t.jsxs(t.Fragment,{children:[t.jsx("color",{attach:"background",args:[s]}),t.jsx(Ae,{colors:e,ripples:o,activeSide:i})]})}const Se=`
  ${N}
  uniform float uWaveStrength;
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec4 ripple = getArenaRipple(world.xz);
    world.y += ripple.a * 0.12 * uWaveStrength;
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Re=`
  ${x}
  const float TAU = 6.2831853;
  const float ARENA_RADIUS = 8.6;

  float drawLine(float value, float width) {
    float pixel = fwidth(value);
    return 1.0 - smoothstep(width, width + pixel * 1.5, abs(value));
  }

  float getHexDistance(vec2 point) {
    vec2 ratio = vec2(1.0, 1.7320508);
    vec2 halfRatio = ratio * 0.5;
    vec2 first = mod(point, ratio) - halfRatio;
    vec2 second = mod(point - halfRatio, ratio) - halfRatio;
    vec2 cell = dot(first, first) < dot(second, second) ? first : second;
    vec2 folded = abs(cell);
    return 0.5 - max(dot(folded, normalize(ratio)), folded.x);
  }

  void main() {
    vec2 point = vWorld.xz;
    float radius = length(point * vec2(0.78, 1.0));
    float angle = atan(point.y, point.x);
    vec4 ripple = getArenaRipple(point);
    float arena = 1.0 - smoothstep(ARENA_RADIUS - 0.3, ARENA_RADIUS + 0.3, radius);
    float viewerHalf = smoothstep(-0.6, 0.6, point.y);

    vec3 darkBase = mix(vec3(0.05, 0.08, 0.17), vec3(0.015, 0.02, 0.055), smoothstep(0.0, 20.0, radius));
    vec3 lightBase = mix(vec3(0.94, 0.96, 1.0), vec3(0.82, 0.86, 0.94), smoothstep(0.0, 20.0, radius));
    vec3 base = toLinear(mix(darkBase, lightBase, uLight));
    vec3 player = toLinear(uPlayer);
    vec3 opponent = toLinear(uOpponent);
    vec3 sideInk = mix(opponent, player, viewerHalf);

    float hex = getHexDistance(point * 0.95);
    float hexLine = (1.0 - smoothstep(0.0, 0.025 + fwidth(hex) * 1.5, hex)) * arena;
    float outerRing = drawLine(radius - ARENA_RADIUS, 0.06);
    float midRing = drawLine(radius - 6.0, 0.025) * step(0.5, fract(angle * 24.0 / TAU));
    float innerRing = drawLine(radius - 1.7, 0.04);
    float ticks = drawLine(radius - (ARENA_RADIUS - 0.5), 0.14) * step(0.85, fract(angle * 72.0 / TAU));
    float centerLine = drawLine(point.y, 0.035) * (1.0 - smoothstep(7.0, 9.5, abs(point.x)));
    float breathing = 0.5 + 0.5 * sin(radius * 0.8);
    float rimGlow = exp(-max(0.0, radius - ARENA_RADIUS) * 0.55) * (1.0 - arena);

    vec3 ink = toLinear(mix(vec3(0.45, 0.85, 1.0), vec3(0.2, 0.42, 0.85), uLight));
    vec3 color = base + sideInk * 0.015 * arena;
    color += ink * hexLine * (0.018 + breathing * 0.022 + ripple.a * 0.45);
    color += ink * (outerRing * 0.9 + midRing * 0.32 + innerRing * 0.45 + ticks * 0.4);
    color += sideInk * centerLine * 0.85;
    color += toLinear(vec3(0.25, 0.9, 0.85)) * rimGlow * mix(0.32, 0.18, uLight);
    color += ripple.rgb * mix(0.7, 0.35, uLight);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;function Ee({colors:e,ripples:o,activeSide:i,quality:s}){return t.jsx(A,{fragmentShader:Re,vertexShader:s.floorWave?Se:void 0,segments:s.floorSegments,waveStrength:s.floorWave?1:0,colors:e,ripples:o,activeSide:i})}const ye=.012,Le=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,be=`
  uniform float uTime;
  uniform float uSpin;
  uniform float uPower;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  varying vec2 vUv;
  const float TAU = 6.2831853;

  float band(float value, float center, float width) {
    return 1.0 - smoothstep(0.0, width, abs(value - center));
  }

  void main() {
    vec2 point = vUv * 2.0 - 1.0;
    float radius = length(point);
    if (radius > 1.0) discard;
    float angle = atan(point.y, point.x);
    float outer = band(radius, 0.94, 0.012);
    float inner = band(radius, 0.62, 0.01);
    float runeAngle = angle + uTime * uSpin;
    float runes = band(radius, 0.79, 0.07) * step(0.55, fract(runeAngle * 18.0 / TAU)) * step(0.2, fract(runeAngle * 3.0 / TAU));
    float ticks = band(radius, 0.88, 0.03) * step(0.85, fract((angle - uTime * uSpin * 0.6) * 72.0 / TAU));
    float triangle = 0.0;
    for (int index = 0; index < 3; index++) {
      float rotation = float(index) * TAU / 3.0 - uTime * uSpin * 0.4;
      vec2 direction = vec2(cos(rotation), sin(rotation));
      triangle += band(dot(point, direction), -0.31, 0.008) * step(radius, 0.62);
    }
    float glow = exp(-radius * 3.0) * 0.18;
    float shape = outer + inner * 0.8 + runes * 0.7 + ticks * 0.6 + triangle * 0.5;
    vec3 color = mix(uColor, uAccent, smoothstep(0.5, 1.0, radius));
    float alpha = (shape + glow) * uPower;
    gl_FragColor = vec4(color * (1.0 + uPower), clamp(alpha, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;function O({color:e,accent:o,depth:i,spin:s,active:n,isLight:a,reducedMotion:c}){const r=u.useMemo(()=>new j({vertexShader:Le,fragmentShader:be,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uSpin:{value:s},uPower:{value:.4},uColor:{value:new d},uAccent:{value:new d}}}),[s]);return u.useEffect(()=>()=>r.dispose(),[r]),u.useEffect(()=>{r.uniforms.uColor.value.set(e),r.uniforms.uAccent.value.set(o),r.blending=a?M:P,r.needsUpdate=!0},[r,e,o,a]),g((l,f)=>{const p=r.uniforms,m=l.clock.elapsedTime;p.uTime.value=c?0:m;const v=n?.5:.2;p.uPower.value+=(v-p.uPower.value)*Math.min(1,f*2.5)}),t.jsx("group",{position:[0,ye,i],children:t.jsx("mesh",{"rotation-x":-Math.PI/2,material:r,children:t.jsx("planeGeometry",{args:[7.6,7.6]})})})}function _e({colors:e,activeSide:o,reducedMotion:i}){return t.jsxs(t.Fragment,{children:[t.jsx(O,{color:e.player,accent:e.playerAccent,depth:R,spin:.03,active:o>0,isLight:e.isLight,reducedMotion:i}),t.jsx(O,{color:e.opponent,accent:e.opponentAccent,depth:-R,spin:-.03,active:o<0,isLight:e.isLight,reducedMotion:i})]})}const Te=40;function je({colors:e,ripples:o,activeSide:i,energy:s,reducedMotion:n,quality:a}){const c=e.isLight?"#e8eefb":"#03060f";return t.jsxs(t.Fragment,{children:[t.jsx("color",{attach:"background",args:[c]}),t.jsx("fog",{attach:"fog",args:[c,26,64]}),t.jsx(Ee,{colors:e,ripples:o,activeSide:i,quality:a}),t.jsx(_e,{colors:e,activeSide:i,reducedMotion:n}),a.bloom?t.jsx(z,{primary:e.playerAccent,secondary:e.opponentAccent,isLight:e.isLight,energy:s,reducedMotion:n,moteStyle:{count:Te,riseSpeed:.2,size:.6,sway:.25,brightness:.6}}):null]})}function Me(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let i=o;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}const G=8,Pe=Math.PI+.15,Ce=Math.PI-.3,B=["#b9a6ff","#ffb9a0","#8fded2","#ffd98a","#f7a8d0"],Ie=["#7c5cff","#ff7a59","#2fc4b2","#f2b33d","#e45aa0"];function E(e){const o=Me(e);return Array.from({length:G},(i,s)=>{const n=Pe+(s+o()*.8)/G*Ce,a=10+o()*3.5;return{x:Math.cos(n)*a*1.15,y:1+o()*2.2,z:Math.sin(n)*a*.85-2,size:.5+o()*.8,phase:o()*Math.PI*2,spin:(o()-.5)*.5,colorIndex:Math.floor(o()*B.length)}})}function y({shapes:e,palette:o,material:i,reducedMotion:s,energy:n,children:a}){const c=u.useRef(null),r=u.useMemo(()=>new K,[]);return u.useLayoutEffect(()=>{const l=c.current;if(!l)return;const f=new d;e.forEach((p,m)=>{l.setColorAt(m,f.set(o[p.colorIndex]))}),l.instanceColor&&(l.instanceColor.needsUpdate=!0)},[e,o]),g(l=>{const f=c.current;if(!f)return;const p=s?0:l.clock.elapsedTime,m=1+n.current*.15;e.forEach((v,U)=>{r.position.set(v.x,v.y+Math.sin(p*.5+v.phase)*.4,v.z),r.rotation.set(p*v.spin+v.phase,p*v.spin*1.3,v.phase),r.scale.setScalar(v.size*m),r.updateMatrix(),f.setMatrixAt(U,r.matrix)}),f.instanceMatrix.needsUpdate=!0}),t.jsx("instancedMesh",{ref:c,args:[void 0,void 0,e.length],material:i,frustumCulled:!1,children:a})}function Fe({isLight:e,energy:o,reducedMotion:i}){const s=u.useMemo(()=>E(11),[]),n=u.useMemo(()=>E(23),[]),a=u.useMemo(()=>E(37),[]),c=e?B:Ie,r=u.useMemo(()=>new T({flatShading:!0}),[]);return u.useEffect(()=>()=>r.dispose(),[r]),u.useEffect(()=>{r.emissive.set(e?"#000000":"#1a1030")},[r,e]),t.jsxs(t.Fragment,{children:[t.jsx(y,{shapes:s,palette:c,material:r,reducedMotion:i,energy:o,children:t.jsx("octahedronGeometry",{args:[1,0]})}),t.jsx(y,{shapes:n,palette:c,material:r,reducedMotion:i,energy:o,children:t.jsx("boxGeometry",{args:[1.1,1.1,1.1]})}),t.jsx(y,{shapes:a,palette:c,material:r,reducedMotion:i,energy:o,children:t.jsx("torusGeometry",{args:[.9,.22,6,18]})})]})}const He=`
  ${x}

  void main() {
    vec2 point = vWorld.xz;
    float viewerHalf = smoothstep(-0.8, 0.8, point.y);
    vec3 sideColor = mix(uOpponent, uPlayer, viewerHalf);
    float drift = 0.5 + 0.5 * sin(uTime * 0.12 + point.x * 0.05);
    float blend = smoothstep(-22.0, 10.0, point.y + point.x * 0.35 + drift * 4.0);
    float glow = exp(-length(point * vec2(0.08, 0.12)));
    vec3 lightColor = mix(mix(vec3(0.79, 0.73, 1.0), vec3(1.0, 0.82, 0.74), blend), vec3(1.0, 0.98, 0.96), glow * 0.55);
    vec3 darkColor = mix(mix(vec3(0.1, 0.08, 0.24), vec3(0.04, 0.17, 0.22), blend), vec3(0.2, 0.17, 0.36), glow * 0.6);
    vec3 color = toLinear(mix(darkColor, lightColor, uLight));
    color *= 0.97 + 0.06 * valueNoise(point * 6.0);
    float activeBoost = clamp(uActive * (viewerHalf * 2.0 - 1.0), 0.0, 1.0);
    float divider = exp(-abs(point.y) * 8.0) * (0.5 + 0.5 * sin(uTime * 1.5 + point.x * 0.6));
    vec4 ripple = getArenaRipple(point);
    color += sideColor * (activeBoost * 0.06 * glow + divider * mix(0.12, 0.08, uLight));
    color += ripple.rgb * mix(1.0, 0.45, uLight);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;function De({colors:e,ripples:o,activeSide:i}){return t.jsx(A,{fragmentShader:He,colors:e,ripples:o,activeSide:i})}function ke({colors:e,ripples:o,activeSide:i,energy:s,reducedMotion:n}){const a=e.isLight?"#efe6ff":"#120f2a";return t.jsxs(t.Fragment,{children:[t.jsx("color",{attach:"background",args:[a]}),t.jsx("fog",{attach:"fog",args:[a,24,60]}),t.jsx("hemisphereLight",{args:[e.isLight?"#ffffff":"#b9a6ff",e.isLight?"#ffd2c2":"#14304a",e.isLight?2.2:1.4]}),t.jsx("directionalLight",{position:[5,10,6],intensity:e.isLight?1.4:.9}),t.jsx(De,{colors:e,ripples:o,activeSide:i}),t.jsx(Fe,{isLight:e.isLight,energy:s,reducedMotion:n})]})}const Be={[h.HOLOGRAM.value]:je,[h.PRISM.value]:ke,[h.GRID.value]:he,[h.HALO.value]:we,[h.AURORA.value]:te};function Ue(){return{ripples:Array.from({length:L},()=>new X(0,0,-100,0)),colors:Array.from({length:L},()=>new d),next:0,sweepStart:-100,sweepDirection:1,sweepColor:new d}}export{Be as A,Z as a,Ue as c};
