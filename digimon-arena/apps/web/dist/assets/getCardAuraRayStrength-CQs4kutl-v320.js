import{v as r,d as o,A as c,V as u}from"./three-vendor-C4xQOH4x-v320.js";import{C as i}from"./cardDimensions-zi8P2Edk-v320.js";import{C as l}from"./getCardFinish-Db7-Qkci-v320.js";const n=`
  float foilHash(vec2 point) {
    return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453);
  }

  vec3 foilSpectrum(float phase) {
    return 0.5 + 0.5 * cos(6.28318 * (phase + vec3(0.0, 0.33, 0.67)));
  }

  vec3 foilHexCell(vec2 point) {
    vec2 ratio = vec2(1.0, 1.7320508);
    vec2 halfRatio = ratio * 0.5;
    vec2 first = mod(point, ratio) - halfRatio;
    vec2 second = mod(point - halfRatio, ratio) - halfRatio;
    vec2 local = dot(first, first) < dot(second, second) ? first : second;
    vec2 folded = abs(local);
    float distanceToCenter = max(dot(folded, vec2(0.5, 0.8660254)), folded.x);
    return vec3(point - local, 0.5 - distanceToCenter);
  }

  float foilSparkle(vec2 point, float scale, float seed, float phase) {
    vec2 grid = point * scale;
    vec2 cell = floor(grid);
    vec2 local = fract(grid) - 0.5;
    float random = foilHash(cell + seed);
    vec2 offset = (vec2(foilHash(cell + seed + 1.7), foilHash(cell + seed + 4.3)) - 0.5) * 0.5;
    vec2 delta = local - offset;
    float twinkle = smoothstep(0.6, 1.0, 0.5 + 0.5 * sin(random * 47.0 + phase * (1.0 + random * 1.2)));
    float glow = exp(-dot(delta, delta) * 70.0);
    float horizontal = exp(-abs(delta.y) * 70.0) * exp(-abs(delta.x) * 7.0);
    float vertical = exp(-abs(delta.x) * 70.0) * exp(-abs(delta.y) * 7.0);
    return (glow + (horizontal + vertical) * 0.45) * twinkle * step(0.7, random);
  }
`,v=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,d=`
  uniform vec3 uColor;
  uniform float uPrismatic;
  uniform float uSize;
  uniform float uCardHeight;
  uniform float uTime;
  uniform float uHalo;
  uniform float uRays;
  uniform float uBurst;
  uniform float uTransparentCanvas;
  varying vec2 vUv;

  ${n}

  void main() {
    vec2 point = (vUv - 0.5) * uSize;
    vec2 inner = abs(point) - vec2(0.5, uCardHeight * 0.5) + 0.05;
    float box = length(max(inner, 0.0)) + min(max(inner.x, inner.y), 0.0) - 0.05;
    float radius = length(point);
    float angle = atan(point.y, point.x);

    float halo = exp(-max(box, 0.0) * 9.0) * 0.9 + exp(-max(box, 0.0) * 2.6) * 0.35;
    float rays = pow(0.5 + 0.5 * sin(angle * 9.0 + uTime * 0.35), 5.0) * 0.65
      + pow(0.5 + 0.5 * sin(angle * 17.0 - uTime * 0.55 + 1.3), 9.0) * 0.5
      + pow(0.5 + 0.5 * sin(angle * 31.0 + uTime * 0.8), 16.0) * 0.3;
    rays *= smoothstep(0.35, 1.0, radius) * exp(-radius * 0.75);
    float burstRadius = uBurst * uSize * 0.5;
    float ring = exp(-pow((radius - burstRadius) * 5.0, 2.0)) * (1.0 - uBurst) * step(0.0, uBurst) * step(uBurst, 1.0);
    float edgeFade = smoothstep(uSize * 0.5, uSize * 0.32, radius);

    vec3 tint = mix(uColor, foilSpectrum(angle / 6.28318 + radius * 0.18 - uTime * 0.12), uPrismatic);
    vec3 glow = tint * (halo * uHalo * 1.1 + rays * uRays * 0.9) + mix(vec3(1.0), tint, 0.5) * ring * 2.2;
    vec3 color = glow * edgeFade;
    float coverage = clamp(max(color.r, max(color.g, color.b)), 0.0, 1.0);
    gl_FragColor = vec4(color, mix(1.0, coverage, uTransparentCanvas));
  }
`;function w({glowColor:e,prismatic:a,size:s,transparentCanvas:t}){return new r({vertexShader:v,fragmentShader:d,transparent:!0,depthWrite:!1,blending:c,premultipliedAlpha:t,uniforms:{uColor:{value:new o(e??"#ffffff")},uPrismatic:{value:a?1:0},uSize:{value:s},uCardHeight:{value:i.height},uTime:{value:0},uHalo:{value:0},uRays:{value:0},uBurst:{value:-1},uTransparentCanvas:{value:t?1:0}}})}const f=3/i.widthMillimeters,m=`
  varying vec2 vUv;
  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  void main() {
    vUv = uv;
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = viewPosition.xyz;
    vViewNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * viewPosition;
  }
`,p=`
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform vec3 uBaseColor;
  uniform int uFinish;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uGlowColor;
  uniform float uReveal;
  uniform float uCardHeight;
  uniform float uCornerRadius;
  varying vec2 vUv;
  varying vec3 vViewNormal;
  varying vec3 vViewPosition;

  ${n}

  vec3 screenBlend(vec3 base, vec3 layer, float amount) {
    return mix(base, 1.0 - (1.0 - base) * (1.0 - layer), clamp(amount, 0.0, 1.0));
  }

  void main() {
    vec2 size = vec2(1.0, uCardHeight);
    vec2 centered = (vUv - 0.5) * size;
    vec2 inner = abs(centered) - (size * 0.5 - uCornerRadius);
    float edge = length(max(inner, 0.0)) + min(max(inner.x, inner.y), 0.0) - uCornerRadius;
    if (edge > 0.0) {
      discard;
    }

    vec3 base = uBaseColor;
    if (uHasMap > 0.5) {
      vec4 texel = texture2D(uMap, vUv);
      if (texel.a < 0.5) {
        discard;
      }
      base *= texel.rgb;
    }
    vec3 color = base;

    if (uFinish > 0) {
      vec3 view = normalize(-vViewPosition);
      vec3 normal = normalize(vViewNormal);
      vec3 reflected = reflect(-view, normal);
      vec2 tilt = reflected.xy * 2.4 + uPointer * 0.45;
      float diagonal = dot(centered, vec2(0.62, 0.78));
      float artMask = mix(0.3, 1.0, smoothstep(0.34, 0.42, vUv.y));
      float lightBand = exp(-pow((diagonal - tilt.x * 0.55 - tilt.y * 0.35) * 3.2, 2.0));
      float twinklePhase = uTime + tilt.x * 4.0 + tilt.y * 3.0;
      float rimDistance = -edge;
      float perimeterAngle = atan(centered.y, centered.x);
      float runner = pow(0.5 + 0.5 * sin(perimeterAngle * 2.0 - uTime * 2.4), 10.0);
      vec3 rimColor = uGlowColor;
      float rimStrength = 0.0;

      if (uFinish == 1) {
        vec3 rainbow = foilSpectrum(diagonal * 1.4 + tilt.x * 0.8 + tilt.y * 0.5);
        color = screenBlend(color, rainbow, lightBand * 0.1 * artMask);
        color += vec3(0.9, 0.95, 1.0) * lightBand * 0.07 * artMask;
      } else if (uFinish == 2) {
        float stripes = sin((centered.x + centered.y * 0.4) * 140.0) * 0.04;
        vec3 rainbow = foilSpectrum(diagonal * 2.6 + stripes + tilt.x * 1.1 + tilt.y * 0.7);
        color = screenBlend(color, rainbow, lightBand * 0.14 * artMask);
        color += vec3(1.0) * lightBand * 0.08 * artMask;
        float sparkles = foilSparkle(vUv * size, 9.0, 3.1, twinklePhase);
        color += mix(vec3(1.0), rainbow, 0.25) * sparkles * (0.5 + lightBand) * 1.1 * artMask;
        rimStrength = 0.35;
      } else if (uFinish == 3) {
        float radius = length(centered);
        float angle = atan(centered.y, centered.x);
        float brushed = 0.5 + 0.5 * sin(radius * 260.0 - tilt.x * 18.0) * sin(angle * 90.0);
        vec3 gold = mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.96, 0.78), brushed * 0.6 + lightBand * 0.4);
        vec3 rainbow = foilSpectrum(radius * 2.2 + tilt.x * 0.9 - tilt.y * 0.6);
        color = screenBlend(color, gold * (0.55 + 0.45 * brushed), 0.16 * artMask);
        color = screenBlend(color, rainbow, lightBand * 0.08 * artMask);
        color += gold * lightBand * 0.25 * artMask;
        float sparkles = foilSparkle(vUv * size, 10.0, 5.3, twinklePhase);
        color += vec3(1.0, 0.85, 0.5) * sparkles * (0.5 + lightBand) * 1.3 * artMask;
        rimColor = vec3(1.0, 0.78, 0.35);
        rimStrength = 0.6;
      } else {
        vec3 cell = foilHexCell(vUv * size * 15.0);
        float cellRandom = foilHash(cell.xy);
        float facet = pow(0.5 + 0.5 * sin(cellRandom * 6.28318 + tilt.x * 6.0 + tilt.y * 4.0 + uTime * 0.5), 3.0);
        vec3 rainbow = foilSpectrum(diagonal * 1.8 + cellRandom * 0.25 + tilt.x * 1.2 + tilt.y * 0.8 + uTime * 0.04);
        float hexLines = smoothstep(0.04, 0.0, cell.z);
        float textMask = mix(0.5, 1.0, artMask);
        color = screenBlend(color, rainbow, (0.1 + facet * 0.16 + lightBand * 0.12) * textMask);
        color += rainbow * hexLines * (0.03 + facet * 0.08) * textMask;
        color += vec3(1.0) * lightBand * 0.12 * textMask;
        float sparkles = foilSparkle(vUv * size, 8.0, 1.9, twinklePhase);
        color += mix(vec3(1.0), rainbow, 0.45) * sparkles * (0.4 + lightBand) * 0.9 * textMask;
        rimColor = foilSpectrum(perimeterAngle / 6.28318 + uTime * 0.15);
        rimStrength = 0.55;
      }

      float rim = smoothstep(0.03, 0.0, rimDistance);
      color += rimColor * rim * (0.25 + runner * 2.6) * rimStrength;

      if (uReveal >= 0.0 && uReveal < 1.0) {
        float sweepCenter = mix(-1.1, 1.1, uReveal);
        float sweep = exp(-pow((diagonal - sweepCenter) * 7.0, 2.0));
        color += mix(vec3(1.0), uGlowColor, 0.3) * sweep * 2.4 * (1.0 - uReveal * 0.5);
      }
    }

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function C({finishShaderIndex:e,glowColor:a}){return new r({vertexShader:m,fragmentShader:p,uniforms:{uMap:{value:null},uHasMap:{value:0},uBaseColor:{value:new o("#16324d")},uFinish:{value:e},uTime:{value:0},uPointer:{value:new u},uGlowColor:{value:new o(a??"#ffffff")},uReveal:{value:-1},uCardHeight:{value:i.height},uCornerRadius:{value:f}}})}function b(e){return e.shaderIndex<l.STARLIGHT.shaderIndex?0:.25+(e.shaderIndex-l.STARLIGHT.shaderIndex)*.08}export{C as a,w as b,b as g};
