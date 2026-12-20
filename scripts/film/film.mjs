// Original orbital film for the Clove homepage and space panel. Everything here is procedurally generated:
// an atmospheric Earth shader and a generic, unmarked robotic manipulator + modular orbital payload.
// No third-party footage, no third-party spacecraft or hardware, no identifiable individuals.
// scripts/film/render.mjs steps this page frame by frame and ffmpeg encodes the final MP4/AV1/WebP files.
import * as THREE from 'three';

const q = new URLSearchParams(location.search);
const W = Number(q.get('w') ?? 1440);
const H = Number(q.get('h') ?? 810);
const ASPECT = W / H;

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, ASPECT, 0.05, 200);

/* ---------------------------------------------------------------- procedural canvas textures (100% original) */

function makeTexture(size, draw, repeat = [1, 1], colorSpace = THREE.SRGBColorSpace) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.colorSpace = colorSpace;
  t.anisotropy = 8;
  return t;
}

// Deterministic PRNG so renders are reproducible.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Crinkled gold/amber MLI thermal blanket bump map.
const foilBump = makeTexture(
  256,
  (ctx, s) => {
    const rand = mulberry32(42);
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    // Faceted crinkle polygons
    for (let i = 0; i < 420; i++) {
      const x = rand() * s;
      const y = rand() * s;
      const r = 8 + rand() * 26;
      const g = Math.floor(70 + rand() * 125);
      ctx.fillStyle = `rgba(${g},${g},${g},0.45)`;
      ctx.beginPath();
      const sides = 3 + Math.floor(rand() * 3);
      for (let k = 0; k < sides; k++) {
        const ang = (k / sides) * Math.PI * 2 + rand() * 0.9;
        const rr = r * (0.55 + rand() * 0.6);
        const px = x + Math.cos(ang) * rr;
        const py = y + Math.sin(ang) * rr;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    // Subtle quilted stitch lines
    ctx.strokeStyle = 'rgba(20,20,20,0.45)';
    ctx.lineWidth = 1.5;
    for (let p = 0; p < s; p += 64) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(s, p);
      ctx.stroke();
    }
  },
  [2, 2],
  THREE.NoColorSpace,
);

// Brushed metal grain + subtle seam lines for machined aerospace hardware.
const metalBump = makeTexture(
  256,
  (ctx, s) => {
    const rand = mulberry32(99);
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y++) {
      const g = Math.floor(114 + rand() * 28);
      ctx.fillStyle = `rgb(${g},${g},${g})`;
      ctx.fillRect(0, y, s, 1);
    }
    ctx.strokeStyle = 'rgba(30,30,30,0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, s - 8, s - 8);
  },
  [2, 2],
  THREE.NoColorSpace,
);

// Matte off-white thermal hull with subtle structural seam lines (no markings or text).
const hullColor = makeTexture(256, (ctx, s) => {
  const rand = mulberry32(17);
  ctx.fillStyle = '#e4e0d8';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 600; i++) {
    const g = Math.floor(218 + rand() * 18);
    ctx.fillStyle = `rgba(${g},${g - 2},${g - 6},0.25)`;
    ctx.fillRect(rand() * s, rand() * s, 6 + rand() * 16, 6 + rand() * 16);
  }
  ctx.strokeStyle = 'rgba(90,94,100,0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.5);
  ctx.lineTo(s, s * 0.5);
  ctx.moveTo(s * 0.5, 0);
  ctx.lineTo(s * 0.5, s);
  ctx.stroke();
});

// Solar array photovoltaic cell grid texture.
const solarColor = makeTexture(
  512,
  (ctx, s) => {
    ctx.fillStyle = '#09152c';
    ctx.fillRect(0, 0, s, s);
    const cols = 8;
    const rows = 16;
    const cw = s / cols;
    const ch = s / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const shade = ((r + c) % 2 === 0) ? '#0e2248' : '#0b1b3a';
        ctx.fillStyle = shade;
        ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
        // Fine silver finger busbars
        ctx.fillStyle = 'rgba(175,205,245,0.22)';
        ctx.fillRect(c * cw + cw * 0.33, r * ch + 2, 1, ch - 4);
        ctx.fillRect(c * cw + cw * 0.67, r * ch + 2, 1, ch - 4);
      }
    }
    ctx.strokeStyle = 'rgba(180,200,220,0.45)';
    ctx.lineWidth = 2;
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath();
      ctx.moveTo(c * cw, 0);
      ctx.lineTo(c * cw, s);
      ctx.stroke();
    }
  },
  [2, 1],
);

/* ---------------------------------------------------------------- Earth, atmosphere, airglow, stars */

