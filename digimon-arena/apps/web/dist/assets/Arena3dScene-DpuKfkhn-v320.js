import{isFluid as daFluid316}from"./arena-mobile-profile-v320.js";import{e as f,j as E}from"./react-vendor-bQQxGXEr-v320.js";import{v as V,V as te,d as T,A as B,J as j,N as ne,U as G,z as b,s as oe,e as on,y as Vn,T as Bn,O as sn,l as ln,D as un,F as Ne,g as dt,E as jn,H as cn,B as Kn,G as Yn,W as $n,c as Xn,S as Zn,L as Et,h as qn,f as Qn,j as Jn,Q as er,C as tr,q as nr}from"./three-vendor-C4xQOH4x-v320.js";import{S as M}from"./EffectText-BguEhvlM-v320.js";import{d as Ve,l as rr}from"./loadCardBitmapTexture-BYeCsL28-v320.js";import{a as mt,c as ar,A as or}from"./createArenaRippleBuffer-JXqwCX-K-v320.js";import{b as $,k as H,K as et,l as re,a as ir,J as sr,z as lr,d as fn,g as X,A as J,c as tt,I as ur,h as St}from"./GameScreen-C1AZWPV4-v320.js";import{C as N}from"./cardDimensions-zi8P2Edk-v320.js";import{K as ht,aK as cr,aL as Fe,U as At,V as fr,A as wt}from"./PlayLogSidebar-DWRs_E_t-v320.js";import{c as Pe,a as dr}from"./createArenaFrameCamera-C0_hwSkt-v320.js";import{S as xt,a as ae,C as dn}from"./arenaSceneLayout-Cvd5Iix9-v320.js";import{e as mr}from"./EntranceCinematicOverlay-BzurrsF3-v320.js";import"./index-BjnyAQsb-v320.js";import"./cards-data-Chbx2DF3-v320.js";import"./colyseus-schema-BRTNlOqo-v320.js";import"./colyseus-sdk-CqYEKjoU-v320.js";import"./effects-data-Jp1EnrcC-v320.js";import"./BadgeHint-D3h-5LK--v320.js";import"./noticeDuration-BsHJSCdg-v320.js";import"./arcadeProgress-0S8XEzL8-v320.js";import"./useMatchQueueCounts-CocD02qA-v320.js";import"./botPersonaById-DsJDrYRx-v320.js";import"./matchFormat-D_JIhADy-v320.js";import"./useMediaQuery-DSCzQ8sc-v320.js";import"./game-DS5thZQi-v320.js";import"./getTranslatedCardMeta-CYag-NQ--v320.js";import"./index-C24qIjJ3-v320.js";import"./layers-ePD1C1G6-v320.js";import"./createLucideIcon-BbevPvCN-v320.js";import"./useFullscreen-CywSYhG3-v320.js";import"./BugReportDialog-DmnTPnXQ-v320.js";import"./client-Bx7d5TN4-v320.js";import"./InterfaceThemePicker-CD4qV6AH-v320.js";import"./findTutorialLesson-zSIDm3ON-v320.js";import"./getLessonTextKey-5RT4v2fE-v320.js";import"./dragCardGrip-D8x8rrGU-v320.js";import"./getCardFinish-Db7-Qkci-v320.js";import"./getPackCardRarity-C8avEZzF-v320.js";import"./PackRarity-D2NCBDpy-v320.js";const hr=4/3;function Be(e){return e.join("|")}function vr(e){const t=e.image;return Math.round((t?.width??0)*(t?.height??0)*4*hr)}function pr(e){const t=e.image;e.onUpdate=null,e.image={width:t?.width??0,height:t?.height??0},t?.close?.()}function gr({width:e,budgetBytes:t}){const n=new Map;let r=0,a=!1;async function o(c){for(const u of c)try{return await rr({url:u,width:e})}catch{continue}}function s(){if(r<=t)return;const c=[...n].filter(([,u])=>u.holders===0&&u.texture).sort(([,u],[,h])=>u.usedAt-h.usedAt);for(const[u,h]of c){if(r<=t)return;r-=h.bytes,Ve(h.texture),n.delete(u)}}function i(c){const u=Be(c),h=n.get(u);if(h)return h;const l={promise:Promise.resolve(void 0),texture:void 0,bytes:0,holders:0,usedAt:performance.now()};return l.promise=o(c).then(d=>{if(d){if(a||n.get(u)!==l){Ve(d);return}return l.texture=d,l.bytes=vr(d),d.onUpdate=pr,r+=l.bytes,s(),d}}),n.set(u,l),l}return{retain(c){const u=i(c);return u.holders+=1,u.usedAt=performance.now(),u.promise},release(c){const u=n.get(Be(c));u&&(u.holders=Math.max(0,u.holders-1),u.usedAt=performance.now(),s())},peek(c){return n.get(Be(c))?.texture},readBytes(){return r},dispose(){a=!0;for(const c of n.values())c.texture&&Ve(c.texture);n.clear(),r=0}}}const Er=`
  varying vec2 vPoint;
  varying vec4 vClip;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPoint = world.xz;
    vClip = projectionMatrix * viewMatrix * world;
    gl_Position = vClip;
  }
`,Sr=`
  ${mt}
  uniform float uTime;
  uniform float uSweepStart;
  uniform float uActive;
  uniform float uFlow;
  uniform float uEnergy;
  uniform float uLight;
  uniform float uFacing;
  uniform float uWeight;
  uniform float uSurge;
  uniform float uSurgeStart;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform vec3 uSurface;
  uniform vec2 uHalfSize;
  uniform vec2 uBounds;
  uniform float uCenterDepth;
  uniform float uStrength;
  uniform float uCenterFade;
  uniform float uBoundsFade;
  uniform vec2 uScreenFade;
  uniform float uWash;
  varying vec2 vPoint;
  varying vec4 vClip;
  const float AURA_CORNER = 2.4;
  const float AURA_FALLOFF = 2.0;
  const float BOUNDS_CORNER = 1.8;
  const float SWEEP_SPEED = 6.5;
  const float SWEEP_SOFT = 1.8;
  const float SWEEP_WIDTH = 0.5;
  const float CREST_PERIOD = 5.2;
  const float CREST_SPEED = 1.6;
  const float CREST_WIDTH = 0.2;
  const float CREST_GLOW = 0.8;
  const float SURGE_SPEED = 8.0;
  const float SURGE_WIDTH = 0.35;
  const float SCAN_PITCH = 0.3;
  const float DETAIL_THRESHOLD = 0.03;

  float getRoundedBoxDistance(vec2 local, vec2 halfSize, float corner) {
    vec2 edge = abs(local) - (halfSize - corner);
    return length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - corner;
  }

  float getScreenFade() {
    vec2 screen = abs(vClip.xy / vClip.w);
    vec2 fade = 1.0 - smoothstep(vec2(1.0) - uScreenFade, vec2(1.0), screen);
    return fade.x * fade.y;
  }

  float getWarp(vec2 point, float time) {
    float swell = sin(point.x * 0.5 + time * 0.4) * 0.3;
    if (uEnergy > 0.0) {
      return swell + (valueNoise(vec2(point.x * 0.16 + time * 0.05, point.y * 0.16 - time * 0.07)) - 0.5) * 1.2;
    }
    return swell + sin(point.x * 0.23 + point.y * 0.3 - time * 0.27) * 0.25;
  }

  float getEnvelope(vec2 point, float depth, float warp) {
    float region = getRoundedBoxDistance(vec2(point.x, depth - uCenterDepth), uHalfSize, AURA_CORNER) - warp * 0.6;
    float spread = max(region, 0.0) / AURA_FALLOFF;
    float body = exp(-spread * spread);
    float bounds = getRoundedBoxDistance(point, uBounds, BOUNDS_CORNER);
    float boundsFade = smoothstep(0.0, uBoundsFade, -bounds);
    float centerFade = smoothstep(0.0, uCenterFade, depth);
    float shore = mix(0.72, 1.0, smoothstep(0.0, uBounds.y, depth));
    return body * boundsFade * centerFade * shore * getScreenFade();
  }

  float getSwellCrest(float phase) {
    float swell = 0.5 + 0.5 * sin(phase);
    return swell * swell * swell;
  }

  float getSwells(float inward, float across, float warp, float time) {
    float broad = getSwellCrest((inward + warp) * 1.35 - time * 1.2 + across * 0.07);
    float ripple = getSwellCrest((inward + warp * 0.6) * 2.3 - time * 1.8 - across * 0.11);
    float tide = getSwellCrest((inward - warp * 0.4) * 0.7 - time * 0.5);
    return broad * 0.34 + ripple * 0.14 + tide * 0.2;
  }

  float getShimmer(vec2 point, float inward, float swells, float time) {
    vec2 bent = vec2(point.x, inward) + swells * 1.4;
    float first = sin(bent.x * 1.9 + bent.y * 1.2 + time * 0.6);
    float second = sin(bent.y * 2.2 - bent.x * 1.5 - time * 0.75);
    float caustic = 1.0 - abs(first + second) * 0.5;
    caustic *= caustic;
    caustic *= caustic;
    return caustic * caustic;
  }

  float getScanlines(float inward, float time, float density) {
    float coordinate = inward / SCAN_PITCH - time * 0.25;
    float line = 1.0 - abs(fract(coordinate) - 0.5) * 2.0;
    return line * line * (1.0 - smoothstep(0.18, 0.45, density));
  }

  float getLine(float behind, float width) {
    return exp(-(behind * behind) / (width * width));
  }

  vec2 getCrest(float inward, float time) {
    float cycle = mod(max(time - uSweepStart, 0.0), CREST_PERIOD);
    float front = cycle * CREST_SPEED - 0.6;
    float behind = front - inward;
    float reach = uBounds.y;
    float life = smoothstep(0.0, 0.8, cycle) * (1.0 - smoothstep(reach * 0.5, reach, front));
    if (life <= 0.0) {
      return vec2(0.0);
    }
    float line = getLine(behind, CREST_WIDTH);
    float glow = getLine(behind, CREST_GLOW) * 0.3;
    float wake = smoothstep(-0.2, 0.5, behind) * exp(-max(behind, 0.0) / 1.3) * 0.16;
    return vec2(line * 0.75, glow + wake) * life;
  }

  vec2 getSweep(float inward, float time) {
    float front = uFlow > 0.0 ? (time - uSweepStart) * SWEEP_SPEED - 0.6 : 1000.0;
    float covered = 1.0 - smoothstep(front - SWEEP_SOFT, front, inward);
    float mask = mix(1.0 - covered, covered, uActive);
    float edgeLife = 1.0 - smoothstep(uBounds.y * 0.6, uBounds.y + 1.0, front);
    if (edgeLife <= 0.0) {
      return vec2(mask, 0.0);
    }
    return vec2(mask, getLine(front - SWEEP_SOFT * 0.5 - inward, SWEEP_WIDTH) * edgeLife * 0.55);
  }

  vec2 getSurge(float inward, float swells) {
    if (uSurge <= 0.0) {
      return vec2(0.0);
    }
    float behind = (uTime - uSurgeStart) * SURGE_SPEED - 0.5 - inward;
    float lines = (getLine(behind, SURGE_WIDTH) + getLine(behind - 1.8, SURGE_WIDTH * 1.6) * 0.5) * uFlow;
    return uSurge * vec2(lines * 1.3, 0.45 + swells * 1.4);
  }

  float getWashEnvelope(vec2 point) {
    float across = smoothstep(0.0, uBoundsFade, uBounds.x - abs(point.x));
    return across * getScreenFade() * uWeight;
  }

  float getSparkField(vec2 point, float inward, float time) {
    const float CELL = 0.7;
    vec2 flow = vec2(point.x, inward - time * 0.45);
    vec2 cell = floor(flow / CELL);
    float pick = hash21(cell + 3.7);
    if (pick < 0.4) {
      return 0.0;
    }
    vec2 jitter = vec2(hash21(cell + 11.3), hash21(cell + 27.1)) - 0.5;
    vec2 local = (fract(flow / CELL) - 0.5 - jitter * 0.6) * CELL;
    float radius = length(local);
    float twinkle = 0.5 + 0.5 * sin(time * 3.0 + pick * 40.0);
    float life = sin(3.14159 * fract(time * 0.3 + hash21(cell + 5.9)));
    float core = exp(-(radius * radius) / 0.0012);
    float halo = exp(-(radius * radius) / 0.012) * 0.35;
    return (core + halo) * life * (0.55 + 0.45 * twinkle);
  }

  vec2 getWash(vec2 point, float depth) {
    float time = uTime * uFlow;
    float envelope = getWashEnvelope(point);
    if (envelope <= 0.002) {
      return vec2(0.0);
    }
    float toward = clamp(depth / uBounds.y, 0.0, 1.0);
    float inward = uBounds.y - depth;
    vec2 sweep = getSweep(inward, uTime);
    vec2 core = vec2(point.x / (uHalfSize.x * 1.05), (depth - uCenterDepth) / (uHalfSize.y * 1.25));
    float pool = exp(-dot(core, core) * 1.1);
    float rise = smoothstep(0.0, 0.25, depth / uBounds.y);
    float fill = (pool * 0.75 + smoothstep(0.2, 1.0, toward) * 0.15) * rise;
    float sparks = 0.0;
    if (uFlow > 0.0) {
      sparks = getSparkField(point, inward, time) * (0.6 + pool * 0.4) * rise * 1.6;
    }
    vec2 surge = getSurge(inward, pool);
    return vec2((fill + surge.y * 0.4) * sweep.x, (sparks + surge.x) * sweep.x + sweep.y) * envelope;
  }

  vec3 getMutedColor(vec3 color) {
    vec3 grey = vec3(dot(color, vec3(0.2126, 0.7152, 0.0722)));
    vec3 lightTone = mix(mix(color, grey, 0.4), uSurface, 0.12);
    vec3 darkTone = mix(mix(color, grey, 0.35), uSurface, 0.2);
    return mix(darkTone, lightTone, uLight);
  }

  void main() {
    vec2 point = vPoint;
    float depth = point.y * uFacing;
    if (uWash > 0.5) {
      vec2 wash = getWash(point, depth) * uStrength;
      if (wash.x + wash.y <= 0.002) {
        discard;
      }
      vec3 washFill = mix(getMutedColor(uColor), uColor, 0.65);
      vec3 washLineDark = mix(uAccent, vec3(1.0), 0.45);
      vec3 washLineLight = mix(uColor, uAccent, 0.25);
      vec3 washLine = mix(washLineDark, washLineLight, uLight);
      float lineShare = clamp(wash.y / max(wash.x + wash.y, 0.001), 0.0, 1.0);
      vec3 washColor = mix(washFill, washLine, lineShare);
      float darkAlpha = clamp(wash.x * 0.7 + wash.y, 0.0, 1.0);
      float lightAlpha = clamp(wash.x * 0.5 + wash.y * 0.95, 0.0, 0.92);
      gl_FragColor = mix(vec4(washColor * mix(0.3, 1.0, lineShare), darkAlpha), vec4(washColor, lightAlpha), uLight);
      #include <colorspace_fragment>
      return;
    }
    float scanDensity = fwidth(depth) / SCAN_PITCH;
    float time = uTime * uFlow;
    float warp = getWarp(point, time);
    float envelope = getEnvelope(point, depth, warp) * uWeight;
    if (envelope <= 0.002) {
      discard;
    }
    float inward = uBounds.y - depth;
    float bentInward = inward + warp * 0.45;
    vec2 sweep = getSweep(bentInward, uTime);
    if (sweep.x + sweep.y <= 0.002) {
      discard;
    }
    float swells = getSwells(inward, point.x, warp, time);
    float shimmer = 0.0;
    float scan = 0.0;
    if (envelope * sweep.x > DETAIL_THRESHOLD) {
      shimmer = getShimmer(point, inward, swells, time) * (0.08 + swells * 0.4);
      scan = getScanlines(inward, time, scanDensity) * (0.05 + swells * 0.2);
    }
    vec2 crest = uFlow > 0.0 ? getCrest(bentInward, uTime) : vec2(0.0);
    vec2 surge = getSurge(bentInward, swells);
    float field = 0.3 + swells + shimmer * (1.0 + uSurge * 2.0) + scan + crest.y + surge.y;
    float highlight = (crest.x + surge.x) * sweep.x + sweep.y;
    float intensity = envelope * uStrength * (field * sweep.x + highlight * mix(1.0, 0.7, uLight));
    if (intensity <= 0.002) {
      discard;
    }
    vec3 sideColor = getMutedColor(uColor);
    vec3 accentColor = mix(getMutedColor(uAccent), vec3(1.0), mix(0.18, 0.5, uLight));
    vec3 tint = mix(sideColor, accentColor, clamp(highlight * 1.4 + shimmer * 0.6, 0.0, 0.7));
    vec3 glow = tint * 0.24;
    float glowAlpha = clamp(intensity, 0.0, 1.0);
    float washAlpha = clamp(intensity * 0.55, 0.0, 0.5);
    gl_FragColor = mix(vec4(glow, glowAlpha), vec4(tint, washAlpha), uLight);
    #include <colorspace_fragment>
  }
`;function Ct(e){return new V({vertexShader:Er,fragmentShader:Sr,transparent:!0,depthWrite:!1,toneMapped:!1,blending:B,uniforms:{uTime:{value:0},uSweepStart:{value:-100},uActive:{value:0},uFlow:{value:1},uEnergy:{value:1},uLight:{value:0},uFacing:{value:e},uWeight:{value:0},uSurge:{value:0},uSurgeStart:{value:-100},uColor:{value:new T},uAccent:{value:new T},uSurface:{value:new T},uHalfSize:{value:new te(1,1)},uBounds:{value:new te(1,1)},uCenterDepth:{value:0},uStrength:{value:1},uCenterFade:{value:2},uBoundsFade:{value:1.4},uScreenFade:{value:new te(.12,.1)},uWash:{value:0}}})}const Rt=$.cardWidth*N.height;function mn(e){const t=e.digimonDepth-Rt/2,n=e.supportDepth+Rt/2;return{halfWidth:($.columns-1)/2*e.columnPitch+$.cardWidth/2,halfDepth:(n-t)/2,centerDepth:(t+n)/2}}const yt=.004,Ar=.001,wr=6,xr=1.2,Cr=2.2,Rr=1.5,yr=.55,Mt=.5,Tt=.12,Mr=1.4,Tr=2.6,_r=.45;function Ir(e){const t=mn(e);return{halfSize:new te(t.halfWidth+Rr,t.halfDepth+yr),centerDepth:t.centerDepth}}function Lr({current:e,target:t,delta:n,rate:r}){return e+(t-e)*(1-Math.exp(-r*n))}function Dr({surge:e,side:t,time:n,reducedMotion:r}){const a=n-e.startedAt;if(e.side!==t||a<0||a>Tr)return 0;const o=Math.min(1,a/Tt),s=Math.exp(-Math.max(0,a-Tt)*Mr);return o*s*(r?_r:1)}function _t({material:e,color:t,accent:n,colors:r}){const a=e.uniforms;a.uColor.value.set(t),a.uAccent.value.set(n),a.uSurface.value.set(r.surface),a.uLight.value=r.isLight?1:0,e.blending=r.isLight?ne:B,e.needsUpdate=!0}function br({colors:e,layout:t,lanes:n,activeSide:r,quality:a,reducedMotion:o,pulses:s}){const i=f.useMemo(()=>Ct(1),[]),c=f.useMemo(()=>Ct(-1),[]),u=f.useRef(null),h=f.useRef(null),l=f.useRef({side:void 0,startedAt:-100}),d=f.useRef(void 0),m=f.useRef(new Set),p=t.bounds.halfWidth+Mt,v=t.bounds.halfDepth+Mt;return f.useEffect(()=>()=>{i.dispose(),c.dispose()},[i,c]),f.useEffect(()=>{_t({material:i,color:e.player,accent:e.playerAccent,colors:e}),_t({material:c,color:e.opponent,accent:e.opponentAccent,colors:e})},[i,c,e]),f.useEffect(()=>{const S=Ir(n);for(const g of[i,c])g.uniforms.uHalfSize.value.copy(S.halfSize),g.uniforms.uBounds.value.set(p,v),g.uniforms.uCenterDepth.value=S.centerDepth,g.uniforms.uStrength.value=t.aura.strength,g.uniforms.uCenterFade.value=t.aura.centerFade,g.uniforms.uBoundsFade.value=t.aura.boundsFade,g.uniforms.uScreenFade.value.x=t.aura.screenFadeX,g.uniforms.uWash.value=t.aura.wash?1:0},[i,c,t,n,p,v]),f.useEffect(()=>{for(const S of[i,c])S.uniforms.uEnergy.value=a.floorEnergy?1:0,S.uniforms.uFlow.value=o?0:1},[i,c,a.floorEnergy,o]),f.useEffect(()=>{for(const S of s)S.kind!==H.FINALE.value||m.current.has(S.key)||(m.current.add(S.key),d.current=S.side)},[s]),j((S,g)=>{const R=o?1:Math.min(g,.06666666666666667),A=S.clock.elapsedTime;d.current&&(l.current={side:d.current,startedAt:A+(o?0:ht/1e3)},d.current=void 0);const x=[{material:i,mesh:u.current,side:M.Viewer,active:r>0},{material:c,mesh:h.current,side:M.Opponent,active:r<0}];for(const{material:y,mesh:C,side:_,active:F}of x){const w=y.uniforms,P=Dr({surge:l.current,side:_,time:A,reducedMotion:o}),L=F||P>0?1:0;if(w.uActive.value!==L&&(w.uActive.value=L,w.uSweepStart.value=A),w.uTime.value=A,w.uSurge.value=P,w.uSurgeStart.value=l.current.startedAt,w.uWeight.value=Lr({current:w.uWeight.value,target:L,delta:R,rate:L===1?wr:xr}),C){const k=L===0&&A-w.uSweepStart.value>(o?0:Cr);C.visible=w.uWeight.value>Ar&&!k}}}),E.jsxs(E.Fragment,{children:[E.jsx("mesh",{ref:u,"rotation-x":-Math.PI/2,position:[0,yt,v/2],scale:[p*2,v,1],material:i,renderOrder:-5,frustumCulled:!1,visible:!1,children:E.jsx("planeGeometry",{})}),E.jsx("mesh",{ref:h,"rotation-x":-Math.PI/2,position:[0,yt,-v/2],scale:[p*2,v,1],material:c,renderOrder:-5,frustumCulled:!1,visible:!1,children:E.jsx("planeGeometry",{})})]})}const ve={SKIP:{value:"skip"},ON_TIME:{value:"on-time"},LATE:{value:"late"}},Me=15,Or=1e3/60,It=250,Nr=10;function hn(e,t){return Math.max(1,Math.round(1e3/e/t))}function Fr(e,t){return hn(e,t)*Math.max(1,Math.round(e/Nr))}function Pr(){const e=new Float64Array(Me),t=new Float64Array(Me);let n=0,r=0,a=Or,o,s,i=!1;function c(h){const l=o===void 0?0:h-o;o=h,!(l<=0||l>=It)&&(e[r]=l,r=(r+1)%Me,n=Math.min(Me,n+1),t.set(e),t.fill(Number.POSITIVE_INFINITY,n),t.sort(),a=t[Math.floor(n/2)])}function u({now:h,frameRate:l,animating:d,paused:m}){if(c(h),m)return s=void 0,ve.SKIP.value;const p=d?hn(l,a):Fr(l,a),v=s===void 0?Number.POSITIVE_INFINITY:h-s,S=Math.round(v/a);if(S<p)return ve.SKIP.value;const g=d&&i&&S>p&&v<It;return s=h,i=d,g?ve.LATE.value:ve.ON_TIME.value}return{decideFrame:u,readVsyncMilliseconds:()=>a}}const kr=240;function Ur({activity:e,frameRate:t,reducedMotion:n}){const r=G(s=>s.get),a=G(s=>s.set),o=f.useRef({frameRate:t,reducedMotion:n});return f.useEffect(()=>{o.current={frameRate:t,reducedMotion:n}},[t,n]),f.useEffect(()=>{const{clock:s}=r();s.autoStart=!1,s.stop();const i=Pr();let c;const u=r().invalidate;let h=!0,l,d=0;a({invalidate:()=>{h=!0}});const m=p=>{d=requestAnimationFrame(m),l??=p;const v=e.current,S=i.decideFrame({now:p,frameRate:Math.min(o.current.frameRate,v.frameRateCap),animating:!o.current.reducedMotion||h||p<v.busyUntil||p<v.pacedUntil,paused:cr.isOpen()});S!==ve.SKIP.value&&(h=!1,v.renderedFrames+=1,S===ve.LATE.value&&(v.lateGaps.push({start:c??p,end:p}),v.lateGaps.length>kr&&v.lateGaps.shift()),c=p,r().advance((p-l)/1e3,!0))};return d=requestAnimationFrame(m),()=>{cancelAnimationFrame(d),a({invalidate:u})}},[e,r,a]),null}function vn({field:e,camera:t,canvas:n,size:r}){const a=Pe();a.begin(t,new DOMRect(0,0,r.width,r.height));let o;return s=>{if(!s)return;const i=s.permanentId?e.permanents.get(s.permanentId):void 0;if(i)return new b(i.top.x,0,i.top.z);const c=s.zoneKey?e.zones.get(s.zoneKey):void 0;if(c)return new b(c.pose.x,0,c.pose.z);const u=new b;if(s.boardPoint)return a.project(s.boardPoint.x,s.boardPoint.y,u)?u:void 0;const h=s.locate?.();if(h)return o||(o=Pe(),o.begin(t,n.getBoundingClientRect())),o.project(h.x,h.y,u)?u:void 0}}const ge=new oe(1,1),pn=new on(.5,.65,1,16,1,!0),gn=new Vn(.8,.025,6,32),En=new Bn(.16,0),Hr=Object.values(H);function nt(e){return Hr.find(t=>t.value===e)??H.SUMMON}function ke({buffer:e,x:t,z:n,startedAt:r,strength:a,color:o}){const s=e.next%e.ripples.length;e.ripples[s].set(t,n,r,a),e.colors[s].set(o),e.next=s+1}const rt=.38,zr=.55,Wr=[0,1,2],Te=new sn,me="#ffffff",vt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Gr=`
  uniform float uRadius;
  uniform float uWidth;
  uniform float uAlpha;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float radius = length(vUv * 2.0 - 1.0);
    float gap = abs(radius - uRadius);
    float ring = exp(-gap * gap / (uWidth * uWidth));
    float inner = smoothstep(uRadius, 0.0, radius) * 0.25;
    gl_FragColor = vec4(uColor * 2.2, (ring + inner) * uAlpha);
    #include <colorspace_fragment>
  }
`,Vr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Br=`
  uniform float uTime;
  uniform float uAlpha;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float vertical = 1.0 - vUv.y;
    float scan = 0.65 + 0.35 * sin(vUv.y * 40.0 - uTime * 18.0);
    float streak = 0.6 + 0.4 * sin(vUv.x * 6.2831853 * 6.0 + uTime * 4.0);
    float alpha = pow(vertical, 1.6) * scan * streak * uAlpha;
    gl_FragColor = vec4(uColor * 2.6, alpha);
    #include <colorspace_fragment>
  }
`,jr=`
  uniform float uHead;
  uniform float uAlpha;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
    float core = pow(across, 6.0);
    float glow = pow(across, 1.5) * 0.35;
    float behind = uHead - vUv.x;
    float trail = behind >= 0.0 ? exp(-behind * 3.0) : 0.0;
    float head = exp(-pow((vUv.x - uHead) * 18.0, 2.0)) * 2.0;
    float alpha = (core + glow) * (trail + head) * uAlpha;
    gl_FragColor = vec4(uColor * (2.0 + head), clamp(alpha, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`,Kr=`
  uniform float uProgress;
  uniform float uSpin;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    vec2 point = vUv * 2.0 - 1.0;
    float radius = length(point);
    float angle = atan(point.y, point.x);
    float grow = 1.0 - pow(1.0 - uProgress, 3.0);
    float reach = mix(0.2, 1.0, grow);
    float rays = pow(abs(sin(angle * 13.0 + uSpin)), 14.0) + pow(abs(sin(angle * 7.0 - uSpin * 0.6 + 1.3)), 24.0) * 0.8;
    float rayMask = rays * smoothstep(reach, reach * 0.25, radius);
    float core = exp(-radius * radius * 10.0 / (0.15 + uProgress));
    float ring = exp(-pow((radius - reach * 0.8) * 12.0, 2.0)) * 0.7;
    vec3 warm = mix(uColor, vec3(1.0, 0.78, 0.25), 0.55);
    vec3 color = mix(warm, vec3(1.0, 0.97, 0.88), clamp(core * 1.4, 0.0, 1.0));
    float fade = pow(1.0 - uProgress, 1.4);
    float alpha = (rayMask * 1.2 + core * 1.6 + ring) * fade;
    gl_FragColor = vec4(color * 1.6, clamp(alpha, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`,Yr=.55,$r=3.6,Xr=ht/1e3,Zr=.14,Lt=[{delay:0,strength:1.5},{delay:.16,strength:1},{delay:.38,strength:.6}];function Sn(e,t){return new V({vertexShader:vt,fragmentShader:Kr,transparent:!0,depthWrite:!1,depthTest:!1,blending:B,uniforms:{uProgress:{value:0},uSpin:{value:t},uColor:{value:new T(e)}}})}function qr({color:e,startedAt:t,scale:n}){const r=G(s=>s.camera),a=f.useRef(null),o=f.useMemo(()=>Sn(e,Math.random()*6),[e]);return f.useEffect(()=>()=>o.dispose(),[o]),j(s=>{const i=s.clock.elapsedTime-t,c=Yr*Math.sqrt(n);o.uniforms.uProgress.value=Math.min(1,Math.max(0,i/c)),o.uniforms.uSpin.value+=.02,a.current&&(a.current.quaternion.copy(r.quaternion),a.current.visible=i>=0&&i<c)}),E.jsx("mesh",{ref:a,"position-y":1.4*n,scale:$r*n,geometry:ge,material:o,renderOrder:10})}function at(e){return 1-(1-e)**3}function An(e,t){return new V({vertexShader:vt,fragmentShader:Gr,transparent:!0,depthWrite:!1,blending:t?ne:B,uniforms:{uRadius:{value:0},uWidth:{value:.05},uAlpha:{value:1},uColor:{value:new T(e)}}})}function wn(e,t){return new V({vertexShader:Vr,fragmentShader:Br,transparent:!0,depthWrite:!1,side:un,blending:t?ne:B,uniforms:{uTime:{value:0},uAlpha:{value:1},uColor:{value:new T(e)}}})}function xn(e,t){return new V({vertexShader:vt,fragmentShader:jr,transparent:!0,depthWrite:!1,blending:t?ne:B,uniforms:{uHead:{value:0},uAlpha:{value:1},uColor:{value:new T(e)}}})}function Cn(e){return new ln({color:new T(e).multiplyScalar(2.4),transparent:!0})}function Rn(e){return new ln({color:new T(e).multiplyScalar(1.8),transparent:!0})}function Qr(e){return e.value===H.EVOLVE.value}function Jr(e){return e.value===H.DELETE.value||e.value===H.IMPACT.value||e.value===H.FINALE.value}function ea({entry:e,color:t,isLight:n,calm:r}){return{ring:e.hasRing?An(t,n):void 0,pillar:!r&&e.pillarHeight>0?wn(t,n):void 0,helix:!r&&Qr(e)?Cn(t):void 0,shard:!r&&Jr(e)?Rn(t):void 0}}function ta(e){e.ring?.dispose(),e.pillar?.dispose(),e.helix?.dispose(),e.shard?.dispose()}function na({from:e,to:t,color:n,isLight:r,startedAt:a,durationSeconds:o}){const s=f.useMemo(()=>xn(n,r),[n,r]),i=f.useMemo(()=>{const c=new b().subVectors(t,e);return{length:Math.max(.01,Math.hypot(c.x,c.z)),angle:Math.atan2(-c.z,c.x),middle:new b().addVectors(e,t).multiplyScalar(.5)}},[e,t]);return f.useEffect(()=>()=>s.dispose(),[s]),j(c=>{const u=c.clock.elapsedTime-a;s.uniforms.uHead.value=Math.min(1.15,u/rt),s.uniforms.uAlpha.value=Math.max(0,1-u/o)}),E.jsx("mesh",{position:[i.middle.x,.08,i.middle.z],rotation:[-Math.PI/2,0,i.angle],scale:[i.length,zr,1],geometry:ge,material:s})}function ra(e){return Array.from({length:e},(t,n)=>{const r=n/e*Math.PI*2+Math.random()*.4;return new b(Math.cos(r),1.2+Math.random()*1.4,Math.sin(r)).multiplyScalar(2+Math.random()*2)})}function aa(e,t){return e.value===H.DELETE.value?1-at(t):at(t)}function oa({effect:e,isLight:t,shardCount:n,onDone:r}){const{entry:a,color:o,position:s,target:i,burst:c,burstScale:u=1,shardScale:h=1,calm:l=!1,startedAt:d,key:m}=e,p=f.useRef(null),v=f.useRef(null),S=f.useRef(null),g=f.useRef(null),R=f.useRef(!1),A=f.useMemo(()=>ea({entry:a,color:o,isLight:t,calm:l}),[a,o,t,l]),x=f.useMemo(()=>ra(Math.round(n*h)),[n,h]),y=a.ringRadius*2.4;return f.useEffect(()=>()=>ta(A),[A]),j(C=>{const _=C.clock.elapsedTime-d;if(p.current&&(p.current.visible=_>=0),_<0)return;const F=Math.min(1,_/a.durationSeconds);if(F>=1&&!R.current){R.current=!0,r(m);return}const w=1-F,{ring:P,pillar:L,helix:k,shard:W}=A;if(P&&(P.uniforms.uRadius.value=aa(a,F)*.8,P.uniforms.uAlpha.value=w*w,P.uniforms.uWidth.value=.03+F*.05),v.current&&L){const z=at(Math.min(1,F*2.5));v.current.scale.set(1+F*.6,Math.max(.001,z),1+F*.6),L.uniforms.uTime.value=_,L.uniforms.uAlpha.value=w}if(S.current&&k){S.current.rotation.y=_*6;const z=S.current.children;for(let I=0;I<z.length;I+=1){const Z=(F*1.6+I*.33)%1;z[I].position.y=Z*a.pillarHeight,z[I].scale.setScalar(1-Z*.6)}k.opacity=w}if(g.current&&W){for(let z=0;z<x.length;z+=1){const I=x[z];Te.position.set(I.x*_,I.y*_-4.9*_*_+.3,I.z*_),Te.rotation.set(_*7+z,_*5,0),Te.updateMatrix(),g.current.setMatrixAt(z,Te.matrix)}g.current.instanceMatrix.needsUpdate=!0,W.opacity=w}}),E.jsxs("group",{ref:p,children:[i?E.jsx(na,{from:s,to:i,color:o,isLight:t,startedAt:d,durationSeconds:a.durationSeconds}):null,E.jsxs("group",{position:s,children:[c?E.jsx(qr,{color:o,startedAt:d,scale:u}):null,A.ring?E.jsx("mesh",{"rotation-x":-Math.PI/2,"position-y":.06,scale:y,geometry:ge,material:A.ring}):null,A.pillar?E.jsx("group",{ref:v,children:E.jsx("mesh",{"position-y":a.pillarHeight/2,"scale-y":a.pillarHeight,geometry:pn,material:A.pillar})}):null,A.helix?E.jsx("group",{ref:S,children:Wr.map(C=>E.jsx("mesh",{"rotation-x":Math.PI/2,geometry:gn,material:A.helix},C))}):null,A.shard?E.jsx("instancedMesh",{ref:g,args:[En,A.shard,x.length],frustumCulled:!1}):null]})]})}function ia(){const e=f.useMemo(()=>({ring:An(me,!1),pillar:wn(me,!1),beam:xn(me,!1),burst:Sn(me,0),helix:Cn(me),shard:Rn(me)}),[]);return f.useEffect(()=>()=>{for(const t of Object.values(e))t.dispose()},[e]),E.jsxs("group",{visible:!1,children:[E.jsx("mesh",{geometry:ge,material:e.ring}),E.jsx("mesh",{geometry:pn,material:e.pillar}),E.jsx("mesh",{geometry:ge,material:e.beam}),E.jsx("mesh",{geometry:ge,material:e.burst}),E.jsx("mesh",{geometry:gn,material:e.helix}),E.jsx("instancedMesh",{args:[En,e.shard,1],frustumCulled:!1})]})}function sa({pulse:e,entry:t,target:n,now:r,ripples:a,impulse:o,energy:s,activity:i,reducedMotion:c}){const u=r+(c?0:Xr),h=c?Lt.slice(0,1):Lt;for(const d of h)ke({buffer:a,x:n.x,z:n.z,startedAt:u+d.delay,strength:c?.6:d.strength,color:e.color});c||(o.current={strength:t.shake,startedAt:u}),s.current=1.5,i.current.busyUntil=Math.max(i.current.busyUntil,performance.now()+(u-r+t.durationSeconds+1.2)*1e3);const l={key:e.key,entry:t,color:e.color,position:n,burst:!c,burstScale:2.2,shardScale:3,calm:c,startedAt:u};return c?[l]:[l,{key:`${e.key}:echo`,entry:nt(H.SECURITY.value),color:e.color,position:n,startedAt:u+Zr}]}function je(e){return new b(0,0,e===M.Viewer?xt:-xt)}function la({pulses:e,field:t,projectionCamera:n,ripples:r,impulse:a,energy:o,activity:s,isLight:i,shardCount:c,reducedMotion:u}){const h=G(g=>g.gl.domElement),l=G(g=>g.clock),d=G(g=>g.size),[m,p]=f.useState([]),v=f.useRef(new Set);f.useEffect(()=>{const g=vn({field:t,camera:n,canvas:h,size:d}),R=[];for(const A of e){if(v.current.has(A.key))continue;v.current.add(A.key);const x=nt(A.kind),y=l.elapsedTime,C=g(A.origin)??je(A.side),_=A.target?g(A.target)??je(et(A.side)):void 0;if(x.value===H.FINALE.value){R.push(...sa({pulse:A,entry:x,target:_??je(et(A.side)),now:y,ripples:r,impulse:a,energy:o,activity:s,reducedMotion:u}));continue}if(x.hasRing&&ke({buffer:r,x:C.x,z:C.z,startedAt:y,strength:.5,color:A.color}),_){const w=y+rt;ke({buffer:r,x:_.x,z:_.z,startedAt:w,strength:.7,color:A.color}),R.push({key:`${A.key}:arrival`,entry:nt(H.IMPACT.value),color:A.color,position:_,burst:!0,startedAt:w})}x.value===H.TURN.value&&(r.sweepStart=y,r.sweepDirection=A.side===M.Viewer?1:-1,r.sweepColor.set(A.color)),!u&&x.shake>0&&(a.current={strength:Math.max(x.shake,a.current.strength),startedAt:y}),o.current=Math.min(1.5,o.current+x.shake*3+.2);const F=!_&&(x.value===H.IMPACT.value||x.value===H.SECURITY.value);s.current.busyUntil=Math.max(s.current.busyUntil,performance.now()+(x.durationSeconds+rt+1.2)*1e3),R.push({key:A.key,entry:x,color:A.color,position:C,target:_,burst:F,startedAt:y})}R.length>0&&p(A=>[...A,...R])},[e,t,n,h,d,l,r,a,o,s,u]);const S=g=>{p(R=>R.filter(A=>A.key!==g))};return E.jsxs(E.Fragment,{children:[E.jsx(ia,{}),m.map(g=>E.jsx(oa,{effect:g,isLight:i,shardCount:c,onDone:S},g.key))]})}const ua=`
  varying vec2 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ca=`
  uniform vec4 uEggs;
  uniform vec4 uRaising;
  uniform float uStrength;
  uniform float uLevel;
  uniform float uSocket;
  uniform float uFeather;
  uniform float uRadius;
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uRim;
  varying vec2 vWorld;

  float measureRoundedBox(vec2 point, vec4 box) {
    vec2 corner = abs(point - box.xy) - box.zw + uRadius;
    return length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - uRadius;
  }

  float traceSweep(vec2 point, vec4 box) {
    vec2 offset = (point - box.xy) / box.zw;
    float angle = atan(offset.y, offset.x);
    return pow(0.5 + 0.5 * cos(angle - uTime * 1.4), 10.0);
  }

  void main() {
    vec2 low = min(uEggs.xy - uEggs.zw, uRaising.xy - uRaising.zw);
    vec2 high = max(uEggs.xy + uEggs.zw, uRaising.xy + uRaising.zw);
    vec4 area = vec4((low + high) * 0.5, (high - low) * 0.5);
    float gap = measureRoundedBox(vWorld, area);
    float shade = smoothstep(0.0, uFeather, gap);
    float dim = shade * uStrength;

    float sweep = traceSweep(vWorld, area);
    float line = exp(-abs(gap - 0.035) / 0.022);
    float halo = exp(-max(gap, 0.0) / 0.22) * step(0.0, gap) * 0.32;
    float rim = clamp((line * (0.55 + 0.45 * sweep) + halo * (0.6 + 0.4 * sweep)) * uLevel, 0.0, 1.0);

    float socket = abs(measureRoundedBox(vWorld, uRaising - vec4(0.0, 0.0, 0.07, 0.07)));
    rim = max(rim, exp(-socket / 0.014) * 0.6 * uLevel * uSocket);

    float alpha = max(dim, rim);
    if (alpha < 0.003) {
      discard;
    }
    vec3 color = mix(uColor, uRim, rim / alpha);
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;function fa(){return new V({vertexShader:ua,fragmentShader:ca,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uEggs:{value:new Ne},uRaising:{value:new Ne},uStrength:{value:0},uLevel:{value:0},uSocket:{value:1},uFeather:{value:.05},uRadius:{value:.18},uTime:{value:0},uColor:{value:new T("#040912")},uRim:{value:new T("#7fd4ff")}}})}const Dt=.1;function bt({point:e,cardWidth:t}){return{x:e?.x??0,z:e?.z??0,halfWidth:t/2+Dt,halfDepth:t*N.height/2+Dt}}function da(e){return{eggs:bt({point:e.zones[`${M.Viewer}:${re.EGGS.value}`],cardWidth:ir}),raising:bt({point:e.zones[`${M.Viewer}:${re.RAISING.value}`],cardWidth:$.cardWidth})}}const ma=`${M.Viewer}:${re.RAISING.value}`;function ha(e){return e.has(ma)?0:1}const va=.18,pa=1/30;function ga({level:e,active:t,delta:n,reducedMotion:r}){const a=t?1:0;if(r)return a;const o=Math.min(Math.max(n,0),pa)/va;return a>e?Math.min(a,e+o):Math.max(a,e-o)}const Ot=160,Ea=.05,Sa=20,yn=.55,Aa=2.2,wa=1-Math.pow(1-yn,Aa),Nt=50,xa=200;function Ft(e,t){e.set(t.x,t.z,t.halfWidth,t.halfDepth)}function Ca({active:e,breedingPermanents:t,rimColor:n,layout:r,linearBlending:a,activity:o,reducedMotion:s}){const i=f.useRef(null),c=f.useRef(0),u=G(m=>m.invalidate),h=f.useMemo(()=>new oe(Ot,Ot).rotateX(-Math.PI/2),[]),l=f.useMemo(fa,[]);f.useEffect(()=>()=>{h.dispose(),l.dispose()},[h,l]),f.useEffect(()=>{const m=da(r);Ft(l.uniforms.uEggs.value,m.eggs),Ft(l.uniforms.uRaising.value,m.raising),u()},[r,l,u]);const d=ha(t);return f.useEffect(()=>{l.uniforms.uSocket.value=d,u()},[d,l,u]),f.useEffect(()=>{l.uniforms.uRim.value.set(n),u()},[n,l,u]),f.useEffect(()=>{o.current.busyUntil=Math.max(o.current.busyUntil,performance.now()+Nt),u()},[e,o,u]),j((m,p)=>{const v=ga({level:c.current,active:e,delta:p,reducedMotion:s});c.current=v;const S=a?wa:yn,g=v*v*(3-2*v);l.uniforms.uStrength.value=g*S,l.uniforms.uLevel.value=g,l.uniforms.uTime.value=s?0:m.clock.elapsedTime,i.current&&(i.current.visible=v>0),e&&!s&&(o.current.pacedUntil=Math.max(o.current.pacedUntil,performance.now()+xa)),v!==(e?1:0)&&(o.current.busyUntil=Math.max(o.current.busyUntil,performance.now()+Nt))}),E.jsx("mesh",{ref:i,geometry:h,material:l,"position-y":Ea,renderOrder:Sa,frustumCulled:!1,visible:!1})}const Ra=`
  attribute vec3 aColor;
  attribute float aStrength;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vStrength;
  void main() {
    vUv = uv;
    vColor = aColor;
    vStrength = aStrength;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,ya=`
  uniform float uTime;
  uniform float uLight;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vStrength;
  void main() {
    float fade = pow(1.0 - vUv.y, 2.2);
    float drift = 0.7 + 0.3 * sin(vUv.y * 14.0 - uTime * 1.6);
    float streaks = 0.75 + 0.25 * sin(vUv.x * 6.2831853 * 5.0 + uTime * 0.5);
    float alpha = fade * drift * streaks * vStrength * 0.42;
    if (alpha < 0.003) {
      discard;
    }
    gl_FragColor = vec4(vColor * mix(1.8, 1.0, uLight), clamp(alpha, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;function Ma(){return new V({vertexShader:Ra,fragmentShader:ya,transparent:!0,depthWrite:!1,side:un,blending:B,uniforms:{uTime:{value:0},uLight:{value:0}}})}const Ta=`
  attribute vec3 aColor;
  attribute float aProgress;
  attribute float aStrength;
  attribute float aKind;
  varying vec2 vPoint;
  varying vec3 vColor;
  varying float vProgress;
  varying float vStrength;
  varying float vKind;
  void main() {
    vPoint = uv * 2.0 - 1.0;
    vColor = aColor;
    vProgress = aProgress;
    vStrength = aStrength;
    vKind = aKind;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,_a=`
  uniform float uTime;
  uniform float uLight;
  varying vec2 vPoint;
  varying vec3 vColor;
  varying float vProgress;
  varying float vStrength;
  varying float vKind;

  float hashCell(vec2 cell) {
    return fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
  }

  float getCardDistance(vec2 point, float grow) {
    vec2 halfSize = vec2(0.4167, 0.582) + grow;
    vec2 inner = abs(point) - (halfSize - 0.07);
    return length(max(inner, 0.0)) + min(max(inner.x, inner.y), 0.0) - 0.07;
  }

  float getLine(float distance, float center, float width) {
    float offset = (distance - center) / width;
    return exp(-offset * offset);
  }

  void main() {
    float angle = atan(vPoint.y, vPoint.x);
    float distance = getCardDistance(vPoint, 0.0);
    float outside = max(distance, 0.0);
    vec3 color = vColor;
    float alpha = 0.0;
    if (vKind < 0.5) {
      float runner = pow(0.5 + 0.5 * sin(angle * 2.0 - uTime * 1.4), 10.0);
      float halo = exp(-outside * 11.0) * step(0.0, distance);
      float edge = getLine(distance, 0.035, 0.018);
      alpha = (halo * 0.38 + edge * (0.3 + 0.7 * runner)) * vStrength;
      color = mix(vColor, vec3(1.0), runner * edge * 0.35);
    } else if (vKind < 1.5) {
      float grow = 1.0 - pow(1.0 - vProgress, 3.0);
      float fade = pow(1.0 - vProgress, 1.5);
      alpha = (getLine(distance, mix(0.03, 0.24, grow), 0.035) + exp(-outside * 9.0) * step(0.0, distance) * 0.3) * fade;
    } else if (vKind > 2.5) {
      float breath = 0.82 + 0.18 * sin(uTime * 1.6);
      float ring = getLine(distance, 0.05, 0.016);
      float glow = exp(-outside * 14.0) * step(0.0, distance);
      float stars = pow(0.5 + 0.5 * cos(angle * 3.0 - uTime * 1.5), 28.0);
      float twinkle = getLine(distance, 0.05, 0.03) * stars;
      alpha = (ring * 0.55 * breath + glow * 0.2 * breath + twinkle * 0.95) * vStrength;
      color = mix(vColor, vec3(1.0), twinkle * 0.45);
    } else {
      float settle = 1.0 - pow(1.0 - vProgress, 3.0);
      float reach = mix(0.42, 0.03, settle);
      float window = getLine(distance, reach, 0.09);
      float arms = pow(0.5 + 0.5 * sin(angle * 3.0 + distance * 22.0 - vProgress * 8.0), 6.0);
      vec2 sparkCell = floor(vec2(angle * 9.0, distance * 30.0 + vProgress * 5.0));
      float sparks = step(0.9, hashCell(sparkCell)) * (0.6 + 0.4 * sin(uTime * 20.0 + sparkCell.x));
      alpha = (arms * 0.7 + sparks * 0.55) * window * sin(vProgress * 3.14159265);
      color = mix(vColor, vec3(1.0), 0.3);
    }
    if (alpha < 0.003) {
      discard;
    }
    gl_FragColor = vec4(color * mix(1.6, 1.0, uLight), clamp(alpha, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;function Ia(){return new V({vertexShader:Ta,fragmentShader:_a,transparent:!0,depthWrite:!1,blending:B,uniforms:{uTime:{value:0},uLight:{value:0}}})}const La=`
  varying vec2 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Da=`
  uniform vec2 uCenter;
  uniform vec2 uHalf;
  uniform float uStrength;
  uniform vec3 uColor;
  varying vec2 vWorld;
  void main() {
    vec2 offset = (vWorld - uCenter) / uHalf;
    float distance = length(offset);
    float shade = smoothstep(1.25, 2.6, distance);
    float alpha = shade * uStrength;
    if (alpha < 0.003) {
      discard;
    }
    gl_FragColor = vec4(uColor, alpha);
    #include <colorspace_fragment>
  }
`;function ba(){return new V({vertexShader:La,fragmentShader:Da,transparent:!0,depthWrite:!1,uniforms:{uCenter:{value:new te},uHalf:{value:new te(.5,.5*N.height)},uStrength:{value:0},uColor:{value:new T("#04060e")}}})}const ce={IDLE:{value:"idle"},SETTLED:{value:"settled"},TRANSITION:{value:"transition"}},we={CHANNEL:{name:"CHANNEL",value:"channel",shaderCode:0,isColumn:!1},TINT:{name:"TINT",value:"tint",shaderCode:1,isColumn:!1},ARRIVAL:{name:"ARRIVAL",value:"arrival",shaderCode:2,isColumn:!1},SUMMONING:{name:"SUMMONING",value:"summoning",shaderCode:3,isColumn:!1},COLUMN:{name:"COLUMN",value:"column",shaderCode:0,isColumn:!0}},O={liftRiseSeconds:.28,channelRiseSeconds:.3,sourceSwellSeconds:.5,flashSeconds:.42,flashStrength:.3,shakeSeconds:.3,shakeAmplitude:.05,tintSeconds:.7,tintStrength:.9,steadyTintStrength:.7,focusDim:.42,materializeSeconds:.42,sweepSeconds:.26,arrivalSeconds:.6};function Pt(e,t){if(!(e<0||e>t))return e/t}function Oa(e,t){return t?1:Math.min(1,Math.max(0,e/O.channelRiseSeconds))}function Na(e,t){return t||e<0||e>O.sourceSwellSeconds?0:Math.sin(e/O.sourceSwellSeconds*Math.PI)*.35}function Fa({permanents:e,time:t,reducedMotion:n,arrivalColor:r,summoningColor:a}){const o=[];for(const s of e){if(s.hidden||s.opacity<=.05)continue;const{cue:i,timeline:c}=s.cues,u={x:s.top.x,z:s.top.z,width:s.top.width,yaw:s.top.yaw};if(i.summoning&&o.push({...u,kind:we.SUMMONING,color:a,progress:1,strength:1}),i.channel){const d=Oa(t-c.channelAt,n),m=Na(t-c.sourceAt,n);o.push({...u,kind:we.CHANNEL,color:i.channel.color,progress:d,strength:i.channel.strength*d+m}),o.push({...u,kind:we.COLUMN,color:i.channel.color,progress:d,strength:i.channel.column*d+m})}const h=n?void 0:Pt(t-c.tintAt,O.tintSeconds);i.tint&&h!==void 0&&o.push({...u,kind:we.TINT,color:i.tint.color,progress:h,strength:1});const l=n?void 0:Pt(t-c.landingAt,O.arrivalSeconds);l!==void 0&&o.push({...u,kind:we.ARRIVAL,color:r,progress:l,strength:1})}return o}const Pa=.998,ka=Math.max(O.liftRiseSeconds,O.channelRiseSeconds),Ua=Math.max(O.flashSeconds,O.sourceSwellSeconds),Ha=Math.max(O.materializeSeconds+O.sweepSeconds,O.arrivalSeconds);function xe({time:e,startedAt:t,seconds:n}){const r=e-t;return r>=0&&r<=n}function za(e,t){const{timeline:n}=e;return xe({time:t,startedAt:n.channelAt,seconds:ka})||xe({time:t,startedAt:n.sourceAt,seconds:Ua})||xe({time:t,startedAt:n.tintAt,seconds:O.tintSeconds})||xe({time:t,startedAt:n.shakeAt,seconds:O.shakeSeconds})||xe({time:t,startedAt:n.landingAt,seconds:Ha})}function Wa({permanents:e,focus:t,time:n,reducedMotion:r}){if(t.level>0&&t.level<Pa)return ce.TRANSITION.value;if(r)return ce.IDLE.value;let a=!1;for(const{cues:o}of e){if(za(o,n))return ce.TRANSITION.value;a||=o.cue.channel!==void 0}return a?ce.SETTLED.value:ce.IDLE.value}const ot=48,it=12,kt=2.4,Mn=.5*Math.SQRT2*1.06,Ga=Mn*N.height,Va=1.25,Ut=.03,Ba=.028,ja="#8fe9ff",Ka="#3f74c9",Ya="#e89a0c",$a="#c98a00",Xa=.5,Za=.26,Ht=250,Tn=[{name:"aColor",size:3},{name:"aProgress",size:1},{name:"aStrength",size:1},{name:"aKind",size:1}],_n=[{name:"aColor",size:3},{name:"aStrength",size:1}];function In(e,t,n){for(const r of n)e.setAttribute(r.name,new dt(new Float32Array(t*r.size),r.size));return e}function qa(){return In(new oe(1,1).rotateX(-Math.PI/2),ot,Tn)}function Qa(){return In(new on(1,1,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),it,_n)}function ue(e,t){return e.getAttribute(t)}function zt(e,t){for(const n of t)ue(e,n.name).needsUpdate=!0}function Ja(e,t){for(const n of e)n.blending=t?ne:B,n.uniforms.uLight.value=t?1:0,n.needsUpdate=!0}function eo({field:e,isLight:t,activity:n,reducedMotion:r}){const a=f.useRef(null),o=f.useRef(null),s=f.useRef(null),i=f.useMemo(qa,[]),c=f.useMemo(Qa,[]),u=f.useMemo(()=>new oe(40,24).rotateX(-Math.PI/2),[]),h=f.useMemo(Ia,[]),l=f.useMemo(Ma,[]),d=f.useMemo(ba,[]),m=f.useMemo(()=>new sn,[]),p=f.useMemo(()=>new T,[]);return f.useEffect(()=>()=>{i.dispose(),c.dispose(),u.dispose(),h.dispose(),l.dispose(),d.dispose()},[i,c,u,h,l,d]),f.useEffect(()=>{Ja([h,l],t),d.uniforms.uColor.value.set(t?"#2a2140":"#04060e")},[h,l,d,t]),j(v=>{const S=v.clock.elapsedTime,g=r?0:S;h.uniforms.uTime.value=g,l.uniforms.uTime.value=g;const R=Fa({permanents:e.permanents.values(),time:S,reducedMotion:r,arrivalColor:t?Ka:ja,summoningColor:t?$a:Ya}),A=ue(i,"aColor"),x=ue(i,"aProgress"),y=ue(i,"aStrength"),C=ue(i,"aKind"),_=ue(c,"aColor"),F=ue(c,"aStrength");let w=0,P=0;for(const I of R){if(p.set(I.color),m.rotation.set(0,I.yaw,0),I.kind.isColumn){if(!o.current||P>=it)continue;m.position.set(I.x,Ut,I.z),m.scale.set(I.width*Mn,I.width*Va,I.width*Ga),m.updateMatrix(),o.current.setMatrixAt(P,m.matrix),_.setXYZ(P,p.r,p.g,p.b),F.setX(P,I.strength),P+=1;continue}!a.current||w>=ot||(m.position.set(I.x,Ut,I.z),m.scale.set(I.width*kt,1,I.width*kt),m.updateMatrix(),a.current.setMatrixAt(w,m.matrix),A.setXYZ(w,p.r,p.g,p.b),x.setX(w,I.progress),y.setX(w,I.strength),C.setX(w,I.kind.shaderCode),w+=1)}a.current&&(a.current.count=w,a.current.visible=w>0,a.current.instanceMatrix.needsUpdate=!0,zt(i,Tn)),o.current&&(o.current.count=P,o.current.visible=P>0,o.current.instanceMatrix.needsUpdate=!0,zt(c,_n));const L=e.focus,k=L.permanentId?e.permanents.get(L.permanentId):void 0,W=k!==void 0&&L.level>0;if(s.current&&(s.current.visible=W),k&&W){const I=Math.abs(Math.sin(k.top.yaw))>.5,Z=k.top.width*.5,U=Z*N.height;d.uniforms.uCenter.value.set(k.top.x,k.top.z),d.uniforms.uHalf.value.set(I?U:Z,I?Z:U),d.uniforms.uStrength.value=L.level*(t?Za:Xa)}const z=Wa({permanents:e.permanents.values(),focus:L,time:S,reducedMotion:r});z===ce.TRANSITION.value?n.current.busyUntil=Math.max(n.current.busyUntil,performance.now()+Ht):z===ce.SETTLED.value&&(n.current.pacedUntil=Math.max(n.current.pacedUntil,performance.now()+Ht))}),E.jsxs(E.Fragment,{children:[E.jsx("mesh",{ref:s,geometry:u,material:d,"position-y":Ba,renderOrder:4,visible:!1}),E.jsx("instancedMesh",{ref:a,args:[i,h,ot],frustumCulled:!1,renderOrder:5,visible:!1}),E.jsx("instancedMesh",{ref:o,args:[c,l,it],frustumCulled:!1,renderOrder:6,visible:!1})]})}function to({cache:e,urls:t}){const n=t.join("|"),[r,a]=f.useState(()=>({cache:e,key:n,texture:e.peek(t)}));return f.useEffect(()=>{if(t.length===0)return;let o=!0;return e.retain(t).then(s=>{o&&a({cache:e,key:n,texture:s})}),()=>{o=!1,e.release(t)}},[e,n]),r.cache===e&&r.key===n?r.texture:e.peek(t)}const Ue=.45,st=.28;function pt(e,t){const n=new oe(e,t);return n.rotateX(-Math.PI/2),n}const no=pt(N.width,N.height),Ln=pt(N.width+Ue*2,N.height+Ue*2),Dn=pt(N.width+st*2,N.height+st*2),ro=3.2/N.widthMillimeters,ao=.024,oo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,io=`
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform vec3 uBaseColor;
  uniform float uShade;
  uniform float uFlash;
  uniform vec3 uFrameColor;
  uniform float uFrameStrength;
  uniform vec3 uRimColor;
  uniform float uRimStrength;
  uniform float uCardHeight;
  uniform float uCornerRadius;
  uniform float uFrameWidth;
  uniform float uTime;
  uniform float uMaterialize;
  uniform vec3 uMaterializeColor;
  varying vec2 vUv;

  float hashCell(vec2 cell) {
    return fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 size = vec2(1.0, uCardHeight);
    vec2 centered = (vUv - 0.5) * size;
    vec2 inner = abs(centered) - (size * 0.5 - uCornerRadius);
    float edge = length(max(inner, 0.0)) + min(max(inner.x, inner.y), 0.0) - uCornerRadius;
    if (edge > 0.0) {
      discard;
    }
    vec3 art = uBaseColor;
    if (uHasMap > 0.5) {
      art *= texture2D(uMap, vUv, -0.6).rgb;
    } else {
      art *= 0.82 + 0.18 * vUv.y;
    }
    vec3 color = art * uShade;
    float smoothing = max(fwidth(edge), 0.002);
    float frame = smoothstep(-uFrameWidth - smoothing, -uFrameWidth + smoothing, edge);
    float hairline = smoothstep(-uFrameWidth - smoothing * 2.5, -uFrameWidth, edge) * (1.0 - frame);
    float pulse = 0.88 + 0.12 * sin(uTime * 2.4);
    float rim = clamp(uRimStrength * pulse, 0.0, 1.0);
    vec3 frameColor = mix(uFrameColor * uShade, uRimColor, rim);
    color *= 1.0 - hairline * 0.35;
    color = mix(color, frameColor, frame * max(uFrameStrength, rim));
    color += vec3(1.0, 0.98, 0.92) * uFlash;
    if (uMaterialize < 1.6) {
      float build = min(uMaterialize, 1.0);
      float front = mix(-0.2, 1.2, build);
      float reveal = vUv.y + hashCell(floor(vUv * vec2(26.0, 36.0))) * 0.14;
      if (reveal > front + 0.1) {
        discard;
      }
      float pending = smoothstep(front - 0.16, front + 0.1, reveal);
      float scan = 0.55 + 0.45 * sin(vUv.y * 240.0);
      float line = 1.0 - smoothstep(0.0, 0.05, abs(reveal - front));
      color = mix(color, uMaterializeColor * scan, pending * 0.8);
      color += uMaterializeColor * line * 0.9;
      float sweep = clamp((uMaterialize - 1.0) / 0.6, 0.0, 1.0);
      float diagonal = (vUv.x + vUv.y * 0.6) / 1.6 - mix(-0.25, 1.25, sweep);
      color += vec3(1.0, 0.98, 0.92) * exp(-diagonal * diagonal * 140.0) * 0.4 * step(0.001, sweep);
    }
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;function so(){return new V({vertexShader:oo,fragmentShader:io,toneMapped:!1,uniforms:{uMap:{value:null},uHasMap:{value:0},uBaseColor:{value:new T("#1d3550")},uShade:{value:1},uFlash:{value:0},uFrameColor:{value:new T("#0b111c")},uFrameStrength:{value:0},uRimColor:{value:new T("#ffffff")},uRimStrength:{value:0},uCardHeight:{value:N.height},uCornerRadius:{value:ro},uFrameWidth:{value:ao},uTime:{value:0},uMaterialize:{value:1.6},uMaterializeColor:{value:new T("#8fe9ff")}}})}const lo="#1d3550";function Ee({urls:e,cache:t,tint:n,registerMesh:r}){const a=f.useMemo(so,[]),o=to({cache:t,urls:e});return f.useEffect(()=>()=>a.dispose(),[a]),f.useEffect(()=>{a.uniforms.uMap.value=o??null,a.uniforms.uHasMap.value=o?1:0,a.uniforms.uBaseColor.value.set(o?n??"#ffffff":lo)},[a,o,n]),E.jsx("mesh",{ref:r,geometry:no,material:a,visible:!1})}const bn=.5,Ke=.24,uo=.28,co=.55,fo=.15;function Wt(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function mo({departure:e,cache:t,onDone:n}){const r=f.useRef(null),a=f.useRef(!1),o=f.useRef(void 0);return j(s=>{o.current??=s.clock.elapsedTime;const i=(s.clock.elapsedTime-o.current)/bn;if(i>=1){r.current&&(r.current.visible=!1),a.current||(a.current=!0,n(e.key));return}if(!r.current)return;const c=Wt(i/Ke),u=Wt((i-Ke)/(1-Ke));r.current.visible=!0,r.current.position.set(e.x,ae+uo*c*(1-u*.5),e.z),r.current.rotation.set(-.25*u,e.yaw+.35*u,0,"YXZ"),r.current.scale.setScalar(e.width*(1+.06*c)*(1-(1-fo)*u));const h=r.current.material;h.uniforms.uFlash.value=co*c,h.uniforms.uShade.value=1}),E.jsx(Ee,{urls:e.urls,cache:t,registerMesh:s=>{r.current=s}})}function ho({deleteBursts:e,backUrl:t,cache:n,projectionCamera:r,activity:a,reducedMotion:o}){const s=G(d=>d.size),i=f.useMemo(Pe,[]),c=f.useRef(new Set),[u,h]=f.useState([]);f.useEffect(()=>{const d=[];i.begin(r,new DOMRect(0,0,s.width,s.height));for(const m of e){if(c.current.has(m.key)||m.stackStrip||!m.cardId)continue;c.current.add(m.key);const p=sr(m),v=new b;if(o||!i.project(p.x,p.y,v))continue;const S=new b,g=m.face?.width??0,R=g>0&&i.project(p.x+g,p.y,S)?v.distanceTo(S):$.cardWidth;d.push({key:m.key,urls:lr({cardId:m.cardId,artId:m.artId,faceUp:!0,backUrl:t}),x:v.x,z:v.z,width:R,yaw:-(m.face?.angle??0)*Math.PI/180})}d.length>0&&(a.current.busyUntil=Math.max(a.current.busyUntil,performance.now()+(bn+.3)*1e3),h(m=>[...m,...d]))},[e,t,i,r,s,a,o]);const l=d=>{h(m=>m.filter(p=>p.key!==d))};return E.jsx(E.Fragment,{children:u.map(d=>E.jsx(mo,{departure:d,cache:n,onDone:l},d.key))})}const vo={at:0,along:0,lift:0,tilt:0,roll:0,spin:0,scale:1,flash:0};function D(e){return{...vo,...e}}const q={LUNGE:{name:"LUNGE",value:"lunge",durationSeconds:.8,delaySeconds:0,keyframes:[D({at:0}),D({at:.3,along:-.05,lift:.28,tilt:-.2,scale:1.03}),D({at:.55,along:.62,lift:.42,tilt:.16,scale:1.06}),D({at:.82,along:.08,lift:.12,tilt:-.04,scale:1.01}),D({at:1})]},FINALE_LUNGE:{name:"FINALE_LUNGE",value:"finaleLunge",durationSeconds:1.25,delaySeconds:0,keyframes:[D({at:0}),D({at:.16,along:-.12,lift:.5,tilt:-.34,scale:1.08}),D({at:.36,along:.08,lift:.62,tilt:-.22,scale:1.1}),D({at:.416,along:.74,lift:.38,tilt:.24,scale:1.14,flash:.45}),D({at:.56,along:.68,lift:.32,tilt:.12,scale:1.1,flash:.15}),D({at:.84,along:.1,lift:.1,tilt:-.02,scale:1.02}),D({at:1})]},KNOCKBACK:{name:"KNOCKBACK",value:"knockback",durationSeconds:.6,delaySeconds:.3,keyframes:[D({at:0}),D({at:.22,along:.22,lift:.1,tilt:.32,roll:.08,flash:.4}),D({at:.6,along:-.02,lift:.04,tilt:-.06}),D({at:1})]},EVOLVE:{name:"EVOLVE",value:"evolve",durationSeconds:1.1,delaySeconds:0,keyframes:[D({at:0}),D({at:.3,lift:.55,scale:1.06,flash:.15}),D({at:.68,lift:.75,scale:1.1,flash:.5}),D({at:.86,lift:.04,scale:1.02,flash:.15}),D({at:1})]},DROP:{name:"DROP",value:"drop",durationSeconds:.5,delaySeconds:0,keyframes:[D({at:0,lift:.34,tilt:.12,scale:1.04}),D({at:.6,lift:-.015,tilt:-.02}),D({at:.82,lift:.02}),D({at:1})]},DELETE:{name:"DELETE",value:"delete",durationSeconds:.7,delaySeconds:0,keyframes:[D({at:0}),D({at:.3,lift:.18,tilt:-.18,flash:.35}),D({at:1,lift:-.4,tilt:.9,roll:.15,scale:.8})]},HOP:{name:"HOP",value:"hop",durationSeconds:.45,delaySeconds:0,keyframes:[D({at:0}),D({at:.45,lift:.16,tilt:-.08}),D({at:1})]}},po=.25,go=.07,Gt=.55,Eo=1.8,So=ht/1e3,Ao=.7,wo={[H.EVOLVE.value]:q.EVOLVE,[H.DELETE.value]:q.DELETE,[H.SUMMON.value]:q.DROP};function _e(e,t){const n=t?e.permanents.get(t):void 0;return n?new b(n.top.x,0,n.top.z):void 0}function se(e,{permanentId:t,kind:n,startedAt:r,from:a,to:o,maxDistance:s=Number.POSITIVE_INFINITY}){const i=a&&o?new b().subVectors(o,a):new b,c=i.length();c>0&&i.divideScalar(c);const u=Math.min(c,s);e.add({permanentId:t,kind:n,startedAt:r,directionX:i.x,directionZ:i.z,distance:u})}function xo({pulses:e,field:t,motions:n,projectionCamera:r,reducedMotion:a}){const o=G(u=>u.gl.domElement),s=G(u=>u.clock),i=G(u=>u.size),c=f.useRef(new Set);return f.useEffect(()=>{if(a)return;const u=vn({field:t,camera:r,canvas:o,size:i}),h=s.elapsedTime;for(const l of e){if(c.current.has(l.key))continue;if(c.current.add(l.key),l.kind===H.ATTACK.value&&l.permanentId){const m=_e(t,l.permanentId),p=_e(t,l.targetPermanentId)??u(l.target);if(se(n,{permanentId:l.permanentId,kind:q.LUNGE,startedAt:h,from:m,to:p,maxDistance:l.targetPermanentId?void 0:Eo}),l.targetPermanentId&&m&&p){const v=new b().subVectors(p,m).setLength(Gt);se(n,{permanentId:l.targetPermanentId,kind:q.KNOCKBACK,startedAt:h,from:p,to:p.clone().add(v)})}continue}if(l.kind===H.FINALE.value){const m=u(l.target),p=m??new b,v=m!==void 0;l.permanentId&&se(n,{permanentId:l.permanentId,kind:q.FINALE_LUNGE,startedAt:h,from:_e(t,l.permanentId),to:v?p:void 0});const S=et(l.side);for(const g of t.permanents.values()){if(g.side!==S)continue;const R=new b(g.top.x,0,g.top.z),A=v?new b().subVectors(R,p).setY(0):new b;A.lengthSq()<1e-4&&A.set(0,0,S===M.Viewer?1:-1),se(n,{permanentId:g.id,kind:q.KNOCKBACK,startedAt:h+So-q.KNOCKBACK.delaySeconds,from:R,to:R.clone().add(A.setLength(Ao))})}continue}if(l.kind===H.IMPACT.value&&l.permanentId){const m=_e(t,l.permanentId),p=l.side===M.Viewer?1:-1;se(n,{permanentId:l.permanentId,kind:q.KNOCKBACK,startedAt:h-q.KNOCKBACK.delaySeconds,from:m,to:m?.clone().setZ(m.z+p*Gt)});continue}const d=wo[l.kind];if(d&&l.permanentId){se(n,{permanentId:l.permanentId,kind:d,startedAt:h});continue}if(l.kind===H.TURN.value){let m=0;for(const p of t.permanents.values())p.side===l.side&&(se(n,{permanentId:p.id,kind:q.HOP,startedAt:h+po+m*go}),m+=1)}}},[e,t,n,r,o,i,s,a]),null}function Co({isLight:e}){return E.jsxs(jn,{frameBufferType:cn,multisampling:0,children:[E.jsx(Kn,{mipmapBlur:!0,luminanceThreshold:e?1.6:1,luminanceSmoothing:.25,intensity:e?.25:.7,radius:.75}),E.jsx(Yn,{offset:.3,darkness:e?.18:.5})]})}const le={WAITING:{value:"waiting"},COMPILING:{value:"compiling"},COMPILED:{value:"compiled"},DRAWN:{value:"drawn"}};function On(e){return e?new $n(1,1,{type:cn}):null}function Ro({gl:e,scene:t,camera:n,postProcessing:r}){const a=On(r),o=e.getRenderTarget();e.setRenderTarget(a);const s=e.compileAsync(t,n);return e.setRenderTarget(o),s.finally(()=>a?.dispose())}function yo(e){const t=[];return e.traverse(n=>{n.visible&&!n.frustumCulled||(t.push({object:n,visible:n.visible,frustumCulled:n.frustumCulled}),n.visible=!0,n.frustumCulled=!1)}),t}function Mo({gl:e,scene:t,camera:n,postProcessing:r}){const a=yo(t),o=e.getRenderTarget(),s=On(r);try{e.setRenderTarget(s??o),e.render(t,n)}finally{e.setRenderTarget(o),s?.dispose();for(const{object:i,visible:c,frustumCulled:u}of a)i.visible=c,i.frustumCulled=u}}function To({postProcessing:e}){const t=G(o=>o.gl),n=G(o=>o.scene),r=G(o=>o.camera),a=f.useRef(le.WAITING.value);return f.useEffect(()=>{a.current=le.WAITING.value},[t,n,r,e]),j(()=>{if(a.current===le.WAITING.value){a.current=le.COMPILING.value,Ro({gl:t,scene:n,camera:r,postProcessing:e}).then(()=>{a.current=le.COMPILED.value});return}a.current===le.COMPILED.value&&(a.current=le.DRAWN.value,Mo({gl:t,scene:n,camera:r,postProcessing:e}))}),null}function _o(e){return e*e*(3-2*e)}function Io({keyframes:e,progress:t,target:n}){for(let r=1;r<e.length;r+=1){const a=e[r];if(t<=a.at){const o=e[r-1],s=Math.max(1e-4,a.at-o.at),i=_o(Math.min(1,Math.max(0,(t-o.at)/s)));return n.at=t,n.along=o.along+(a.along-o.along)*i,n.lift=o.lift+(a.lift-o.lift)*i,n.tilt=o.tilt+(a.tilt-o.tilt)*i,n.roll=o.roll+(a.roll-o.roll)*i,n.spin=o.spin+(a.spin-o.spin)*i,n.scale=o.scale+(a.scale-o.scale)*i,n.flash=o.flash+(a.flash-o.flash)*i,n}}return e[e.length-1]}function Lo(e){e.offsetX=0,e.offsetZ=0,e.lift=0,e.tilt=0,e.roll=0,e.spin=0,e.scale=1,e.flash=0}function Do(){const e=new Map,t={at:0,along:0,lift:0,tilt:0,roll:0,spin:0,scale:1,flash:0};let n=0;return{add(r){const a=e.get(r.permanentId)??[];a.push(r),e.set(r.permanentId,a),n=Math.max(n,r.startedAt+r.kind.delaySeconds+r.kind.durationSeconds)},sample(r,a,o){Lo(o);const s=e.get(r);if(!s)return!1;let i=!1,c=0;for(const u of s){const h=a-u.startedAt-u.kind.delaySeconds,l=u.kind.durationSeconds;if(h>l||(s[c]=u,c+=1,h<0&&u.kind.value!==q.DROP.value))continue;const d=Io({keyframes:u.kind.keyframes,progress:Math.max(0,h)/l,target:t});o.offsetX+=u.directionX*u.distance*d.along,o.offsetZ+=u.directionZ*u.distance*d.along,o.lift+=d.lift,o.tilt+=d.tilt,o.roll+=d.roll,o.spin+=d.spin,o.scale*=d.scale,o.flash=Math.max(o.flash,d.flash),i=!0}return s.length=c,c===0&&e.delete(r),i},isBusy(r){return r<n}}}const Ye=.6;function bo({base:e,impulse:t,store:n,reducedMotion:r}){const a=G(c=>c.camera),o=f.useMemo(()=>new b,[]),s=f.useMemo(()=>new b,[]),i=f.useMemo(()=>new b,[]);return j(c=>{const u=c.clock.elapsedTime,h=u-t.current.startedAt;if(o.set(0,0,0),!r&&h>=0&&h<Ye){const l=t.current.strength*(1-h/Ye)**2;o.set(Math.sin(u*91)*l,Math.sin(u*73+1.3)*l*.8,0)}else h>=Ye&&(t.current.strength=0);a.position.copy(e.position).add(o),a.lookAt(s.copy(e.target).add(o)),a.updateMatrixWorld(),i.copy(e.target).project(a),n.shiftOverlay(i.x*c.size.width/2,-i.y*c.size.height/2)}),null}const He={SOURCE:{name:"SOURCE",value:"source",color:"#c18cff",strength:1,lift:.2,column:.85},LINKED:{name:"LINKED",value:"linked",color:"#9ab8ff",strength:.6,lift:.1,column:.3}};function Ce(e,t,n){return e?n:t}function Oo({previous:e,cue:t,time:n}){const r=e.cue,a=e.timeline,o=t.channel?.value===He.SOURCE.value&&r.channel?.value!==He.SOURCE.value;return{cue:t,timeline:{channelAt:Ce(t.channel!==void 0&&r.channel===void 0,a.channelAt,n),sourceAt:Ce(o,a.sourceAt,n),tintAt:Ce(t.tint!==void 0&&t.tint.value!==r.tint?.value,a.tintAt,n),shakeAt:Ce(t.shaking&&!r.shaking,a.shakeAt,n),landingAt:Ce(t.landing&&!r.landing,a.landingAt,n)}}}function $e(){return{cue:{channel:void 0,tint:void 0,shaking:!1,landing:!1,offered:!1,summoning:!1},timeline:{channelAt:Number.NEGATIVE_INFINITY,sourceAt:Number.NEGATIVE_INFINITY,tintAt:Number.NEGATIVE_INFINITY,shakeAt:Number.NEGATIVE_INFINITY,landingAt:Number.NEGATIVE_INFINITY}}}const No=9,Fo=5;function Po({focus:e,targetId:t,delta:n,reducedMotion:r}){const a=t?1:0,o=t??e.permanentId;if(r)return{permanentId:o,level:a};const s=a>e.level?No:Fo,i=e.level+(a-e.level)*(1-Math.exp(-s*n));return{permanentId:i<.002&&!t?void 0:o,level:i<.002?0:i}}const ko=".game-spotlight .game-spotlight__ring";function Uo(e){const t=[];for(const n of e?.querySelectorAll(ko)??[]){const r=n.getBoundingClientRect();r.width>0&&r.height>0&&t.push({x:r.left+r.width/2,y:r.top+r.height/2})}return t}function Nn({element:e,centers:t}){if(!e||t.length===0)return!1;const n=e.getBoundingClientRect();return t.some(r=>r.x>=n.left&&r.x<=n.right&&r.y>=n.top&&r.y<=n.bottom)}const Re={BUFF:{name:"BUFF",value:"buff",color:"#ffb347"},DEBUFF:{name:"DEBUFF",value:"debuff",color:"#ff5a6a"},FREEZE:{name:"FREEZE",value:"freeze",color:"#7fe3ff"}},Ho=".game-dp-pulse--debuff, .game-dp-pulse--debuffFatal",zo=".game-dp-pulse",Wo=".game-card-landing",Go=".game-summoning-ring";function Vo(e){if(e.classList.contains("game-permanent--effect-source"))return He.SOURCE;if(e.classList.contains("game-permanent--effect-linked"))return He.LINKED}function Bo(e){if(e.classList.contains("game-permanent-freeze"))return Re.FREEZE;if(e.classList.contains("game-permanent-debuff"))return Re.DEBUFF;if(e.classList.contains("game-permanent-buff"))return Re.BUFF;if(e.querySelector(Ho))return Re.DEBUFF;if(e.querySelector(zo))return Re.BUFF}function jo({element:e,offered:t}){return{channel:Vo(e),tint:Bo(e),shaking:e.classList.contains("game-permanent-shake"),landing:!!e.querySelector(Wo),offered:t,summoning:!!e.querySelector(Go)}}const Ko=["class","style","data-attackable","data-card-back","data-drag-intent","data-permanent-id","data-selected","data-source-permanent-id","data-state","height","width","x","y"];function Yo({root:e,isOwnStyleWrite:t,isLayoutTarget:n}){let r=!0,a=!0;const o=new MutationObserver(s=>{for(const i of s){if(r&&a)return;i.type==="attributes"&&i.attributeName==="style"&&t(i.target,i.oldValue)||(r=!0,a||=n(i.target))}});return o.observe(e,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0,attributeFilter:Ko}),{consumeChanges(){const s=r;return r=!1,s},consumeLayoutChanges(){const s=a;return a=!1,s},disconnect(){o.disconnect()}}}const Q={SELECTED:{name:"SELECTED",value:"selected",color:"#ffd34d",strength:1},THREATENED:{name:"THREATENED",value:"threatened",color:"#ff6a3d",strength:.95},ATTACKABLE:{name:"ATTACKABLE",value:"attackable",color:"#ff4d5e",strength:.9},CANDIDATE:{name:"CANDIDATE",value:"candidate",color:"#4fd6ff",strength:.85},OFFERED:{name:"OFFERED",value:"offered",color:"#80efff",strength:.85},EFFECT_SOURCE:{name:"EFFECT_SOURCE",value:"effectSource",color:"#c18cff",strength:.95},EFFECT_LINKED:{name:"EFFECT_LINKED",value:"effectLinked",color:"#8ab6ff",strength:.6}},$o=".game-card-enter > [data-state], .game-card-enter > [data-card-back]";function Xo({element:e,side:t,offered:n}){const r=e.querySelector($o);if(r?.dataset.selected!==void 0)return Q.SELECTED;if(e.classList.contains("game-permanent--threatened"))return Q.THREATENED;if(r?.dataset.attackable!==void 0||e.classList.contains("game-permanent--candidate"))return t===M.Opponent?Q.ATTACKABLE:Q.CANDIDATE;if(n)return Q.OFFERED;if(e.classList.contains("game-permanent--effect-source"))return Q.EFFECT_SOURCE;if(e.classList.contains("game-permanent--effect-linked"))return Q.EFFECT_LINKED}function Zo({element:e,side:t,offered:n}){if(e){if(e.classList.contains("game-security-shield--selected"))return Q.SELECTED;if(e.classList.contains("game-security-shield--armed"))return Q.THREATENED;if(e.classList.contains("game-security-shield--glow"))return t===M.Opponent?Q.ATTACKABLE:Q.CANDIDATE;if(n)return Q.OFFERED}}function qo({mutated:e,structural:t,deferredLastFrame:n,measured:r}){return e&&r&&!t&&!n}const Qo=".game-field [data-arena-3d-row] .game-permanent[data-permanent-id]",Jo=".arena-3d-slot",ei="arena-3d-slot",Fn="arena-3d-field",ti='.game-field [data-arena-3d-row][data-drag-intent="play"]',Vt=".game-utility-slot, .game-pile, .game-breeding-slot, .game-security-shield, .game-security-shield-wrap",ni=".game-effect-focus[data-source-permanent-id]",Ie=5e-4,ri=.002,ai=250,oi=50;function lt(e,t){return Math.abs(e.x-t.x)<Ie&&Math.abs(e.z-t.z)<Ie&&Math.abs(e.width-t.width)<Ie&&Math.abs(e.yaw-t.yaw)<Ie}function ii(e,t){return e.channel===t.channel&&e.tint===t.tint&&e.shaking===t.shaking&&e.landing===t.landing&&e.offered===t.offered&&e.summoning===t.summoning}function si(e,t){return!e||!lt(e.top,t.top)||!lt(t.top,t.target)||e.hidden!==t.hidden||Math.abs(e.opacity-t.opacity)>ri||e.rim!==t.rim||e.slot!==t.slot||e.sources.length!==t.sources.length||e.links.length!==t.links.length||!ii(e.cues.cue,t.cues.cue)}function li(e,t){return!e||e.rim!==t.rim||!lt(e.pose,t.pose)}function ui(e,t){return e.size===t.size&&[...e].every(n=>t.has(n))}function Le(e,t,n){return e+(t-e)*n}function ci(e){return{x:e.x,z:e.z,width:e.width,yaw:e.suspended?-Math.PI/2:0}}function fi(e,t){return Array.from({length:Math.min(t,fn)},(n,r)=>({x:e.x-e.width*(.05+r*$.sourceStep),z:e.z+e.width*(.05+r*$.sourceStep),width:e.width,yaw:0}))}function di(e,t){const n=(Math.abs(Math.sin(e.yaw))*N.height+Math.abs(Math.cos(e.yaw)))*e.width*.5;return Array.from({length:t},(r,a)=>({x:e.x+n+e.width*(.18+a*$.linkStep),z:e.z+e.width*.2,width:e.width*.86,yaw:Math.PI/2}))}function mi(e,t,n){return n===re.SECURITY.value?e.querySelector(`.arena-3d-field .game-security-shield--${t}`):n===re.RAISING.value?e.querySelector(`.arena-3d-field .game-utility-slot--${t}-${n} .game-breeding-slot`):e.querySelector(`.arena-3d-field .game-utility-slot--${t}-${n} .game-pile`)}function hi({element:e,zone:t,projector:n,scratch:r}){if(!e)return;const a=e.getBoundingClientRect();if(a.width===0||a.height===0)return;const o=t===re.SECURITY.value?a.width/N.height:Math.min(a.width,a.height/N.height),s=a.left+a.width/2,i=a.top+a.height/2;if(!(!n.project(s,i,r.center)||!n.project(s+o,i,r.edge)))return{x:r.center.x,z:r.center.z,width:r.center.distanceTo(r.edge),yaw:0}}function vi({canvas:e,shift:t}){const n=e.getBoundingClientRect();return new DOMRect(n.x+t.x,n.y+t.y,n.width,n.height)}function pi(e,t){t.clear();for(const n of e?.querySelectorAll(ti)??[]){const r=n.getAttribute("data-arena-3d-row");(r===M.Viewer||r===M.Opponent)&&t.add(r)}}function gi(e){const t=new Map;for(const n of e?.querySelectorAll(Qo)??[]){const r=n.dataset.permanentId;r&&!t.has(r)&&t.set(r,n)}return t}function Bt(e){return(e??"").split(";").map(t=>t.trim()).filter(t=>t!==""&&!t.startsWith("translate:")).join(";")}function Ei(e){return e instanceof Element?e.classList.contains(Fn)||e.closest(Vt)!==null||e.querySelector(Vt)!==null:!1}function Si(e,t){return e instanceof HTMLElement?e.classList.contains(ei)?!0:e.classList.contains(Fn)&&Bt(t)===Bt(e.getAttribute("style")):!1}function Ai({element:e,side:t,centers:n}){const r=Nn({element:e,centers:n});return{element:e,slot:e.closest(Jo)??void 0,cue:jo({element:e,offered:r}),rim:Xo({element:e,side:t,offered:r}),hidden:e.style.visibility==="hidden",opacity:Number.parseFloat(e.style.opacity||"1")}}function wi(){return{snapshot:void 0,root:null,proxies:new Map,zones:new Map,zoneRims:new Map,focusId:void 0}}function xi({readings:e,root:t,snapshot:n,playDropSides:r}){const a=Uo(t),o=gi(t);e.snapshot=n,e.root=t,e.focusId=t?.querySelector(ni)?.getAttribute("data-source-permanent-id")??void 0,pi(t,r),e.proxies.clear();for(const s of[M.Viewer,M.Opponent])for(const i of n.rows[s]){const c=o.get(i.permanent.permanentId);c&&e.proxies.set(i.permanent.permanentId,Ai({element:c,side:s,centers:a}))}e.zones.clear(),e.zoneRims.clear();for(const s of n.zones.values()){const i=t?mi(t,s.side,s.zone):null;e.zones.set(s.key,i),s.zone===re.SECURITY.value&&e.zoneRims.set(s.key,Zo({element:i,side:s.side,offered:Nn({element:i,centers:a})}))}}function Ci({field:e,snapshot:t,readings:n,projector:r,scratch:a}){const o=new Map(e.zones);let s=!1;e.zones.clear();for(const i of t.zones.values()){const c=hi({element:n.zones.get(i.key)??null,zone:i.zone,projector:r,scratch:a}),u={key:i.key,side:i.side,zone:i.zone,pose:c??{x:i.x,z:i.z,width:i.width,yaw:0},rim:n.zoneRims.get(i.key)};s||=li(o.get(i.key),u),e.zones.set(i.key,u)}return s||o.size!==e.zones.size}function Ri({board:e,store:t,field:n,breedingPermanents:r,projectionCamera:a,activity:o,reducedMotion:s}){const i=G(g=>g.gl),c=f.useMemo(Pe,[]),u=f.useMemo(()=>({center:new b,edge:new b}),[]),h=f.useMemo(wi,[]),l=f.useRef(void 0),d=f.useRef(!1),m=f.useRef(!1),p=f.useRef(!1),v=f.useRef(!1),S=f.useRef({width:0,height:0});return f.useEffect(()=>{const g=e.current;if(!g)return;const R=Yo({root:g,isOwnStyleWrite:Si,isLayoutTarget:Ei}),A=()=>{v.current=!0};return l.current=R,window.addEventListener("scroll",A,{capture:!0,passive:!0}),window.addEventListener("resize",A),()=>{R.disconnect(),window.removeEventListener("scroll",A,{capture:!0}),window.removeEventListener("resize",A),l.current=void 0}},[e]),j((g,R)=>{const A=Math.min(R,.06666666666666667),x=s?1:1-Math.exp(-10*A),y=s?1:1-Math.exp(-9*A),C=t.get(),_=e.current,F=new Set(n.playDropSides),w=(l.current?.consumeChanges()??!0)||v.current;p.current||=(l.current?.consumeLayoutChanges()??!0)||v.current,v.current=!1,(g.size.width!==S.current.width||g.size.height!==S.current.height)&&(S.current={width:g.size.width,height:g.size.height},p.current=!0,m.current=!0);const P=h.snapshot!==C||h.root!==_,L=qo({mutated:w,structural:P,deferredLastFrame:d.current,measured:n.zones.size===C.zones.size});d.current=L,m.current||=w;const k=!L&&(m.current||P);k&&(m.current=!1,xi({readings:h,root:_,snapshot:C,playDropSides:n.playDropSides}));const W=g.clock.elapsedTime,z=n.focus;let I=!ui(F,n.playDropSides);n.focus=Po({focus:n.focus,targetId:h.focusId,delta:A,reducedMotion:s}),I||=z.permanentId!==n.focus.permanentId||z.level!==n.focus.level,L&&(o.current.busyUntil=Math.max(o.current.busyUntil,performance.now()+oi)),k&&(p.current||P)&&(p.current=!1,c.begin(a,vi({canvas:i.domElement,shift:t.getOverlayShift()})),I||=Ci({field:n,snapshot:C,readings:h,projector:c,scratch:u}));const Z=new Set;for(const U of[M.Viewer,M.Opponent])for(const Y of C.rows[U]){const K=Y.permanent.permanentId;Z.add(K);const ee=ci(Y),ie=n.permanents.get(K),Ge=ie?{x:Le(ie.top.x,ee.x,x),z:Le(ie.top.z,ee.z,x),width:Le(ie.top.width,ee.width,x),yaw:Le(ie.top.yaw,ee.yaw,y)}:ee,Ae=h.proxies.get(K),Gn=Oo({previous:ie?.cues??$e(),cue:Ae?.cue??$e().cue,time:W}),gt={id:K,side:U,top:Ge,target:ee,slot:Ae?.slot,sources:fi(Ge,Y.sourceCount),links:di(Ge,Y.linkCount),rim:Ae?.rim,hidden:Ae?.hidden??!1,opacity:Ae?.opacity??1,cues:Gn};I||=si(ie,gt),n.permanents.set(K,gt)}for(const[U,Y]of r){const K=n.zones.get(U);K&&(Z.add(Y),n.permanents.set(Y,{id:Y,side:K.side,top:K.pose,target:K.pose,slot:void 0,sources:[],links:[],rim:void 0,hidden:!1,opacity:1,cues:n.permanents.get(Y)?.cues??$e()}))}for(const U of n.permanents.keys())Z.has(U)||(n.permanents.delete(U),I=!0);I&&(o.current.busyUntil=Math.max(o.current.busyUntil,performance.now()+ai))}),null}const yi=`
  varying vec2 vPoint;
  varying vec4 vClip;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPoint = world.xz;
    vClip = projectionMatrix * viewMatrix * world;
    gl_Position = vClip;
  }
`,Mi=`
  ${mt}
  uniform float uTime;
  uniform float uFlow;
  uniform float uEnergy;
  uniform float uLight;
  uniform float uFacing;
  uniform float uWeight;
  uniform float uHarmful;
  uniform vec3 uColor;
  uniform float uArrival;
  uniform float uArrivalProgress;
  uniform float uArrivalHarmful;
  uniform vec3 uArrivalColor;
  uniform vec2 uHalfSize;
  uniform float uCenterDepth;
  uniform vec2 uScreenFade;
  varying vec2 vPoint;
  varying vec4 vClip;
  const float FRAME_CORNER = 0.4;
  const float RIM_WIDTH = 0.05;
  const float HALO_WIDTH = 0.5;
  const float RING_WIDTH = 0.22;
  const float RING_OUTSIDE = 0.9;
  const float HEARTBEAT_SECONDS = 2.4;
  const float COMET_SPEED = 0.7;

  float getRoundedBoxDistance(vec2 local, vec2 halfSize, float corner) {
    vec2 edge = abs(local) - (halfSize - corner);
    return length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - corner;
  }

  float getScreenFade() {
    vec2 screen = abs(vClip.xy / vClip.w);
    vec2 fade = 1.0 - smoothstep(vec2(1.0) - uScreenFade, vec2(1.0), screen);
    return fade.x * fade.y;
  }

  float sharpen(float value) {
    value *= value;
    value *= value;
    value *= value;
    return value * value;
  }

  float getComets(vec2 local, float time) {
    float angle = atan(local.y / uHalfSize.y, local.x / uHalfSize.x);
    float lead = sharpen(0.5 + 0.5 * cos(angle - time * COMET_SPEED));
    float trail = sharpen(0.5 + 0.5 * cos(angle + 3.14159 - time * COMET_SPEED));
    return lead + trail;
  }

  float getHeartbeat(float time) {
    float phase = fract(time / HEARTBEAT_SECONDS);
    float first = (phase - 0.08) / 0.045;
    float second = (phase - 0.25) / 0.06;
    return exp(-first * first) + exp(-second * second) * 0.6;
  }

  float getRipple(float inside, float time) {
    float speed = mix(1.2, -0.9, uHarmful);
    float wave = 0.5 + 0.5 * sin(inside * 2.6 + time * speed);
    wave *= wave;
    wave *= wave;
    return wave * exp(-inside * 0.8) * smoothstep(0.0, 0.25, inside);
  }

  float getSmoke(vec2 local, float time) {
    if (uEnergy > 0.0) {
      return fbm(local * 0.75 + vec2(time * 0.06, -time * 0.1));
    }
    return 0.5 + 0.25 * sin(local.x * 1.3 + time * 0.3) * sin(local.y * 1.7 - time * 0.25);
  }

  float getArrivalRing(float frameDistance) {
    if (uArrival <= 0.0) {
      return 0.0;
    }
    float centerDistance = -min(uHalfSize.x, uHalfSize.y);
    float start = mix(centerDistance, RING_OUTSIDE, uArrivalHarmful);
    float end = mix(RING_OUTSIDE * 0.6, centerDistance * 0.55, uArrivalHarmful);
    float behind = (frameDistance - mix(start, end, uArrivalProgress)) / RING_WIDTH;
    return exp(-behind * behind) * uArrival;
  }

  void main() {
    float depth = vPoint.y * uFacing;
    vec2 local = vec2(vPoint.x, depth - uCenterDepth);
    float frameDistance = getRoundedBoxDistance(local, uHalfSize, FRAME_CORNER);
    float envelope = getScreenFade() * smoothstep(0.0, 0.35, depth);
    float time = uTime * uFlow;
    float inside = max(-frameDistance, 0.0);
    float interior = 1.0 - smoothstep(-0.2, 0.12, frameDistance);
    float rim = exp(-(frameDistance * frameDistance) / (RIM_WIDTH * RIM_WIDTH));
    float halo = exp(-(frameDistance * frameDistance) / (HALO_WIDTH * HALO_WIDTH));
    float smoke = mix(1.0, mix(0.5, 1.4, getSmoke(local, time)), uHarmful);
    float ripple = getRipple(inside, time) * uFlow;
    float comets = getComets(local, time) * uFlow * (1.0 - uHarmful);
    float heartbeat = getHeartbeat(time) * uFlow * uHarmful;
    float pulse = 0.55 + comets * 0.9 + heartbeat * 0.75;
    float fill = interior * (0.13 + ripple * 0.2) * smoke * uWeight * envelope;
    float line = (rim + halo * 0.28) * pulse * uWeight * envelope;
    float burst = (getArrivalRing(frameDistance) + uArrival * (interior * 0.2 + rim * 0.8)) * envelope;
    float total = fill + line + burst;
    if (total <= 0.002) {
      discard;
    }
    vec3 fillColor = mix(uColor, uColor * mix(0.22, 0.8, uLight), uHarmful);
    vec3 lineColor = mix(mix(uColor, vec3(1.0), mix(0.35, 0.1, uHarmful)), uColor, uLight);
    vec3 burstColor = mix(mix(uArrivalColor, vec3(1.0), 0.45), uArrivalColor, uLight);
    vec3 sum = fillColor * fill + lineColor * line + burstColor * burst;
    float fillAlpha = mix(1.4, mix(2.6, 1.6, uLight), uHarmful);
    vec4 additive = vec4(sum, 1.0);
    vec4 layered = vec4(sum / total, clamp(fill * fillAlpha + line * 1.5 + burst, 0.0, 0.9));
    gl_FragColor = mix(additive, layered, max(uLight, uHarmful));
    #include <colorspace_fragment>
  }
`;function Ti(e){return new V({vertexShader:yi,fragmentShader:Mi,transparent:!0,depthWrite:!1,toneMapped:!1,blending:B,uniforms:{uTime:{value:0},uFlow:{value:1},uEnergy:{value:1},uLight:{value:0},uFacing:{value:e},uWeight:{value:0},uHarmful:{value:0},uColor:{value:new T},uArrival:{value:0},uArrivalProgress:{value:0},uArrivalHarmful:{value:0},uArrivalColor:{value:new T},uHalfSize:{value:new te(1,1)},uCenterDepth:{value:0},uScreenFade:{value:new te(.12,.1)}}})}function _i(e){const t=new Map;for(const n of e)t.set(n.key,(t.get(n.key)??0)+1);return t}function Ii({previous:e,next:t}){const n=_i(e);let r=!1;for(const a of t){const o=n.get(a.key)??0;if(o>0){n.set(a.key,o-1);continue}if(a.harmful)return X.HARMFUL.value;r=!0}return r?X.HELPFUL.value:X.NONE.value}const ze={arrivalRiseSeconds:.08,arrivalTravelSeconds:.9,arrivalSeconds:1.3,fadeInRate:5,fadeOutRate:2.4};function Li(e){return 1-(1-Math.min(1,Math.max(0,e/ze.arrivalTravelSeconds)))**3}function Di(e){const{arrivalRiseSeconds:t,arrivalSeconds:n}=ze;if(e<0||e>=n)return 0;const r=Math.min(1,e/t),a=1-Math.max(0,e-t)/(n-t);return r*a*a}function bi({current:e,active:t,delta:n}){const r=t?1:0,a=t?ze.fadeInRate:ze.fadeOutRate;return e+(r-e)*(1-Math.exp(-a*n))}const Oi=Object.values(X);function We(e){return Oi.find(t=>t.value===e)??X.NONE}const Ni=.008,De=.18,jt=1.6,Fi=.001,he=[M.Viewer,M.Opponent];function Kt({material:e,colorUniform:t,tone:n,isLight:r}){const a=We(n);e.uniforms[t].value.set(r?a.lightColor:a.color),e.uniforms[t==="uColor"?"uHarmful":"uArrivalHarmful"].value=a.isHarmful?1:0}function Yt(e){return{material:Ti(e),mesh:{current:null},marks:void 0,tone:X.NONE.value,arrival:X.NONE.value,arrivalPending:!1,arrivalStartedAt:-100}}function Pi({colors:e,layout:t,lanes:n,fieldEffects:r,quality:a,reducedMotion:o}){const s=f.useMemo(()=>({[M.Viewer]:Yt(1),[M.Opponent]:Yt(-1)}),[]),i=mn(n),c=(i.halfWidth+De+jt)*2,u=(i.halfDepth+De+jt)*2;return f.useEffect(()=>()=>{for(const h of he)s[h].material.dispose()},[s]),f.useEffect(()=>{for(const h of he){const l=s[h],d=r[h];if(l.marks&&!o){const m=Ii({previous:l.marks,next:d.marks});m!==X.NONE.value&&(l.arrival=m,l.arrivalPending=!0)}l.marks=d.marks,d.tone!==X.NONE.value&&(l.tone=d.tone)}},[s,r,o]),f.useEffect(()=>{for(const h of he){const{material:l,tone:d,arrival:m}=s[h];Kt({material:l,colorUniform:"uColor",tone:d,isLight:e.isLight}),Kt({material:l,colorUniform:"uArrivalColor",tone:m,isLight:e.isLight}),l.uniforms.uLight.value=e.isLight?1:0,l.blending=e.isLight||We(d).isHarmful?ne:B,l.needsUpdate=!0}},[s,r,e.isLight]),f.useEffect(()=>{for(const h of he){const l=s[h].material.uniforms;l.uHalfSize.value.set(i.halfWidth+De,i.halfDepth+De),l.uCenterDepth.value=i.centerDepth,l.uScreenFade.value.x=t.aura.screenFadeX,l.uEnergy.value=a.floorEnergy?1:0,l.uFlow.value=o?0:1}},[s,i.halfWidth,i.halfDepth,i.centerDepth,t.aura.screenFadeX,a.floorEnergy,o]),j((h,l)=>{const d=o?1:Math.min(l,.06666666666666667),m=h.clock.elapsedTime;for(const p of he){const v=s[p],S=v.material.uniforms;v.arrivalPending&&(v.arrivalPending=!1,v.arrivalStartedAt=m);const g=m-v.arrivalStartedAt;S.uTime.value=m,S.uArrival.value=o?0:Di(g),S.uArrivalProgress.value=Li(g),S.uWeight.value=bi({current:S.uWeight.value,active:r[p].tone!==X.NONE.value,delta:d});const R=v.mesh.current;R&&(R.visible=S.uWeight.value>Fi||S.uArrival.value>0)}}),E.jsx(E.Fragment,{children:he.map(h=>E.jsx("mesh",{ref:l=>{s[h].mesh.current=l},"rotation-x":-Math.PI/2,position:[0,Ni,h===M.Viewer?i.centerDepth:-i.centerDepth],scale:[c,u,1],material:s[h].material,renderOrder:-4,frustumCulled:!1,visible:!1,children:E.jsx("planeGeometry",{})},h))})}function ki(){return{permanents:new Map,zones:new Map,playDropSides:new Set,focus:{permanentId:void 0,level:0}}}function Ui(e){const t=e.setPixelRatio.bind(e);e.setPixelRatio=n=>{n!==e.getPixelRatio()&&t(n)}}const $t=.1,Xe=new b,Ze=new b,Xt=new WeakMap;function Hi({slot:e,camera:t,size:n,anchor:r,rendered:a}){if(!e)return;Xe.copy(r).project(t),Ze.copy(a).project(t);const o=(Ze.x-Xe.x)*n.width/2,s=(Xe.y-Ze.y)*n.height/2,i=Math.abs(o)<$t&&Math.abs(s)<$t?"":`${o.toFixed(1)}px ${s.toFixed(1)}px`;Xt.get(e)!==i&&(Xt.set(e,i),e.style.translate=i)}function zi(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Pn(e,t){return e<0||e>t?0:Math.sin(e/t*Math.PI)}function Wi(e,t){return t?O.steadyTintStrength:O.tintStrength*Pn(e,O.tintSeconds)}const Zt=1.6,Gi=.6;function Vi(e,t){if(t||e<0)return Zt;if(e<O.materializeSeconds)return e/O.materializeSeconds;const n=e-O.materializeSeconds;return n<O.sweepSeconds?1+n/O.sweepSeconds*Gi:Zt}function Bi({sample:e,permanentId:t,state:n,focus:r,time:a,reducedMotion:o}){const{cue:s,timeline:i}=n;if(s.channel&&!o&&(e.lift+=s.channel.lift*zi((a-i.channelAt)/O.liftRiseSeconds)),!o){const u=O.flashStrength*Pn(a-i.sourceAt,O.flashSeconds);e.flash=Math.max(e.flash,u);const h=a-i.shakeAt;if(h>=0&&h<O.shakeSeconds){const l=1-h/O.shakeSeconds;e.offsetX+=Math.sin(h*95)*O.shakeAmplitude*l,e.offsetZ+=Math.cos(h*73)*O.shakeAmplitude*.6*l}}return{shade:r.level>0&&r.permanentId!==void 0&&r.permanentId!==t?1-O.focusDim*r.level:1,tintColor:s.tint?.color,tintStrength:s.tint?Wi(a-i.tintAt,o):0,materialize:Vi(a-i.landingAt,o)}}function kn({material:e,rim:t,auraColor:n,aura:r,time:a,flowing:o}){const s=e.uniforms;if(s.uTime.value=a,s.uFlow.value=o?1:0,t){s.uColor.value.set(t.color),s.uStrength.value=t.strength,s.uOutline.value=1;return}s.uColor.value.copy(n),s.uStrength.value=r,s.uOutline.value=0}const ji=3.2/N.widthMillimeters,Ki=`
  varying vec2 vUv;
  varying float vSeed;
  void main() {
    vUv = uv;
    vSeed = fract(dot(modelMatrix[3].xz, vec2(0.37, 0.61)));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Yi=`
  ${mt}
  uniform vec3 uColor;
  uniform float uStrength;
  uniform float uOutline;
  uniform float uTime;
  uniform float uLight;
  uniform vec2 uCard;
  uniform float uMargin;
  uniform float uCornerRadius;
  uniform float uFlow;
  varying vec2 vUv;
  varying float vSeed;

  vec2 rotate(vec2 point, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(c * point.x - s * point.y, s * point.x + c * point.y);
  }

  vec2 getAuraFlow(vec2 centered, float distanceOut) {
    float time = uTime * uFlow;
    vec2 direction = normalize(centered + vec2(1e-4));
    vec2 swirl = rotate(direction, time * 0.18 + vSeed * 6.2831);
    vec2 drift = direction * (distanceOut * 5.5 - time * 0.85);
    float wisps = fbm(swirl * 2.6 + drift + vSeed * 13.0);
    float flame = smoothstep(0.32, 0.78, wisps);
    float grain = valueNoise(centered * 26.0 + vec2(time * 0.7, -time * 0.5) + vSeed * 31.0);
    return vec2(flame, grain);
  }

  void main() {
    vec2 size = uCard + vec2(uMargin * 2.0);
    vec2 centered = (vUv - 0.5) * size;
    vec2 inner = abs(centered) - (uCard * 0.5 - uCornerRadius);
    float distanceOut = length(max(inner, 0.0)) + min(max(inner.x, inner.y), 0.0) - uCornerRadius;
    if (distanceOut < 0.0) {
      discard;
    }
    float smoothing = max(fwidth(distanceOut), 0.002);
    float outline = (1.0 - smoothstep(0.022, 0.022 + smoothing * 1.5, distanceOut)) * uOutline;
    vec2 flow = uOutline < 1.0 ? getAuraFlow(centered, distanceOut) : vec2(0.5);
    float ambientReach = mix(8.5, 4.2, flow.x);
    float ambientBody = 0.45 + flow.x * 1.05 + (flow.y - 0.5) * 0.35;
    float ambientHalo = exp(-distanceOut * ambientReach) * ambientBody;
    float outlineHalo = exp(-distanceOut * 11.0);
    float halo = mix(ambientHalo, outlineHalo, uOutline) * 0.55;
    float pulse = mix(1.0, 0.85 + 0.15 * sin(uTime * 2.4), uOutline);
    float haloBoost = mix(1.0, 2.2, uLight * (1.0 - uOutline));
    float alpha = (outline + halo * pulse * haloBoost) * uStrength;
    vec3 color = mix(uColor * 1.25, uColor * 0.85, uLight);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;function Un(){return new V({vertexShader:Ki,fragmentShader:Yi,transparent:!0,depthWrite:!1,toneMapped:!1,blending:B,uniforms:{uColor:{value:new T("#ffffff")},uStrength:{value:0},uOutline:{value:1},uTime:{value:0},uLight:{value:0},uCard:{value:new te(N.width,N.height)},uMargin:{value:Ue},uCornerRadius:{value:ji},uFlow:{value:1}}})}const $i=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Xi=`
  uniform float uStrength;
  uniform float uSpread;
  varying vec2 vUv;

  void main() {
    vec2 card = vec2(${N.width.toFixed(3)}, ${N.height.toFixed(3)});
    vec2 size = card + vec2(${(st*2).toFixed(3)});
    vec2 centered = (vUv - 0.5) * size;
    vec2 inner = abs(centered) - card * 0.5 * (0.97 + uSpread * 0.2);
    float distanceOut = length(max(inner, 0.0)) + min(max(inner.x, inner.y), 0.0);
    float alpha = (1.0 - smoothstep(-0.04, 0.09 + uSpread * 0.2, distanceOut)) * uStrength;
    gl_FragColor = vec4(0.0, 0.0, 0.02, alpha);
  }
`;function Hn(){return new V({vertexShader:$i,fragmentShader:Xi,transparent:!0,depthWrite:!1,uniforms:{uStrength:{value:.55},uSpread:{value:0}}})}const Zi=.1,qi=.18,Qi=.15,Ji=.6;function zn({side:e,activeSide:t,time:n,reducedMotion:r}){const o=(e===M.Viewer?t>0:t<0)?qi:Zi;return r?o:o*(1-Qi*(.5+.5*Math.sin(n*Ji)))}function pe({mesh:e,pose:t,motion:n,height:r,extraYaw:a=0}){e.visible=!0,e.position.set(t.x+n.offsetX,r+n.lift,t.z+n.offsetZ),e.rotation.set(-n.tilt,t.yaw+n.spin+a,n.roll,"YXZ"),e.scale.setScalar(t.width*n.scale)}const be=.006,es=.66,ts=.92,ns=.7;function rs(){return{offsetX:0,offsetZ:0,lift:0,tilt:0,roll:0,spin:0,scale:1,flash:0}}function qe(e){for(const t of e)t&&(t.visible=!1)}function as({id:e,card:t,field:n,cache:r,motions:a,colors:o,activeSide:s,projectionCamera:i,reducedMotion:c}){const u=f.useRef(null),h=f.useRef([]),l=f.useRef([]),d=f.useRef(null),m=f.useRef(null),p=f.useRef(0),v=f.useMemo(rs,[]),S=f.useMemo(()=>new b,[]),g=f.useMemo(Hn,[]),R=f.useMemo(Un,[]),A=f.useMemo(()=>({[M.Viewer]:new T(o.player),[M.Opponent]:new T(o.opponent)}),[o.player,o.opponent]);return f.useEffect(()=>()=>{g.dispose(),R.dispose()},[g,R]),f.useEffect(()=>{R.blending=o.isLight?ne:B,R.uniforms.uLight.value=o.isLight?1:0,R.needsUpdate=!0},[R,o.isLight]),j((x,y)=>{const C=n.permanents.get(e),_=[u.current,...h.current,...l.current,d.current,m.current];if(!C||C.hidden||!u.current){qe(_);return}const F=x.clock.elapsedTime;a.sample(e,F,v);const w=Bi({sample:v,permanentId:e,state:C.cues,focus:n.focus,time:F,reducedMotion:c}),P=Math.max(t.sourceUrls.length,0)+t.linkUrls.length,L=ae+(P+1)*be,k=A[C.side];h.current.forEach((U,Y)=>{const K=C.sources[Y];if(!U||!K){qe([U]);return}pe({mesh:U,pose:K,motion:v,height:ae+(t.sourceUrls.length-Y)*be});const ee=U.material;ee.uniforms.uShade.value=es*C.opacity*w.shade,ee.uniforms.uFrameColor.value.copy(k),ee.uniforms.uFrameStrength.value=ns}),l.current.forEach((U,Y)=>{const K=C.links[Y];if(!U||!K){qe([U]);return}pe({mesh:U,pose:K,motion:v,height:ae+(Y+1)*be*.5})}),pe({mesh:u.current,pose:C.top,motion:v,height:L}),Hi({slot:C.slot,camera:i,size:x.size,anchor:S.set(C.target.x,ae,C.target.z),rendered:u.current.position});const W=u.current.material,z=.45+.55*Math.min(1,Math.max(0,C.opacity));W.uniforms.uShade.value=z*w.shade,W.uniforms.uFlash.value=v.flash,W.uniforms.uFrameColor.value.copy(k),W.uniforms.uFrameStrength.value=ts,W.uniforms.uTime.value=F,W.uniforms.uMaterialize.value=w.materialize;const I=C.rim?.strength??0;if(w.tintColor&&w.tintStrength>I?(W.uniforms.uRimStrength.value=w.tintStrength,W.uniforms.uRimColor.value.set(w.tintColor)):(W.uniforms.uRimStrength.value=I,C.rim&&W.uniforms.uRimColor.value.set(C.rim.color)),d.current){const U=Math.max(0,v.lift);d.current.visible=!0,d.current.position.set(C.top.x+v.offsetX*.7,.012,C.top.z+v.offsetZ*.7+U*.25),d.current.rotation.set(0,C.top.yaw+v.spin,0),d.current.scale.setScalar(C.top.width*(1+U*.18)),g.uniforms.uStrength.value=.62/(1+U*1.4),g.uniforms.uSpread.value=Math.min(1,U*.5)}const Z=zn({side:C.side,activeSide:s,time:F,reducedMotion:c});p.current+=(Z-p.current)*Math.min(1,y*1.5),m.current&&(pe({mesh:m.current,pose:C.top,motion:v,height:L-be*.5}),kn({material:R,rim:C.rim,auraColor:k,aura:p.current*Math.min(1,Math.max(0,C.opacity))*w.shade,time:F,flowing:!c}))}),E.jsxs("group",{children:[E.jsx("mesh",{ref:d,geometry:Dn,material:g,renderOrder:-1,visible:!1}),t.sourceUrls.map((x,y)=>E.jsx(Ee,{urls:x,cache:r,registerMesh:C=>{h.current[y]=C}},`source-${y}`)),t.linkUrls.map((x,y)=>E.jsx(Ee,{urls:x,cache:r,registerMesh:C=>{l.current[y]=C}},`link-${y}`)),E.jsx(Ee,{urls:t.topUrls,cache:r,registerMesh:x=>{u.current=x}}),E.jsx("mesh",{ref:m,geometry:Ln,material:R,visible:!1})]})}const os=f.memo(as);function qt(e){return-Fe(e)*J.coinSpacing}const ut=11,ye=64,is='800 40px ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';function ss(){const e=document.createElement("canvas");e.width=ye*ut,e.height=ye;const t=e.getContext("2d");if(t){t.fillStyle="#ffffff",t.font=is,t.textAlign="center",t.textBaseline="middle";for(let r=0;r<ut;r+=1){const a=String(r),o=t.measureText(a).width,s=Math.min(1,ye*.86/Math.max(1,o));t.save(),t.translate(ye*(r+.5),ye*.53),t.scale(s,1),t.fillText(a,0,0),t.restore()}}const n=new Xn(e);return n.colorSpace=Zn,n.minFilter=Et,n.magFilter=Et,n.generateMipmaps=!1,n}const ls=`
  attribute float aValue;
  uniform float uSpacing;
  uniform float uHeight;
  uniform float uMarker;
  varying vec2 vLocal;
  varying float vValue;
  varying float vMarker;
  void main() {
    vValue = aValue;
    vMarker = 1.0 - smoothstep(0.0, 1.0, abs(aValue - uMarker));
    vLocal = position.xy * uSpacing;
    vec3 world = vec3(-aValue * uSpacing + vLocal.x, uHeight, -vLocal.y);
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(world, 1.0);
  }
`,us=`
  uniform sampler2D uDigits;
  uniform vec3 uPlayer;
  uniform vec3 uOpponent;
  uniform vec3 uZero;
  uniform vec3 uBase;
  uniform vec3 uZeroInk;
  uniform float uRadius;
  uniform float uMarkerScale;
  uniform float uPrediction;
  uniform float uTime;
  uniform float uCells;
  varying vec2 vLocal;
  varying float vValue;
  varying float vMarker;

  vec3 getSideColor(float value) {
    if (value > 0.5) {
      return uPlayer;
    }
    if (value < -0.5) {
      return uOpponent;
    }
    return uZero;
  }

  void main() {
    float radius = uRadius * mix(1.0, uMarkerScale, vMarker);
    float dist = length(vLocal);
    float edgeWidth = fwidth(dist) * 1.25;
    float disc = 1.0 - smoothstep(radius - edgeWidth, radius + edgeWidth, dist);
    float predicted = 1.0 - step(0.5, abs(vValue - uPrediction));
    float ringGap = abs(dist - uRadius * 1.16);
    float ring = predicted * (1.0 - smoothstep(0.006, 0.024, ringGap)) * (0.6 + 0.4 * sin(uTime * 6.0));
    if (disc + ring < 0.002) {
      discard;
    }
    bool isZero = abs(vValue) < 0.5;
    vec3 side = getSideColor(vValue);
    vec3 idle = isZero ? uZero * 0.82 : mix(uBase, side, 0.4);
    vec3 lit = isZero ? uZero : side * 1.18;
    vec3 fill = mix(idle, lit, vMarker);
    float bevel = smoothstep(radius * 0.6, radius, dist);
    fill *= 1.0 - bevel * 0.32;
    float rim = smoothstep(radius * 0.8, radius * 0.88, dist) * (1.0 - smoothstep(radius * 0.9, radius, dist));
    fill += rim * mix(0.08, 0.55, vMarker);
    vec2 glyphUv = vLocal / (radius * 1.7) + 0.5;
    float inside = step(0.0, glyphUv.x) * step(glyphUv.x, 1.0) * step(0.0, glyphUv.y) * step(glyphUv.y, 1.0);
    float digit = floor(abs(vValue) + 0.5);
    float glyph = texture2D(uDigits, vec2((digit + clamp(glyphUv.x, 0.0, 1.0)) / uCells, glyphUv.y)).a * inside;
    vec3 ink = isZero ? uZeroInk : vec3(1.0);
    fill = mix(fill, ink, glyph * mix(0.82, 1.0, vMarker));
    vec3 ringColor = getSideColor(uPrediction) * 1.6 + 0.25;
    vec3 color = mix(ringColor, fill, disc);
    gl_FragColor = vec4(color, max(disc, ring));
    #include <colorspace_fragment>
  }
`;function cs(e){return new V({vertexShader:ls,fragmentShader:us,transparent:!0,depthWrite:!1,uniforms:{uDigits:{value:e},uPlayer:{value:new T},uOpponent:{value:new T},uZero:{value:new T("#e8ecf4")},uBase:{value:new T("#151c30")},uZeroInk:{value:new T("#161c2e")},uSpacing:{value:J.coinSpacing},uHeight:{value:J.height},uRadius:{value:J.coinRadius},uMarkerScale:{value:J.markerScale},uMarker:{value:0},uPrediction:{value:99},uTime:{value:0},uCells:{value:ut}}})}const fs=1.6,ds=`
  uniform float uHalfSize;
  uniform float uHeight;
  uniform float uCenter;
  varying vec2 vLocal;
  void main() {
    vLocal = position.xy * 2.0 * uHalfSize;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(uCenter + vLocal.x, uHeight, -vLocal.y, 1.0);
  }
`,ms=`
  uniform vec3 uColor;
  uniform float uRadius;
  uniform float uTime;
  uniform float uRipple;
  uniform float uStrength;
  varying vec2 vLocal;
  void main() {
    float dist = length(vLocal);
    float angle = atan(vLocal.y, vLocal.x);
    float ringRadius = uRadius * 1.42;
    float ring = exp(-pow((dist - ringRadius) / 0.022, 2.0));
    float dashes = smoothstep(0.15, 0.55, sin(angle * 6.0 - uTime * 2.4));
    float halo = exp(-pow(max(dist - uRadius * 0.9, 0.0) / 0.22, 2.0)) * step(uRadius * 0.92, dist);
    float rippleRadius = mix(uRadius, 1.5, uRipple);
    float ripple = exp(-pow((dist - rippleRadius) / mix(0.03, 0.09, uRipple), 2.0)) * (1.0 - uRipple) * step(uRipple, 0.999);
    float alpha = (ring * (0.45 + 0.55 * dashes) + halo * 0.55 + ripple * 1.1) * uStrength;
    if (alpha < 0.003) {
      discard;
    }
    gl_FragColor = vec4(uColor * 1.6 + ripple * 0.35, clamp(alpha, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;function hs(e){return new V({vertexShader:ds,fragmentShader:ms,transparent:!0,depthWrite:!1,blending:e?ne:B,uniforms:{uHalfSize:{value:fs},uHeight:{value:J.height*1.5},uCenter:{value:0},uColor:{value:new T},uRadius:{value:J.coinRadius},uTime:{value:0},uRipple:{value:1},uStrength:{value:1}}})}const vs=`
  uniform vec2 uHalfSize;
  uniform float uHeight;
  varying vec2 vLocal;
  void main() {
    vLocal = position.xy * 2.0 * uHalfSize;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(vLocal.x, uHeight, -vLocal.y, 1.0);
  }
`,ps=`
  uniform vec2 uHalfSize;
  uniform vec3 uPlayer;
  uniform vec3 uOpponent;
  uniform vec3 uBase;
  uniform float uOpacity;
  varying vec2 vLocal;
  void main() {
    vec2 inner = vec2(uHalfSize.x - uHalfSize.y, 0.0);
    vec2 offset = max(abs(vLocal) - inner, 0.0);
    float dist = length(offset) - uHalfSize.y;
    float edgeWidth = fwidth(dist) * 1.25;
    float body = 1.0 - smoothstep(-edgeWidth, edgeWidth, dist);
    float border = 1.0 - smoothstep(0.0, 0.03, abs(dist + 0.02));
    if (body + border < 0.002) {
      discard;
    }
    float towardViewer = smoothstep(0.6, -0.6, vLocal.x);
    vec3 side = mix(uOpponent, uPlayer, towardViewer);
    vec3 color = mix(uBase, side, 0.12) + side * border * 0.9;
    gl_FragColor = vec4(color, max(body * uOpacity, border * 0.85));
    #include <colorspace_fragment>
  }
`;function gs(){return new V({vertexShader:vs,fragmentShader:ps,transparent:!0,depthWrite:!1,uniforms:{uHalfSize:{value:new te(J.coinSpacing*10.5+J.railHalfDepth*.2,J.railHalfDepth)},uHeight:{value:J.height*.5},uPlayer:{value:new T},uOpponent:{value:new T},uBase:{value:new T("#0b1122")},uOpacity:{value:.78}}})}const Es=.9,Ss="#f2f5fb",As=1600,ws=99;function xs(){const e=new oe(1,1),t=new qn;t.index=e.index,t.setAttribute("position",e.getAttribute("position"));const n=Float32Array.from({length:At},(r,a)=>fr-a);return t.setAttribute("aValue",new dt(n,1)),t.instanceCount=At,t}function Qt(e,t){return e>0?t.player:e<0?t.opponent:Ss}function Cs(e,t){return t===void 0||Fe(t)===e?ws:Fe(t)}function Rs({memory:e,prediction:t,scale:n,colors:r,ripples:a,activity:o,reducedMotion:s}){const i=Fe(e),c=f.useMemo(ss,[]),u=f.useMemo(()=>new oe(1,1),[]),h=f.useMemo(xs,[]),l=f.useMemo(()=>cs(c),[c]),d=f.useMemo(gs,[]),m=f.useMemo(()=>hs(r.isLight),[r.isLight]),p=f.useMemo(()=>new T,[]),v=f.useMemo(()=>new T,[]),S=f.useRef({value:i,target:i,rippleStartedAt:-100,colored:!1});return f.useEffect(()=>()=>{c.dispose(),u.dispose(),h.dispose(),l.dispose(),d.dispose()},[c,u,h,l,d]),f.useEffect(()=>()=>m.dispose(),[m]),f.useEffect(()=>{for(const g of[l,d])g.uniforms.uPlayer.value.set(r.player),g.uniforms.uOpponent.value.set(r.opponent)},[l,d,r.player,r.opponent]),j((g,R)=>{const A=g.clock.elapsedTime,x=Math.min(R,1/15),y=S.current;y.target!==i&&(y.target=i,s?y.value=i:(y.rippleStartedAt=A,ke({buffer:a,x:qt(i)*n,z:0,startedAt:A,strength:.45,color:Qt(i,r)}),o.current.busyUntil=Math.max(o.current.busyUntil,performance.now()+As)));const C=s?1:1-Math.exp(-7*x);y.value+=(y.target-y.value)*C,Math.abs(y.target-y.value)<.002&&(y.value=y.target),v.set(Qt(i,r)),y.colored&&!s?p.lerp(v,1-Math.exp(-8*x)):(p.copy(v),y.colored=!0);const _=Math.min(1,Math.max(0,(A-y.rippleStartedAt)/Es));l.uniforms.uMarker.value=y.value,l.uniforms.uPrediction.value=Cs(i,t),l.uniforms.uTime.value=A,m.uniforms.uCenter.value=qt(y.value),m.uniforms.uColor.value.copy(p),m.uniforms.uTime.value=s?0:A,m.uniforms.uRipple.value=_,m.uniforms.uStrength.value=r.isLight?.8:1}),E.jsxs("group",{scale:[n,1,n],children:[E.jsx("mesh",{geometry:u,material:d,frustumCulled:!1,renderOrder:1}),E.jsx("mesh",{geometry:h,material:l,frustumCulled:!1,renderOrder:2}),E.jsx("mesh",{geometry:u,material:m,frustumCulled:!1,renderOrder:3})]})}const ys=7,Ms=10,Qe=.022,Ts=.6,Jt={offsetX:0,offsetZ:0,lift:0,tilt:0,roll:0,spin:0,scale:1};function _s(e,t){return e.count<=0?0:t?Math.min(Ms,e.count):Math.min(ys,Math.max(1,Math.ceil(e.count/6)))}function Is(e,t){if(t<=1)return 0;const n=Math.max(0,tt.maxDepth-e)/(t-1);return Math.min(tt.tileStep,n)}function Ls({mesh:e,material:t,pose:n,stackDepth:r,height:a}){const o=Ue*2,s=N.width+r/n.width;t.uniforms.uCard.value.set(s,N.height),e.visible=!0,e.position.set(n.x,a,n.z),e.rotation.set(0,n.yaw,0),e.scale.set(n.width*(s+o)/(N.width+o),1,n.width*(N.height+o)/(N.height+o))}function Ds({meshes:e,rim:t,time:n}){for(const r of e){if(!r)continue;const a=r.material;a.uniforms.uRimStrength.value=t?.strength??0,a.uniforms.uTime.value=n,t&&a.uniforms.uRimColor.value.set(t.color)}}function bs({zoneKey:e,zone:t,field:n,cache:r,colors:a,activeSide:o,reducedMotion:s}){const i=f.useRef([]),c=f.useRef(null),u=f.useRef(null),h=f.useRef(null),l=f.useRef(0),d=f.useMemo(Hn,[]),m=f.useMemo(Un,[]),p=e.endsWith(`:${re.SECURITY.value}`),v=_s(t,p),S=f.useMemo(()=>({[M.Viewer]:new T(a.player),[M.Opponent]:new T(a.opponent)}),[a.player,a.opponent]);return f.useEffect(()=>()=>{d.dispose(),m.dispose()},[d,m]),f.useEffect(()=>{m.blending=a.isLight?ne:B,m.uniforms.uLight.value=a.isLight?1:0,m.needsUpdate=!0},[m,a.isLight]),j((g,R)=>{const A=n.zones.get(e);if(!A||v===0){for(const w of[...i.current,c.current,u.current,h.current])w&&(w.visible=!1);return}const x=p?{...A.pose,yaw:A.pose.yaw+Math.PI/2}:A.pose,y=p?Is(x.width,v):0,C=(v-1)*y/2;if(i.current.forEach((w,P)=>{if(w){if(P>=v-1){w.visible=!1;return}pe({mesh:w,pose:{...x,z:x.z+C-P*y},motion:Jt,height:ae+P*Qe})}}),c.current&&pe({mesh:c.current,pose:{...x,z:x.z+C-(v-1)*y},motion:Jt,height:ae+(v-1)*Qe}),u.current){const w=(v-1)*y;u.current.visible=!0,u.current.position.set(x.x,.01,x.z),u.current.rotation.set(0,x.yaw,0),p?u.current.scale.set(x.width+w,1,x.width):u.current.scale.set(x.width,1,x.width),d.uniforms.uStrength.value=.5+Math.min(.3,v*.04)}const _=g.clock.elapsedTime;Ds({meshes:[...i.current,c.current],rim:A.rim,time:_});const F=zn({side:A.side,activeSide:o,time:_,reducedMotion:s})*Ts;l.current+=(F-l.current)*Math.min(1,R*1.5),h.current&&(Ls({mesh:h.current,material:m,pose:x,stackDepth:(v-1)*y,height:ae-Qe*.5}),kn({material:m,rim:A.rim,auraColor:S[A.side],aura:l.current,time:_,flowing:!s}))}),E.jsxs("group",{children:[E.jsx("mesh",{ref:u,geometry:Dn,material:d,visible:!1}),E.jsx("mesh",{ref:h,geometry:Ln,material:m,visible:!1}),Array.from({length:Math.max(0,v-1)},(g,R)=>{const A=t.facesFromTop?.[v-1-R];return E.jsx(Ee,{urls:A?.urls??t.layerUrls,cache:r,tint:A?.tint??t.layerTint,registerMesh:x=>{i.current[R]=x}},R)}),v>0?E.jsx(Ee,{urls:t.facesFromTop?.[0]?.urls??t.topUrls,cache:r,tint:t.facesFromTop?.[0]?.tint??t.topTint,registerMesh:g=>{c.current=g}}):null]})}const Os=f.memo(bs),fe={KEEP:{value:"keep"},HALVE_FRAME_RATE:{value:"halve-frame-rate"},DOWNGRADE:{value:"downgrade"}};function Ns({gaps:e,since:t,overlapsLongTask:n}){let r=0;for(const a of e)a.end>=t&&!n(a.start,a.end)&&(r+=1);return r}const Oe=64;function Fs(){return typeof PerformanceObserver<"u"&&(PerformanceObserver.supportedEntryTypes??[]).includes("longtask")}function Ps(){const e=new Float64Array(Oe),t=new Float64Array(Oe);let n=0,r=0;if(!Fs())return{overlaps:()=>!1,dispose:()=>{}};const a=new PerformanceObserver(o=>{for(const s of o.getEntries())e[r]=s.startTime,t[r]=s.startTime+s.duration,r=(r+1)%Oe,n=Math.min(Oe,n+1)});return a.observe({type:"longtask"}),{overlaps(o,s){for(let i=0;i<n;i+=1)if(e[i]<s&&t[i]>o)return!0;return!1},dispose:()=>a.disconnect()}}const Wn=120,ks=.1,Us=30,Hs=15;function zs({frames:e,lateFrames:t,frameRate:n,canDowngrade:r,lowestTier:a}){return e<Wn||t<=e*ks?fe.KEEP.value:daFluid316()&&r?fe.DOWNGRADE.value:n>Us?fe.HALVE_FRAME_RATE.value:r?fe.DOWNGRADE.value:a&&n>Hs?fe.HALVE_FRAME_RATE.value:fe.KEEP.value}const ct={firstDelayMilliseconds:8e3,maxAttempts:3,maxLateShare:.02};function Ws({recovery:e,now:t,frames:n,lateFrames:r}){return!e||e.attempts>=ct.maxAttempts||t-e.cappedAt<e.delayMilliseconds?!1:r<=n*ct.maxLateShare}const Gs=2500;function Vs({automatic:e,canDowngrade:t,lowestTier:n,frameRate:r,activity:a,onDowngrade:o,onContextLost:s}){const i=G(l=>l.gl),c=f.useRef(void 0),u=f.useRef(void 0),h=f.useMemo(Ps,[]);return f.useEffect(()=>()=>h.dispose(),[h]),f.useEffect(()=>{const l=i.domElement,d=m=>{m.preventDefault(),s()};return l.addEventListener("webglcontextlost",d),()=>l.removeEventListener("webglcontextlost",d)},[i,s]),f.useEffect(()=>{c.current=void 0,u.current=void 0},[e,r]),j(()=>{const l=performance.now(),d=a.current;c.current??={startedAt:l+Gs,renderedFrames:0};const m=c.current;if(l<m.startedAt){m.renderedFrames=d.renderedFrames;return}const p=d.renderedFrames-m.renderedFrames;if(p<Wn)return;const v=Ns({gaps:d.lateGaps,since:m.startedAt,overlapsLongTask:h.overlaps}),S=Math.min(r,d.frameRateCap),g=zs({frames:p,lateFrames:v,frameRate:S,canDowngrade:e&&t,lowestTier:n});if(g===fe.KEEP.value){if(c.current={startedAt:l,renderedFrames:d.renderedFrames},S<r&&Ws({recovery:u.current,now:l,frames:p,lateFrames:v})){const R=S*2;d.frameRateCap=R>=r?Number.POSITIVE_INFINITY:R;const A=u.current;u.current={...A,delayMilliseconds:A.delayMilliseconds*2,attempts:A.attempts+1}}return}if(c.current=void 0,g===fe.HALVE_FRAME_RATE.value){d.frameRateCap=S/2,u.current={cappedAt:l,delayMilliseconds:u.current?.delayMilliseconds??ct.firstDelayMilliseconds,attempts:u.current?.attempts??0};return}o()}),null}const Se={EMPTY:{name:"EMPTY",value:"empty",shaderValue:0},OCCUPIED:{name:"OCCUPIED",value:"occupied",shaderValue:1},SECURITY:{name:"SECURITY",value:"security",shaderValue:2}},de={marginRatio:.06,edgeAllowance:.35,height:.022,maxTiles:64},Bs=`
  attribute vec4 aTile;
  varying vec2 vUv;
  varying vec4 vTile;
  void main() {
    vUv = uv;
    vTile = aTile;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,js=`
  uniform vec3 uViewerColor;
  uniform vec3 uOpponentColor;
  uniform vec3 uViewerEffectColor;
  uniform vec3 uOpponentEffectColor;
  uniform vec3 uDropColor;
  uniform vec4 uViewerState;
  uniform vec4 uOpponentState;
  uniform float uTime;
  uniform float uLight;
  varying vec2 vUv;
  varying vec4 vTile;

  void main() {
    vec2 size = vTile.xy;
    vec2 point = (vUv - 0.5) * size;
    float radius = min(size.x, size.y) * 0.1;
    vec2 corner = abs(point) - (size * 0.5 - radius);
    float edge = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - radius;
    float smoothing = max(fwidth(edge), 0.003);
    float inside = 1.0 - smoothstep(-smoothing, smoothing, edge);
    if (inside <= 0.0) {
      discard;
    }
    bool viewer = vTile.w > 0.0;
    vec4 state = viewer ? uViewerState : uOpponentState;
    vec3 sideColor = viewer ? uViewerColor : uOpponentColor;
    vec3 effectColor = viewer ? uViewerEffectColor : uOpponentEffectColor;
    float lit = step(0.5, vTile.z);
    float droppable = 1.0 - step(1.5, vTile.z);
    float occupied = lit * droppable;
    float lineWidth = 0.028;
    float line = 1.0 - smoothstep(lineWidth, lineWidth + smoothing * 1.5, abs(edge + lineWidth));
    float rim = smoothstep(-0.32, 0.0, edge);
    float effectPulse = state.y * (0.8 + 0.2 * sin(uTime * 1.1));
    float drop = state.x * droppable * (1.0 - occupied * 0.6);
    float breathe = 0.5 + 0.5 * sin(uTime * 3.2);
    vec3 color = mix(sideColor, vec3(0.42, 0.88, 1.0), 0.6);
    color = mix(color, effectColor, state.y * 0.7);
    color = mix(color, uDropColor, drop * 0.8);
    float fill = mix(0.035, 0.06, lit) + rim * 0.05 + state.z * 0.02 + effectPulse * 0.05;
    fill += drop * (0.14 + 0.08 * breathe);
    float lineAlpha = mix(0.2, 0.3, lit) + effectPulse * 0.18 + drop * 0.5;
    float alpha = clamp(fill + line * lineAlpha, 0.0, 1.0) * inside;
    color = mix(color, color * 0.62, uLight);
    alpha *= mix(1.0, 1.35, uLight);
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;function Ks(){return new V({vertexShader:Bs,fragmentShader:js,transparent:!0,depthWrite:!1,toneMapped:!1,blending:B,uniforms:{uViewerColor:{value:new T},uOpponentColor:{value:new T},uViewerEffectColor:{value:new T},uOpponentEffectColor:{value:new T},uDropColor:{value:new T("#6ff5cf")},uViewerState:{value:new Ne},uOpponentState:{value:new Ne},uTime:{value:0},uLight:{value:0}}})}const Ys=.001;function ft({side:e,kind:t,x:n,z:r,cardWidth:a}){const o=a*de.marginRatio*2;return{side:e,kind:t,x:n,z:r,width:a+o,depth:a*N.height+o}}function $s(e){const t=e.suspended?e.width*N.height:e.width,n=Math.min(e.sourceCount,fn),r=n>0?e.width*(.05+n*$.sourceStep):0,a=e.linkCount>0?e.width*(.35+e.linkCount*$.linkStep):0;return{left:e.x-t/2-r,right:e.x+t/2+a}}function Xs({lanes:e,depth:t,side:n,slots:r}){const a=n===M.Viewer?t:-t,o=new Set(r.map(s=>s.column));return Array.from({length:$.columns},(s,i)=>ft({side:n,kind:o.has(i)?Se.OCCUPIED.value:Se.EMPTY.value,x:ur(i,e),z:a,cardWidth:$.cardWidth}))}function Zs({lanes:e,depth:t,side:n,slots:r}){const a=n===M.Viewer?t:-t,o=r[0].width,s=$.gap*(o/$.cardWidth),i=r.map(S=>ft({side:n,kind:Se.OCCUPIED.value,x:S.x,z:a,cardWidth:o})),c=Math.max(0,$.columns-r.length),u=r.map($s),h=Math.min(...u.map(S=>S.left)),l=Math.max(...u.map(S=>S.right)),d=n===M.Viewer?Math.ceil(c/2):Math.floor(c/2),m=o+s,v=[...Array.from({length:c-d},(S,g)=>h-s-o/2-g*m),...Array.from({length:d},(S,g)=>l+s+o/2+g*m)].filter(S=>Math.abs(S)+o/2<=e.halfWidth+de.edgeAllowance).map(S=>ft({side:n,kind:Se.EMPTY.value,x:S,z:a,cardWidth:o}));return[...i,...v]}function qs(e){return e.slots.every(t=>t.column!==void 0)?Xs(e):Zs(e)}function Qs(e){return e.count===mr.One?[e.digimonDepth]:[e.digimonDepth,e.supportDepth]}function Js({rows:e,lanes:t}){return[M.Viewer,M.Opponent].flatMap(n=>Qs(t).flatMap(r=>qs({lanes:t,depth:r,side:n,slots:e[n].filter(a=>Math.abs(Math.abs(a.z)-r)<Ys)})))}const el=12,tl=1.4,nl=2.5,en=new Jn,tn=new b,nn=new b,rl=new er;function al(){const e=new oe(1,1);e.rotateX(-Math.PI/2);const t=new dt(new Float32Array(de.maxTiles*4),4);return t.setUsage(Qn),e.setAttribute("aTile",t),e}function ol(e){return Object.values(Se).find(t=>t.value===e)?.shaderValue??0}function rn(e,t){e.count>=de.maxTiles||(tn.set(t.x,de.height,t.z),nn.set(t.width,1,t.depth),en.compose(tn,rl,nn),e.mesh.setMatrixAt(e.count,en),e.attribute.setXYZW(e.count,t.width,t.depth,ol(t.kind),t.side===M.Viewer?1:-1),e.count+=1)}function il(e){const t=e.pose.width*de.marginRatio*2;return{side:e.side,kind:Se.SECURITY.value,x:e.pose.x,z:e.pose.z,width:e.pose.width*N.height+t,depth:Math.max(tt.maxDepth,e.pose.width)+t}}function Je(e,t,n,r){return e+(t-e)*(1-Math.exp(-n*r))}function an({state:e,drop:t,effect:n,active:r,delta:a}){e.x=Je(e.x,t?1:0,el,a),e.y=Je(e.y,n?1:0,tl,a),e.z=Je(e.z,r?1:0,nl,a)}function sl({rows:e,lanes:t,field:n,colors:r,activeSide:a,fieldEffects:o,reducedMotion:s}){const i=f.useRef(null),c=f.useMemo(al,[]),u=f.useMemo(Ks,[]),h=f.useMemo(()=>Js({rows:e,lanes:t}),[e,t]);return f.useEffect(()=>()=>{c.dispose(),u.dispose()},[c,u]),f.useEffect(()=>{u.uniforms.uViewerColor.value.set(r.player),u.uniforms.uOpponentColor.value.set(r.opponent),u.uniforms.uLight.value=r.isLight?1:0,u.blending=r.isLight?ne:B,u.needsUpdate=!0},[u,r.player,r.opponent,r.isLight]),f.useEffect(()=>{const l=o[M.Viewer].tone,d=o[M.Opponent].tone;l!==X.NONE.value&&u.uniforms.uViewerEffectColor.value.set(We(l).color),d!==X.NONE.value&&u.uniforms.uOpponentEffectColor.value.set(We(d).color)},[u,o]),j((l,d)=>{const m=i.current;if(!m)return;const p=s?1:Math.min(d,1/15),v=u.uniforms;v.uTime.value=s?0:l.clock.elapsedTime,an({state:v.uViewerState.value,drop:n.playDropSides.has(M.Viewer),effect:o[M.Viewer].tone!==X.NONE.value,active:a>0,delta:p}),an({state:v.uOpponentState.value,drop:n.playDropSides.has(M.Opponent),effect:o[M.Opponent].tone!==X.NONE.value,active:a<0,delta:p});const S={mesh:m,attribute:c.getAttribute("aTile"),count:0};for(const g of h)rn(S,g);for(const g of n.zones.values())g.zone===re.SECURITY.value&&rn(S,il(g));m.count=S.count,m.instanceMatrix.needsUpdate=!0,S.attribute.needsUpdate=!0}),E.jsx("instancedMesh",{ref:i,args:[c,u,de.maxTiles],frustumCulled:!1,renderOrder:1})}function ll({energy:e}){return j((t,n)=>{e.current=Math.max(0,e.current-n*.8)}),null}function ul(){const e=G(t=>t.gl.domElement);return f.useEffect(()=>{const t=e.closest(".game-board");return t?.setAttribute(wt,""),()=>t?.removeAttribute(wt)},[e]),null}function cl(e){const{board:t,environment:n,colors:r,pulses:a,activeSide:o,artSrc:s,reducedMotion:i,quality:c,cards:u,zones:h}=e,l=f.useMemo(ki,[]),d=f.useSyncExternalStore(e.store.subscribe,e.store.get),m=d.frame,p=m?.layout??St.WIDE,v=m?.lanes??p.lanes,S=f.useMemo(()=>m?dr(m):new nr(dn,1,.1,200),[m]),g=f.useMemo(()=>({position:m?new b(...m.position):new b(0,15,8),target:m?new b(...m.target):new b}),[m]),R=[...[...d.rows[M.Viewer],...d.rows[M.Opponent]].map(L=>L.permanent.permanentId),...[...e.breedingPermanents].filter(([L])=>d.zones.has(L)).map(([,L])=>L)],A=[...d.zones.keys()],x=f.useMemo(()=>gr({width:c.textureWidth,budgetBytes:c.textureBudgetBytes}),[c.textureWidth,c.textureBudgetBytes]),y=f.useMemo(Do,[]),C=f.useMemo(ar,[]),_=f.useRef({strength:0,startedAt:-100}),F=f.useRef(0),w=f.useRef({busyUntil:0,pacedUntil:0,frameRateCap:Number.POSITIVE_INFINITY,renderedFrames:0,lateGaps:[]}),P=or[n];return f.useEffect(()=>()=>x.dispose(),[x]),E.jsxs(E.Fragment,{children:[E.jsx(ul,{}),E.jsx(Ri,{board:t,store:e.store,field:l,breedingPermanents:e.breedingPermanents,projectionCamera:S,activity:w,reducedMotion:i}),E.jsx(P,{colors:r,ripples:C,activeSide:o,energy:F,artSrc:s,reducedMotion:i,quality:c}),E.jsx(br,{colors:r,layout:p,lanes:v,activeSide:o,quality:c,reducedMotion:i,pulses:a}),E.jsx(Pi,{colors:r,layout:p,lanes:v,fieldEffects:e.fieldEffects,quality:c,reducedMotion:i}),E.jsx(sl,{rows:d.rows,lanes:v,field:l,colors:r,activeSide:o,fieldEffects:e.fieldEffects,reducedMotion:i}),p.value===St.TALL.value?null:E.jsx(Rs,{memory:e.memory,prediction:e.memoryPrediction,scale:p.memoryScale,colors:r,ripples:C,activity:w,reducedMotion:i}),R.map(L=>{const k=u.get(L);return k?E.jsx(os,{id:L,card:k,field:l,cache:x,motions:y,colors:r,activeSide:o,projectionCamera:S,reducedMotion:i},L):null}),A.map(L=>{const k=h.get(L);return k?E.jsx(Os,{zoneKey:L,zone:k,field:l,cache:x,colors:r,activeSide:o,reducedMotion:i},L):null}),E.jsx(xo,{pulses:a,field:l,motions:y,projectionCamera:S,reducedMotion:i}),E.jsx(eo,{field:l,isLight:r.isLight,activity:w,reducedMotion:i}),E.jsx(ho,{deleteBursts:e.deleteBursts,backUrl:e.backUrl,cache:x,projectionCamera:S,activity:w,reducedMotion:i}),E.jsx(la,{pulses:a,field:l,projectionCamera:S,ripples:C,impulse:_,energy:F,activity:w,isLight:r.isLight,shardCount:c.shardCount,reducedMotion:i}),E.jsx(Ca,{active:e.breedingFocus,breedingPermanents:e.breedingPermanents,rimColor:r.playerAccent,layout:p,linearBlending:c.bloom,activity:w,reducedMotion:i}),E.jsx(bo,{base:g,impulse:_,store:e.store,reducedMotion:i}),E.jsx(ll,{energy:F}),E.jsx(Ur,{activity:w,frameRate:c.frameRate,reducedMotion:i}),E.jsx(Vs,{automatic:e.automaticQuality,canDowngrade:c.rank>0,lowestTier:c.rank===0,frameRate:c.frameRate,activity:w,onDowngrade:e.onDowngrade,onContextLost:e.onContextLost}),c.bloom?E.jsx(Co,{isLight:r.isLight}):null,E.jsx(To,{postProcessing:c.bloom})]})}function fl(e){const{quality:t}=e;return E.jsx(tr,{className:"arena-3d-scene__canvas",dpr:[1,t.maxDpr],frameloop:"never",resize:{debounce:{scroll:50,resize:150}},gl:{antialias:t.antialias,alpha:!1,powerPreference:"high-performance",stencil:!1},camera:{fov:dn,near:.1,far:200,position:[0,15,8]},onCreated:({gl:n})=>Ui(n),children:E.jsx(cl,{...e})},t.antialias?"smooth":"sharp")}const Zl=f.memo(fl);export{Zl as Arena3dScene};
