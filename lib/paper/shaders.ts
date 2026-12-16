/**
 * Sheet and shadow shaders. Colours pass through untouched (the canvas runs
 * `linear` and `flat`), so the atlas paints exactly the palette's values.
 */

export const sheetVertex = /* glsl */ `
  attribute vec4 aUv;
  attribute float aCurl;
  attribute float aSeed;
  attribute vec2 aStamp;

  varying vec2 vAtlasUv;
  varying vec2 vLocal;
  varying float vShade;
  varying float vSeed;
  varying vec2 vStamp;

  void main() {
    vec3 pos = position;
    // Bend along the sheet's length; a little twist across it so it reads as paper.
    // Paper on a pile can only curl upward. Bending down sank the sheet under
    // its own contact shadow and greyed it whenever the fan moved it.
    float along = uv.y;
    float lift = abs(aCurl);
    pos.z += lift * along * along * 0.22;
    pos.z += lift * (aCurl > 0.0 ? uv.x : 1.0 - uv.x) * along * 0.06;

    vAtlasUv = aUv.xy + uv * aUv.zw;
    vLocal = uv;
    vShade = clamp(aCurl * along * 0.9, -0.35, 0.35);
    vSeed = aSeed;
    vStamp = aStamp;

    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
  }
`;

export const sheetFragment = /* glsl */ `
  uniform sampler2D uAtlas;
  uniform sampler2D uStamps;
  uniform vec2 uStampGrid;
  uniform float uStampHeight; // stamp height as a fraction of the sheet's height

  varying vec2 vAtlasUv;
  varying vec2 vLocal;
  varying float vShade;
  varying float vSeed;
  varying vec2 vStamp;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec3 paper = texture2D(uAtlas, vAtlasUv).rgb;
    // A hairline of carbon at the edge, so white sheets separate on a white pile.
    vec2 d = min(vLocal, 1.0 - vLocal);
    float edge = smoothstep(0.0, 0.012, min(d.x * 1.414, d.y));
    paper = mix(vec3(0.62, 0.635, 0.64), paper, edge);
    // The curl catches the light a touch. Kept faint: a stronger term turned
    // every moving sheet grey.
    paper *= 1.0 - abs(vShade) * 0.08 + max(vShade, 0.0) * 0.05;

    // The stamp: uneven ink, lighter at the ends, a few degrees off true.
    if (vStamp.y > 0.001) {
      vec2 c = vLocal - vec2(0.5, 0.5);
      float a = (vSeed - 0.5) * 0.14;
      c = mat2(cos(a), -sin(a), sin(a), cos(a)) * c;
      vec2 suv = c / vec2(0.86, uStampHeight) + 0.5;
      if (suv.x > 0.0 && suv.x < 1.0 && suv.y > 0.0 && suv.y < 1.0) {
        float idx = vStamp.x;
        vec2 cell = vec2(mod(idx, uStampGrid.x), floor(idx / uStampGrid.x));
        vec2 tuv = (vec2(cell.x, uStampGrid.y - 1.0 - cell.y) + suv) / uStampGrid;
        vec4 ink = texture2D(uStamps, tuv);
        float grain = noise(suv * vec2(90.0, 40.0) + vSeed * 31.0);
        float press = 0.62 + 0.38 * smoothstep(0.15, 0.6, grain);
        float ends = 1.0 - 0.25 * smoothstep(0.32, 0.5, abs(suv.x - 0.5));
        float alpha = ink.a * press * ends * smoothstep(0.0, 1.0, vStamp.y);
        paper = mix(paper, ink.rgb, clamp(alpha * 0.95, 0.0, 1.0));
      }
    }

    gl_FragColor = vec4(paper, 1.0);
  }
`;

export const shadowVertex = /* glsl */ `
  attribute float aLift;
  varying vec2 vLocal;
  varying float vLift;

  void main() {
    vLocal = uv;
    vLift = aLift;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`;

export const shadowFragment = /* glsl */ `
  varying vec2 vLocal;
  varying float vLift;

  void main() {
    // Soft rectangle for a sheet lying on the pile. Once a sheet lifts, its
    // shadow spreads and fades out fast, so a sheet in flight does not drag a
    // grey box across the paper beneath it.
    float soft = 0.08 + vLift * 1.2;
    vec2 d = min(vLocal, 1.0 - vLocal);
    float a = smoothstep(0.0, soft, d.x) * smoothstep(0.0, soft, d.y);
    float fade = 1.0 - smoothstep(0.0, 0.12, vLift);
    gl_FragColor = vec4(0.0, 0.0, 0.0, a * 0.16 * fade);
  }
`;