const earthMat = new THREE.ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: {
    uRo: { value: new THREE.Vector3(0, 1.068, 0) },
    uCamRot: { value: new THREE.Matrix3() },
    uTanHalf: { value: 0.5 },
    uAspect: { value: ASPECT },
    uRes: { value: new THREE.Vector2(W, H) },
    uEarthInv: { value: new THREE.Matrix3() },
    uSun: { value: new THREE.Vector3(0.5, 0.5, -0.5).normalize() },
    uExposure: { value: 1.3 },
    uStars: { value: 0 },
    uCity: { value: 0 },
    uAirglow: { value: 0 },
    uCloudAmt: { value: 0.5 },
    uSeed: { value: 3.7 },
    uHaze: { value: 1.0 },
    uOcean: { value: 1.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.9999, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    varying vec2 vUv;
    uniform vec3 uRo; uniform mat3 uCamRot; uniform float uTanHalf, uAspect; uniform vec2 uRes;
    uniform mat3 uEarthInv; uniform vec3 uSun;
    uniform float uExposure, uStars, uCity, uAirglow, uCloudAmt, uSeed, uHaze, uOcean;

    const float RP = 1.0;
    const float RA = 1.032;
    const float RC = 1.0042;

    float h13(vec3 p3) {
      p3 = fract(p3 * 0.1031);
      p3 += dot(p3, p3.zyx + 31.32);
      return fract((p3.x + p3.y) * p3.z);
    }
    float vn(vec3 x) {
      vec3 i = floor(x), f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(h13(i), h13(i + vec3(1,0,0)), f.x), mix(h13(i + vec3(0,1,0)), h13(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(h13(i + vec3(0,0,1)), h13(i + vec3(1,0,1)), f.x), mix(h13(i + vec3(0,1,1)), h13(i + vec3(1,1,1)), f.x), f.y),
        f.z
      );
    }
    float fbmG(vec3 p, float fp, int oct, float gain) {
      float a = 0.5, s = 0.0, f = 1.0, norm = 0.0;
      for (int i = 0; i < 9; i++) {
        if (i >= oct) break;
        float fade = 1.0 - smoothstep(0.28, 0.82, f * fp);
        s += a * (vn(p * f) * fade + 0.5 * (1.0 - fade));
        norm += a; a *= gain; f *= 2.03; p += vec3(17.1, 3.7, 9.2);
      }
      return s / norm;
    }
    float fbm(vec3 p, float fp, int oct) { return fbmG(p, fp, oct, 0.5); }

    vec2 raySphere(vec3 ro, vec3 rd, float r) {
      float b = dot(ro, rd);
      float c = dot(ro, ro) - r * r;
      float d = b * b - c;
      if (d < 0.0) return vec2(-1.0);
      d = sqrt(d);
      return vec2(-b - d, -b + d);
    }

    float cloudRaw(vec3 pe, float fp) {
      vec3 q = pe * 6.5 + uSeed;
      float w = fbm(q * 0.34 + 4.1, fp * 6.5 * 0.34, 4);
      float swirl = fbm(vec3(q.x * 0.45, q.y * 1.45, q.z * 0.45) + 9.0 + w * 0.7, fp * 6.5 * 0.45, 4);
      float b = fbmG(q + w * 2.4 + swirl * 0.85, fp * 6.5, 9, 0.58);
      float d = fbmG(pe * 340.0 + uSeed * 3.0 + w * 5.0, fp * 340.0, 5, 0.54);
      float billow = 1.0 - abs(2.0 * d - 1.0);
      float ddiv = smoothstep(0.36, 0.74, b);
      return b + (billow - 0.62) * 0.21 * (0.28 + ddiv);
    }
    float cloudCov() { return 0.61 - uCloudAmt * 0.20; }
    float cloudField(vec3 pe, float fp) {
      float cov = cloudCov();
      return smoothstep(cov, cov + 0.08, cloudRaw(pe, fp));
    }

    vec3 stars(vec3 rd) {
      vec3 p = rd * 310.0;
      vec3 id = floor(p);
      vec3 f = fract(p) - 0.5;
      float h = h13(id);
      float m = step(0.9942, h);
      float d = length(f + (vec3(h13(id + 3.1), h13(id + 7.7), h13(id + 1.3)) - 0.5) * 0.52);
      float b = m * smoothstep(0.18, 0.0, d) * (0.28 + 0.72 * pow(h13(id + 9.0), 1.6));
      vec3 tint = mix(vec3(1.0, 0.88, 0.76), vec3(0.78, 0.89, 1.0), h13(id + 14.3));
      return tint * b * 0.95;
    }

    void main() {
      vec2 ndc = vUv * 2.0 - 1.0;
      vec3 rd = normalize(uCamRot * vec3(ndc.x * uAspect * uTanHalf, ndc.y * uTanHalf, -1.0));
      vec3 ro = uRo;
      float pixAng = 2.0 * uTanHalf / uRes.y;

      vec2 hp = raySphere(ro, rd, RP);
      bool hitP = hp.x > 0.0;
      float tSurf = hitP ? hp.x : 1e9;

      vec3 col = vec3(0.0);

      if (hitP) {
        vec3 pw = ro + rd * hp.x;
        vec3 n = normalize(pw);
        vec3 pe = uEarthInv * n;
        float fp = hp.x * pixAng;
        float mu = dot(n, uSun);
        float diff = clamp(mu, 0.0, 1.0);
        float lit = smoothstep(-0.08, 0.16, mu);

        // Continents and oceans
        float lf = fbm(pe * 2.4 + uSeed * 1.7, fp * 2.4, 7);
        float land = smoothstep(0.495, 0.525, lf);
        float dry = smoothstep(0.32, 0.78, fbm(pe * 5.2 + 11.0, fp * 5.2, 5));
        float rough = fbm(pe * 42.0 + 5.0, fp * 42.0, 4);
        vec3 landCol = mix(vec3(0.055, 0.105, 0.045), vec3(0.30, 0.22, 0.13), dry);
        landCol *= 0.72 + 0.55 * rough;

        float depth = smoothstep(0.50, 0.28, lf);
        vec3 seaCol = mix(vec3(0.022, 0.125, 0.27), vec3(0.005, 0.038, 0.125), depth) * uOcean;
        seaCol *= 0.82 + 0.36 * fbm(pe * 26.0 + 3.0, fp * 26.0, 5);
        vec3 alb = mix(seaCol, landCol, land);

        // Ocean sun glint
        vec3 refl = reflect(rd, n);
        float glint = pow(max(dot(refl, uSun), 0.0), 110.0) * (1.0 - land);
        float glintWide = pow(max(dot(refl, uSun), 0.0), 10.0) * (1.0 - land) * 0.09;

        // Cloud shadow offset along sun vector
        float cShadow = cloudField(normalize(uEarthInv * normalize(n + uSun * 0.0055)), fp);
        float shade = 1.0 - 0.62 * cShadow;

        vec3 surf = alb * (diff * 1.55 + 0.008) * shade
          + vec3(1.0, 0.92, 0.80) * (glint * 1.7 + glintWide) * lit * (1.0 - cShadow * 0.85);

        // Sparse realistic city light clusters on the night side (hubs + delicate corridors)
        if (uCity > 0.01) {
          float night = smoothstep(0.06, -0.10, mu);
          float region = smoothstep(0.46, 0.66, fbm(pe * 5.2 + 21.0, fp * 5.2, 5));
          float metro = smoothstep(0.56, 0.76, fbm(pe * 20.0 + 7.3, fp * 20.0, 4));
          float roadWeb = pow(1.0 - abs(2.0 * fbm(pe * 44.0 + 3.1, fp * 44.0, 3) - 1.0), 5.0);
          float core = pow(vn(pe * 240.0), 5.0) * 4.5 + pow(vn(pe * 720.0), 6.0) * 5.5;
          float lights = (metro * (0.65 + core) + roadWeb * 0.42 * region) * region * land;
          float nightCloud = cloudField(pe, fp);
          float glow = mix(lights, lights * 0.3 + metro * region * land * 0.22, nightCloud * 0.72);
          surf += vec3(1.0, 0.70, 0.30) * glow * night * uCity * 2.4;
          surf += vec3(0.008, 0.012, 0.022) * night * (0.4 + 0.6 * nightCloud);
        } else {
          surf += alb * 0.003 * (1.0 - lit);
        }

        float aer = 1.0 - exp(-hp.x * 4.4);
        col = surf * (1.0 - aer * 0.32) + vec3(0.055, 0.13, 0.32) * aer * (0.04 + 0.96 * lit);
      } else {
        col = stars(rd) * uStars;
      }

      // Cloud shell
      vec2 hc = raySphere(ro, rd, RC);
      if (hc.x > 0.0 && (!hitP || hc.x < tSurf)) {
        vec3 pc = ro + rd * hc.x;
        vec3 n = normalize(pc);
        vec3 pe = uEarthInv * n;
        float fp = hc.x * pixAng;
        float cov = cloudCov();
        float b = cloudRaw(pe, fp);
        float dens = clamp((b - cov) / 0.22, 0.0, 1.0);
        float alpha = smoothstep(0.0, 0.32, dens);
        float mu = dot(n, uSun);
        float lit = smoothstep(-0.08, 0.20, mu);
        float bt = cloudRaw(normalize(uEarthInv * normalize(n + uSun * 0.0038)), fp);
        float rim = clamp(0.55 + (b - bt) * 10.0, 0.0, 1.0);
        float body = mix(0.45, 1.0, smoothstep(0.05, 0.85, dens));
        vec3 cc = mix(vec3(0.38, 0.48, 0.62), vec3(1.0, 0.985, 0.96), rim * 0.58 + body * 0.42) * (0.32 + 0.68 * body);
        // Subtle twilight warm tint near terminator
        float tw = smoothstep(0.18, -0.05, mu) * lit;
        cc *= mix(vec3(1.0), vec3(1.05, 0.72, 0.50), tw * 0.55);
        cc *= (clamp(mu, 0.0, 1.0) * 1.5 + 0.008) * lit;
        cc += vec3(0.02, 0.03, 0.055) * (1.0 - lit);
        col = mix(col, cc, alpha * (uCity > 0.01 ? 0.55 : 0.96));
      }

      // Atmosphere + dawn twilight arc + upper airglow ribbon
      vec2 ha = raySphere(ro, rd, RA);
      if (ha.y > 0.0) {
        float t0 = max(ha.x, 0.0);
        float t1 = hitP ? tSurf : ha.y;
        if (t1 > t0) {
          float tm = clamp(-dot(ro, rd), t0, t1);
          vec3 sum = vec3(0.0);
          float od = 0.0;
          const int N = 56;
          for (int i = 0; i < N; i++) {
            float x = (float(i) + 0.5) / float(N) * 2.0 - 1.0;
            float side = x < 0.0 ? (tm - t0) : (t1 - tm);
            float t = tm + sign(x) * x * x * side;
            float seg = side * (2.0 / float(N)) * 2.0 * abs(x);
            vec3 p = ro + rd * t;
            float hgt = length(p) - 1.0;
            float d = exp(-hgt / 0.0022);
            float m = dot(normalize(p), uSun);
            vec3 blue = vec3(0.14, 0.44, 1.0);
            vec3 warm = vec3(1.0, 0.28, 0.03);
            float tw = smoothstep(0.14, -0.10, m);
            // At dawn, lower limb glows orange-red while upper limb scatters crisp electric blue
            float altSplit = smoothstep(0.001, 0.0065, hgt);
            vec3 dawnMix = mix(warm * 1.35, blue * 1.25, altSplit);
            vec3 sc = mix(blue, dawnMix, tw) * smoothstep(-0.22, 0.06, m);
            sc *= mix(0.45, 1.0, smoothstep(-0.12, 0.45, m));
            sum += exp(-od) * d * seg * sc;
            od += d * seg * 9.5;
          }
          float ph = 0.8 + 0.55 * pow(max(dot(rd, uSun), 0.0), 6.0);
          col = col * exp(-od * 0.92) + sum * 11.5 * uHaze * ph;

          // Thin upper-atmosphere green-amber airglow band visible from orbit at dawn
          if (uAirglow > 0.01 && !hitP) {
            float minH = length(ro + rd * tm) - 1.0;
            float ribbon = exp(-pow((minH - 0.0105) / 0.0021, 2.0));
            col += vec3(0.28, 0.44, 0.24) * ribbon * uAirglow * 0.32;
          }
        }
      }

      col = 1.0 - exp(-col * uExposure);
      col = pow(col, vec3(0.98));
      gl_FragColor = vec4(col, 1.0);
      gl_FragColor = linearToOutputTexel(gl_FragColor);
    }
  `,
});

const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), earthMat);
bg.frustumCulled = false;
bg.renderOrder = -100;
scene.add(bg);

/* ---------------------------------------------------------------- original generic orbital manipulator & payload */

const matHull = new THREE.MeshStandardMaterial({
  map: hullColor,
  bumpMap: metalBump,
  bumpScale: 0.006,
  metalness: 0.14,
  roughness: 0.52,
});
const matSteel = new THREE.MeshStandardMaterial({
  color: 0xaab0b8,
  bumpMap: metalBump,
  bumpScale: 0.008,
  metalness: 0.62,
  roughness: 0.28,
});
const matTitanium = new THREE.MeshStandardMaterial({
  color: 0x6c737c,
  bumpMap: metalBump,
  bumpScale: 0.006,
  metalness: 0.58,
  roughness: 0.34,
});
const matDark = new THREE.MeshStandardMaterial({
  color: 0x1b1f25,
  bumpMap: metalBump,
  bumpScale: 0.005,
  metalness: 0.35,
  roughness: 0.52,
});
const matFoil = new THREE.MeshStandardMaterial({
  color: 0xdcb45c,
  bumpMap: foilBump,
  bumpScale: 0.05,
  metalness: 0.52,
  roughness: 0.3,
});
const matPanel = new THREE.MeshStandardMaterial({
  map: solarColor,
  metalness: 0.38,
  roughness: 0.22,
});
const matLens = new THREE.MeshStandardMaterial({
  color: 0x0a1426,
  metalness: 0.95,
  roughness: 0.06,
});

const cyl = (r, h, mat, seg = 40) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
  m.castShadow = m.receiveShadow = true;
  return m;
};
const box = (x, y, z, mat) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x, y, z), mat);
  m.castShadow = m.receiveShadow = true;
  return m;
};

function rounded(x, y, z, r, mat) {
  const g = new THREE.BoxGeometry(x, y, z, 4, 4, 4);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  const half = new THREE.Vector3(x / 2 - r, y / 2 - r, z / 2 - r);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const c = v.clone().clamp(half.clone().negate(), half);
    const d = v.clone().sub(c);
    if (d.lengthSq() > 0) d.normalize().multiplyScalar(r);
    pos.setXYZ(i, c.x + d.x, c.y + d.y, c.z + d.z);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat);
  m.castShadow = m.receiveShadow = true;
  return m;
}

function joint(r, len, axis = 'z') {
  const g = new THREE.Group();
  const body = cyl(r, len, matDark, 48);
  const collarA = cyl(r * 1.07, len * 0.15, matSteel, 48);
  const collarB = collarA.clone();
  collarA.position.y = len * 0.44;
  collarB.position.y = -len * 0.44;
  const capA = cyl(r * 0.72, len * 0.08, matTitanium, 36);
  const capB = capA.clone();
  capA.position.y = len * 0.54;
  capB.position.y = -len * 0.54;
  g.add(body, collarA, collarB, capA, capB);
  // Bolt ring on actuator face
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const b1 = cyl(r * 0.075, len * 1.12, matSteel, 10);
    b1.position.set(Math.cos(a) * r * 0.85, 0, Math.sin(a) * r * 0.85);
    g.add(b1);
  }
  if (axis === 'z') g.rotation.x = Math.PI / 2;
  if (axis === 'x') g.rotation.z = Math.PI / 2;
  const holder = new THREE.Group();
  holder.add(g);
  return holder;
}

function makeArm() {
  const arm = {};
  arm.root = new THREE.Group();

  // Generic structural spacecraft bulkhead beneath the arm base, extending off-frame so it is anchored cleanly
  const deck = new THREE.Group();
  const deckSlab = rounded(11.0, 2.8, 7.0, 0.14, matDark);
  deckSlab.position.set(0, -1.42, 0);
  const deckPlate = rounded(3.4, 0.18, 2.8, 0.05, matTitanium);
  deckPlate.position.set(0, -0.02, 0);
  const deckRibA = box(10.8, 0.14, 0.18, matTitanium);
  deckRibA.position.set(0, 0.02, 1.5);
  const deckRibB = deckRibA.clone();
  deckRibB.position.z = -1.5;
  deck.add(deckSlab, deckPlate, deckRibA, deckRibB);
  arm.root.add(deck);

  const base = cyl(0.66, 0.24, matSteel, 56);
  base.position.y = 0.12;
  const pedestal = cyl(0.48, 0.52, matHull, 56);
  pedestal.position.y = 0.46;
  arm.root.add(base, pedestal);
  for (let i = 0; i < 12; i++) {
    const bolt = cyl(0.032, 0.055, matDark, 10);
    const a = (i / 12) * Math.PI * 2;
    bolt.position.set(Math.cos(a) * 0.55, 0.25, Math.sin(a) * 0.55);
    arm.root.add(bolt);
  }

  arm.yaw = new THREE.Group();
  arm.yaw.position.y = 0.72;
  arm.root.add(arm.yaw);
  const turret = rounded(0.84, 0.56, 0.84, 0.12, matHull);
  turret.position.y = 0.2;
  const turretRing = cyl(0.5, 0.1, matTitanium, 44);
  turretRing.position.y = -0.04;
  arm.yaw.add(turret, turretRing);

  arm.shoulder = new THREE.Group();
  arm.shoulder.position.set(0, 0.56, 0);
  arm.yaw.add(arm.shoulder);
  arm.shoulder.add(joint(0.36, 0.98, 'z'));

  const L1 = 3.0;
  const link1 = rounded(0.46, L1, 0.46, 0.13, matHull);
  link1.position.y = L1 / 2 + 0.16;
  arm.shoulder.add(link1);
  // Thermal foil cuff + tie-down collars + routed conduit along upper boom
  const cuff1 = rounded(0.49, 0.72, 0.49, 0.08, matFoil);
  cuff1.position.y = L1 * 0.34;
  const band1a = rounded(0.51, 0.08, 0.51, 0.03, matTitanium);
  band1a.position.y = L1 * 0.22;
  const band1b = band1a.clone();
  band1b.position.y = L1 * 0.68;
  const cable1 = cyl(0.042, L1 * 0.92, matDark, 12);
  cable1.position.set(0.28, L1 / 2 + 0.16, 0.14);
  const cable1b = cyl(0.028, L1 * 0.9, matTitanium, 10);
  cable1b.position.set(0.27, L1 / 2 + 0.16, -0.12);
  arm.shoulder.add(cuff1, band1a, band1b, cable1, cable1b);

  arm.elbow = new THREE.Group();
  arm.elbow.position.y = L1 + 0.3;
  arm.shoulder.add(arm.elbow);
  arm.elbow.add(joint(0.31, 0.88, 'z'));

  const L2 = 2.6;
  const link2 = rounded(0.4, L2, 0.4, 0.11, matHull);
  link2.position.y = L2 / 2 + 0.12;
  const blanket = rounded(0.435, 0.95, 0.435, 0.07, matFoil);
  blanket.position.y = L2 * 0.52;
  const band2a = rounded(0.45, 0.07, 0.45, 0.03, matSteel);
  band2a.position.y = L2 * 0.33;
  const band2b = band2a.clone();
  band2b.position.y = L2 * 0.71;
  const cable2 = cyl(0.035, L2 * 0.9, matDark, 10);
  cable2.position.set(0.24, L2 / 2 + 0.12, 0.11);
  arm.elbow.add(link2, blanket, band2a, band2b, cable2);

  arm.wrist = new THREE.Group();
  arm.wrist.position.y = L2 + 0.26;
  arm.elbow.add(arm.wrist);
  arm.wrist.add(joint(0.25, 0.66, 'z'));

  arm.roll = new THREE.Group();
  arm.roll.position.y = 0.34;
  arm.wrist.add(arm.roll);
  const rollBody = cyl(0.22, 0.48, matSteel, 36);
  rollBody.position.y = 0.2;
  const rollCollar = cyl(0.25, 0.12, matDark, 36);
  rollCollar.position.y = 0.36;
  // Compact wrist-mounted vision camera pod (generic optical sensor)
  const camPod = rounded(0.18, 0.22, 0.22, 0.03, matDark);
  camPod.position.set(0, 0.36, 0.26);
  const camBezel = cyl(0.065, 0.08, matSteel, 24);
  camBezel.position.set(0, 0.48, 0.26);
  const camLens = cyl(0.048, 0.09, matLens, 24);
  camLens.position.set(0, 0.485, 0.26);
  const palm = rounded(0.62, 0.26, 0.36, 0.06, matDark);
  palm.position.y = 0.56;
  arm.roll.add(rollBody, rollCollar, camPod, camBezel, camLens, palm);

  arm.fingerL = new THREE.Group();
  arm.fingerR = new THREE.Group();
  arm.fingerL.position.set(-0.21, 0.68, 0);
  arm.fingerR.position.set(0.21, 0.68, 0);
  for (const f of [arm.fingerL, arm.fingerR]) {
    const dir = f === arm.fingerL ? 1 : -1;
    const bone = rounded(0.11, 0.62, 0.22, 0.03, matSteel);
    bone.position.y = 0.31;
    const pad = rounded(0.065, 0.26, 0.2, 0.02, matDark);
    pad.position.set(dir * 0.065, 0.54, 0);
    f.add(bone, pad);
    arm.roll.add(f);
  }
  return arm;
}

// Generic modular orbital service payload (original geometry, zero resemblance to Cygnus or any third-party craft).
function makeTarget() {
  const t = new THREE.Group();
  const bus = rounded(1.65, 1.15, 1.25, 0.14, matHull);
  const foilSkirt = rounded(1.7, 0.44, 1.3, 0.08, matFoil);
  foilSkirt.position.y = -0.22;
  const collar = rounded(1.72, 0.1, 1.32, 0.03, matTitanium);
  collar.position.y = 0.06;
  // Front radiator / sensor bay details
  const rad = rounded(1.05, 0.42, 0.08, 0.02, matDark);
  rad.position.set(0, 0.28, 0.64);
  const sensorL = cyl(0.08, 0.14, matTitanium, 20);
  sensorL.rotation.x = Math.PI / 2;
  sensorL.position.set(-0.56, 0.28, 0.66);
  const sensorR = sensorL.clone();
  sensorR.position.x = 0.56;
  t.add(bus, foilSkirt, collar, rad, sensorL, sensorR);

  // Twin rectangular photovoltaic solar wings
  for (const s of [-1, 1]) {
    const yoke = cyl(0.045, 0.75, matSteel, 14);
    yoke.rotation.z = Math.PI / 2;
    yoke.position.x = s * 1.12;
    const frame = box(2.36, 0.055, 0.98, matTitanium);
    frame.position.x = s * 2.52;
    const cells = box(2.26, 0.068, 0.9, matPanel);
    cells.position.x = s * 2.52;
    t.add(yoke, frame, cells);
  }

  // Machined grapple pin & target flange on top face
  const stand = cyl(0.24, 0.12, matDark, 28);
  stand.position.y = 0.61;
  const ring = cyl(0.18, 0.05, matSteel, 28);
  ring.position.y = 0.68;
  const pin = cyl(0.045, 0.66, matSteel, 18);
  pin.position.y = 0.96;
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.105, 22, 16), matSteel);
  knob.position.y = 1.3;
  knob.castShadow = knob.receiveShadow = true;
  t.add(stand, ring, pin, knob);
  return t;
}

const arm = makeArm();
const target = makeTarget();
const rig = new THREE.Group();
rig.add(arm.root, target);
scene.add(rig);

// High-contrast orbital lighting: crisp solar key + cool blue Earthshine bounce from below + near-zero ambient.
const sunLight = new THREE.DirectionalLight(0xfff5e6, 4.6);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.near = 25;
sunLight.shadow.camera.far = 90;
sunLight.shadow.camera.left = -12;
sunLight.shadow.camera.right = 12;
sunLight.shadow.camera.top = 12;
sunLight.shadow.camera.bottom = -12;
sunLight.shadow.bias = -0.0005;

const earthBounce = new THREE.DirectionalLight(0x5288df, 1.05);
earthBounce.position.set(0, -18, 4);
const rimLight = new THREE.DirectionalLight(0x8cb8ff, 0.35);
rimLight.position.set(-8, 6, -14);
const ambient = new THREE.HemisphereLight(0x283854, 0x05070b, 0.18);
scene.add(sunLight, sunLight.target, earthBounce, rimLight, ambient);

/* ---------------------------------------------------------------- helpers */

const ease = (t) => t * t * (3 - 2 * t);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const lerp = (a, b, t) => a + (b - a) * t;
const range = (u, a, b) => ease(clamp01((u - a) / (b - a)));
const D = THREE.MathUtils.degToRad;

function setEarth({
  rigSun,
  alt = 0.07,
  sun,
  omega = 0.55,
  yawDeg = 25,
  u = 0,
  exposure = 1.3,
  stars = 0,
  city = 0,
  airglow = 0,
  cloud = 0.5,
  seed = 3.7,
  haze = 1,
  ocean = 1,
  phase = 0,
}) {
  const m = earthMat.uniforms;
  m.uRo.value.set(0, 1 + alt, 0);
  const s = new THREE.Vector3(...sun).normalize();
  m.uSun.value.copy(s);
  const axis = new THREE.Vector3(Math.cos(D(yawDeg)), 0, -Math.sin(D(yawDeg))).normalize();
  const theta = D(omega) * (u + phase);
  const rot = new THREE.Matrix4().makeRotationAxis(axis, -theta);
  m.uEarthInv.value.setFromMatrix4(rot);
  m.uExposure.value = exposure;
  m.uStars.value = stars;
  m.uCity.value = city;
  m.uAirglow.value = airglow;
  m.uCloudAmt.value = cloud;
  m.uSeed.value = seed;
  m.uHaze.value = haze;
  m.uOcean.value = ocean;
  sunLight.position.copy(new THREE.Vector3(...(rigSun ?? sun)).normalize()).multiplyScalar(50);
  sunLight.target.position.set(0, 0, -10);
}

function placeEarthCamera(pitchDeg, yawDeg, rollDeg, fov) {
  camera.fov = fov;
  camera.aspect = ASPECT;
  camera.position.set(0, 0, 0);
  camera.rotation.set(0, 0, 0);
  camera.rotation.order = 'YXZ';
  camera.rotation.y = D(yawDeg);
  camera.rotation.x = D(pitchDeg);
  camera.rotation.z = D(rollDeg);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
}

function showRig(on) {
  arm.root.visible = on;
  target.visible = on;
}

/* ---------------------------------------------------------------- scenes: u is seconds into the shot */

const DAY_SUN = [0.64, 0.48, -0.58];
const lerpPose = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => [k, lerp(a[k], b[k], t)]));
function pose(p) {
  arm.yaw.rotation.y = D(p.yaw);
  arm.shoulder.rotation.z = D(p.sh);
  arm.elbow.rotation.z = D(p.el);
  arm.wrist.rotation.z = D(p.wr);
  arm.roll.rotation.y = D(p.roll);
  arm.fingerL.rotation.z = D(p.grip);
  arm.fingerR.rotation.z = D(-p.grip);
}
const handPointRig = () => rig.worldToLocal(arm.roll.localToWorld(new THREE.Vector3(0, 1.12, 0)));

const SCENES = {
  // 1. Opening orbital horizon: deep black sky above, crisp limb peaking around 60% height to align with hero type & horizon glow.
  earth(u) {
    showRig(false);
    const k = (u + 1) / 7;
    const portrait = ASPECT < 1;
    placeEarthCamera(lerp(portrait ? -16.8 : -17.2, portrait ? -15.8 : -16.2, k), lerp(1.6, -1.6, k), -0.4, portrait ? 40 : 34);
    setEarth({ alt: 0.072, sun: DAY_SUN, omega: 1.05, yawDeg: 36, u, exposure: 1.38, cloud: 0.64, seed: 9.2, haze: 1.15, phase: 42 });
  },

  // 2. Generic orbital manipulator anchored to a foreground deck on the right, sweeping calmly above the tilted Earth limb.
  arm(u) {
    showRig(true);
    target.visible = false;
    const k = (u + 1) / 7;
    const portrait = ASPECT < 1;
    placeEarthCamera(portrait ? -11.5 : -9.8, 5, lerp(-8.5, -6.5, k), portrait ? 52 : 48);
    setEarth({
      alt: 0.07,
      sun: [0.68, 0.44, -0.15],
      omega: 0.9,
      yawDeg: 70,
      u,
      exposure: 1.32,
      cloud: 0.52,
      seed: 9.2,
      phase: 40,
      rigSun: [0.55, 0.48, 0.68],
    });
    const fit = Math.min(1, ASPECT / 1.7);
    rig.scale.setScalar(portrait ? 1.15 : 1.28);
    rig.position.set((portrait ? 2.4 : lerp(6.8, 6.1, ease(k)) * fit), portrait ? -6.3 : -6.6, -11.2);
    rig.rotation.set(D(8), D(-14), D(6));
    pose(lerpPose({ yaw: -10, sh: 16, el: 44, wr: 20, roll: 0, grip: 26 }, { yaw: 8, sh: 28, el: 56, wr: 6, roll: 72, grip: 20 }, ease(k)));
  },

  // 3. Closed-loop orbital capture: generic robotic hand tracks and closes on the modular payload's grapple pin above Earth.
  grasp(u) {
    showRig(true);
    const portrait = ASPECT < 1;
    placeEarthCamera(portrait ? -14.8 : -13.6, 0, 0, portrait ? 52 : 46);
    setEarth({
      alt: 0.07,
      sun: [-0.38, 0.62, -0.48],
      omega: 0.78,
      yawDeg: 10,
      u,
      exposure: 1.35,
      cloud: 0.56,
      seed: 14.5,
      phase: 90,
      rigSun: [-0.52, 0.58, 0.62],
    });
    const fit = Math.min(1, ASPECT / 1.7);
    rig.scale.setScalar(portrait ? 1.05 : 1.48);
    rig.position.set((portrait ? -2.7 : -5.6 * fit), portrait ? -6.4 : -6.8, -11.4);
    rig.rotation.set(D(6), D(10), 0);

    const P0 = { yaw: -10, sh: -10, el: -116, wr: -42, roll: 38, grip: 30 };
    const P1 = { yaw: 0, sh: -46, el: -56, wr: -18, roll: 0, grip: 30 };
    target.visible = true;
    target.rotation.set(D(6), D(-18), D(-22));
    target.scale.setScalar(1);

    // Compute pin position in rig-local space so the gripper closes cleanly onto the grapple pin
    pose({ ...P1, grip: 30 });
    rig.updateMatrixWorld(true);
    const gpRig = handPointRig();
    target.position.set(0, 0, 0);
    target.updateMatrixWorld(true);
    const knobRig = rig.worldToLocal(target.localToWorld(new THREE.Vector3(0, 1.24, 0)));
    const home = gpRig.clone().sub(knobRig);

    const reach = range(u, -1, 3.7);
    const close = range(u, 3.9, 5.0);
    const pull = range(u, 5.4, 8.8);
    const p = lerpPose(P0, P1, reach);
    p.grip = lerp(30, 3, close);
    const back = lerpPose(P1, { yaw: 8, sh: -36, el: -72, wr: -24, roll: 10, grip: 3 }, pull);
    pose(pull > 0 ? { ...back, grip: p.grip } : p);
    rig.updateMatrixWorld(true);
    if (close > 0.5) target.position.copy(handPointRig().sub(knobRig));
    else target.position.copy(home).add(new THREE.Vector3(Math.sin(u * 0.9) * 0.06, Math.cos(u * 0.7) * 0.05, 0));
  },

  // 4. Orbital dawn: thin fiery-orange to electric-blue sunrise horizon, subtle green airglow, starry sky, sparse city hubs below.
  dawn(u) {
    showRig(false);
    const k = (u + 1) / 7;
    const portrait = ASPECT < 1;
    placeEarthCamera(lerp(portrait ? -15.6 : -16.0, portrait ? -14.8 : -15.2, k), lerp(-1.2, 1.4, k), 0, portrait ? 44 : 38);
    setEarth({
      alt: 0.072,
      sun: [0.18, -0.34, -0.92],
      omega: 0.45,
      yawDeg: 22,
      u,
      exposure: 1.65,
      stars: 1.0,
      city: 1.0,
      airglow: 1.0,
      cloud: 0.44,
      seed: 21.3,
      haze: 3.1,
      phase: 34,
    });
  },
};

// The homepage "For space" panel: a calm 15-second uncut 1x take of the orbital grasp simulation.
SCENES.panel = (u) => SCENES.grasp(u * 0.62 - 1);

globalThis['renderFilmFrame'] = (name, u) => {
  SCENES[name](u);
  camera.updateMatrixWorld(true);
  earthMat.uniforms.uCamRot.value.setFromMatrix4(camera.matrixWorld);
  earthMat.uniforms.uTanHalf.value = Math.tan(D(camera.fov) / 2);
  renderer.render(scene, camera);
  return true;
};
globalThis['filmDataUrl'] = (type = 'image/jpeg', quality = 0.96) => canvas.toDataURL(type, quality);
globalThis['filmReady'] = true;
