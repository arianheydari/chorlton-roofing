"use client";

import { useEffect, useRef } from "react";

// Welsh slate roof behind the desktop hero, drawn with WebGL so every pixel
// is lit. Courses run across the screen with the ridge at the top: each
// course laps over the one below, so every slate's tail sits proud and drops a
// thin shadow on the next. The cursor is a warm copper lamp that rakes the
// riven faces, and the slates near it lift at the tail, as if wind had got
// under them, and spring back. With no cursor over the hero the lamp drifts.
//
// The roof's colour, height, normals and gloss are baked into textures once
// per resize. Each frame is one full-screen draw that only reads those
// textures, plus a tiny texture holding each slate's lift.

const PX = 86; // slate pitch along a course
const G = 72; // gauge: the visible height of a course
const JOINT = 3; // butt joint between neighbouring slates
const REACH = 250; // how far the cursor's pull reaches
const STEP = 1000 / 60; // physics tick, so 120Hz screens move at the same speed
const MAX_PIXELS = 3.5e6; // cap the drawing buffer on very large screens
const INTRO_SPREAD = 900;
const INTRO_SLATE = 700;

type Slate = { cx: number; cy: number; d: number; ph: number; h: number; v: number };

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0., 1.);
}`;

const COMMON = `#version 300 es
precision highp float;
uniform vec2 uDev;
uniform float uScale;
const float PX = ${PX}.;
const float G = ${G}.;
const float JOINT = ${JOINT}.;
const float DEPTH = 12.;
const vec3 KEY = vec3(-.6, -.8, .5); // dim sky light from the upper left

// Position in CSS px, y down, matching the page.
vec2 wallPos() { return vec2(gl_FragCoord.x, uDev.y - gl_FragCoord.y) / uScale; }
vec2 toUV(vec2 p) { vec2 d = p * uScale; return vec2(d.x, uDev.y - d.y) / uDev; }
float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
}
`;

// Pass 1: colour (rgb) and height (a) of the roof at rest, plus which course
// owns each pixel and how glossy it is.
const BAKE_SURFACE = `${COMMON}
layout(location = 0) out vec4 o;
layout(location = 1) out vec4 o2;
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0., a = .5;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= .5;
  }
  return s;
}

// The slate of course k under p. edge is the distance in px to its tail or
// side, positive inside. A slate has no top edge: it runs on up under the
// courses above.
struct Slate { vec3 col; float h; float gloss; float edge; };
Slate slate(vec2 p, float k) {
  float shift = mod(k, 2.) * PX * .5;
  float c = floor((p.x + shift) / PX);
  vec2 id = vec2(c, k);
  float n1 = hash(id + 17.3), n2 = hash(id * 1.7 + 4.1), n3 = hash(id * 2.3 + 9.7), n4 = hash(id * 3.1 + 2.9);
  // x from the slate's centre line, y down from the top of its visible band.
  vec2 q = vec2(p.x + shift - (c + .5) * PX + (n4 - .5) * 2.5, p.y - k * G);

  // Hand-dressed tail: each slate hangs a touch long or short and askew, with
  // a wavy edge and the odd chip knocked out of it.
  float tail = G + (n1 - .5) * 3. + (n2 - .5) * 2.5 * q.x / (PX * .5);
  tail += (fbm(vec2(p.x * .08, k * 7.3 + n3 * 9.)) - .5) * 2.2;
  tail -= smoothstep(.78, .95, noise(vec2(p.x * .11 + n3 * 50., k * 3.1))) * 2.5;
  float hw = PX * .5 - JOINT * .5 + (noise(vec2(q.y * .07, c * 5.3 + k * 1.7)) - .5) * 1.2;
  float dT = tail - q.y, dS = hw - abs(q.x);

  Slate s;
  s.edge = min(dT, dS);

  // Each slate leans out toward its tail, propped on the two courses below.
  float t = q.y / G;
  float h = .5 + .24 * t;
  // Riven face: shallow terraces where a layer has split away, faint ripples
  // along the grain, and grit.
  vec2 u = q + id * vec2(131., 57.);
  float lay = fbm(u * .02) * 3.2;
  float terr = floor(lay) + smoothstep(0., .12, fract(lay));
  float rip = noise(vec2(u.x * .32, u.y * .03));
  float grit = noise(u * 1.4);
  h += terr * .03 + rip * .005 + grit * .004;
  // Dressed edges: a bevelled tail and slightly eased sides.
  float bev = 1. - smoothstep(0., 2.6, dT);
  h -= bev * .09 + (1. - smoothstep(0., 1.4, dS)) * .04;
  s.h = h;

  // Blue-grey, with the odd blue-heather or sea-green slate.
  vec3 col = mix(vec3(.21, .25, .33), vec3(.3, .36, .46), n2);
  if (n1 < .1) col = mix(col, vec3(.29, .29, .41), .7);
  else if (n1 > .9) col = mix(col, vec3(.24, .31, .36), .6);
  col *= .86 + .28 * fbm(u * .025 + 3.);
  col *= .95 + floor(lay) * .03;
  // Rain streaks down the slate; damp and grime where the course above laps
  // over it; tails dry a little paler.
  col *= 1. + (smoothstep(.55, .9, noise(vec2(u.x * .06, u.y * .012))) - .3) * .08;
  col *= mix(.72, 1., smoothstep(0., G * .35, q.y)) * (1. + t * .06);
  // Rare pale lichen rosettes and rust spots from iron pyrite.
  float lich = smoothstep(.8, .86, noise(u * .09 + n4 * 40.) + (fbm(u * .5) - .5) * .25) * step(.88, n3);
  col = mix(col, vec3(.5, .52, .44), lich * .4);
  float rust = smoothstep(.9, .97, noise(u * .55 + n2 * 70.)) * step(.75, n4);
  col = mix(col, vec3(.42, .22, .1), rust * .7);
  col *= .93 + grit * .14;
  // The freshly dressed edge reads paler than the weathered face.
  col = mix(col, col * 1.35 + .03, bev * .6);
  s.col = col;
  s.gloss = clamp(.55 + (n3 - .5) * .3 + rip * .15 - lich * .5 - bev * .2, 0., 1.);
  return s;
}

void main() {
  vec2 p = wallPos();
  float r = floor(p.y / G);
  // Composite front to back: the course above laps over this one, which laps
  // over the one below, which shows through this course's joints.
  vec3 col = vec3(0);
  float h = 0., gloss = 0., owner = 3., T = 1.;
  for (int i = 0; i < 4; i++) {
    Slate s = slate(p, r - 1. + float(i));
    float cov = clamp(s.edge * uScale + .5, 0., 1.);
    if (cov <= 0.) continue;
    if (owner > 2.5 && cov >= .5) owner = float(i);
    col += T * cov * s.col;
    h += T * cov * s.h;
    gloss += T * cov * s.gloss;
    T *= 1. - cov;
    if (T < .002) break;
  }
  col += T * vec3(.02, .018, .016);
  o = vec4(col, h);
  o2 = vec4(owner / 3., gloss, 0., 1.);
}`;

// Pass 2: surface normal (rgb) and ambient occlusion with the key light's shadow (a).
const BAKE_NORMALS = `${COMMON}
out vec4 o;
uniform sampler2D uA;
float hgt(vec2 p) { return texture(uA, toUV(p)).a; }
void main() {
  vec2 p = wallPos();
  float e = max(1. / uScale, .75);
  float h = hgt(p);
  float hx = (hgt(p + vec2(e, 0)) - hgt(p - vec2(e, 0))) * DEPTH / (2. * e);
  float hy = (hgt(p + vec2(0, e)) - hgt(p - vec2(0, e))) * DEPTH / (2. * e);
  vec3 n = normalize(vec3(-hx, -hy, 1.));

  float occ = 0.;
  for (int i = 0; i < 8; i++) {
    vec2 dir = vec2(cos(float(i) * .785), sin(float(i) * .785));
    occ += max(hgt(p + dir * 3.) - h, 0.) + max(hgt(p + dir * 7.) - h, 0.) * .6;
  }
  float ao = clamp(1. - occ * .3, .15, 1.);

  vec2 kd = normalize(KEY.xy);
  float rise = KEY.z / length(KEY.xy);
  float sh = 0.;
  for (int i = 1; i <= 8; i++) {
    float s = float(i) * 1.5;
    sh = max(sh, clamp((hgt(p + kd * s) - h) * DEPTH - s * rise, 0., 1.));
  }
  o = vec4(n * .5 + .5, ao * (1. - sh * .75));
}`;

// Every frame: place lifted slates, then light everything with the lamp.
const FRAME = `${COMMON}
out vec4 o;
uniform sampler2D uA;
uniform sampler2D uB;
uniform sampler2D uC;
uniform highp sampler2D uData;
uniform vec3 uLight; // x, y, strength
uniform vec4 uActive; // box around moving slates
uniform float uIntro;
const float REACH = ${REACH}.;
const float LZ = 150.;
const vec3 LAMP = vec3(1., .6, .34);

// Per slate: (offset x, offset y, stretch, rotation) then (lift, intro progress).
vec4 slate(float c, float r, int k) { return texelFetch(uData, ivec2(int(c + 1.) * 2 + k, int(r + 1.)), 0); }
// Top centre of a slate's visible band: the hinge it lifts about.
vec2 anchor(float c, float r) { return vec2((c + .5) * PX - mod(r, 2.) * PX * .5, r * G); }
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
float ownerRow(vec2 s) { return floor(s.y / G) + floor(texture(uC, toUV(s)).r * 3. + .5) - 1.; }

void main() {
  vec2 p = wallPos();
  vec2 src = p;
  float z = 0., slope = 0., alpha = 1., shadow = 0.;
  bool hole = false;

  if (uIntro > 0. || all(greaterThan(p, uActive.xy)) && all(lessThan(p, uActive.zw))) {
    float r0 = floor(p.y / G), best = -1e9;
    for (int dr = -1; dr <= 1; dr++) {
      float r = r0 + float(dr);
      float c0 = floor((p.x + mod(r, 2.) * PX * .5) / PX);
      for (int dc = -1; dc <= 1; dc++) {
        float c = c0 + float(dc);
        vec4 a = slate(c, r, 0), b = slate(c, r, 1);
        if (a.z < .01 || b.y <= 0.) continue;
        // Higher courses lap over lower ones, whatever their lift.
        float score = -r * 100. + b.x;
        if (score <= best) continue;
        vec2 q = rot(-a.w) * (p - anchor(c, r) - a.xy) / vec2(1. + (a.z - 1.) * .3, a.z);
        if (abs(q.x) > PX * .5 || q.y < -G * 1.3 || q.y > G + 8.) continue;
        vec2 s = anchor(c, r) + q;
        // The baked roof says whether this spot really is this slate, so
        // joints, chipped tails and the course below don't ride along with it.
        if (abs(ownerRow(s) - r) > .5) continue;
        best = score;
        src = s;
        alpha = b.y;
        // Hinged at its head, so the tail lifts most and the face tips up.
        float lift = max(b.x, 0.);
        z = lift * (.55 + .45 * clamp(q.y / G, 0., 1.));
        slope = lift * .45 / G;
      }
    }
    hole = best < -1e8;
    // Shadows cast by slates lifted higher than this surface.
    for (int dr = -2; dr <= 1; dr++) {
      float r = r0 + float(dr);
      float c0 = floor((p.x + mod(r, 2.) * PX * .5) / PX);
      for (int dc = -1; dc <= 1; dc++) {
        float c = c0 + float(dc);
        vec4 a = slate(c, r, 0), b = slate(c, r, 1);
        if (a.z < .01 || b.x < .02) continue;
        vec2 anc = anchor(c, r);
        vec2 away = normalize(anc + vec2(0, G * .5) - uLight.xy + .001);
        vec2 q = rot(-a.w) * (p - anc - a.xy - away * b.x * 10. - vec2(0, b.x * 7.)) / vec2(1. + (a.z - 1.) * .3, a.z);
        float zc = b.x * (.55 + .45 * clamp(q.y / G, 0., 1.));
        if (zc < z + .03) continue;
        float sd = sdBox(q - vec2(0, G * .5), vec2(PX * .5 - JOINT * .5, G * .5), 2.);
        shadow = max(shadow, (1. - smoothstep(-4., 5. + b.x * 14., sd)) * min(zc - z, 1.) * .75 * b.y);
      }
    }
  }

  vec4 A = texture(uA, toUV(src));
  vec4 B = texture(uB, toUV(src));
  float gloss = texture(uC, toUV(src)).g;
  vec3 alb = pow(A.rgb, vec3(2.2));
  vec3 n = normalize(B.xyz * 2. - 1.);
  n = normalize(vec3(n.xy / n.z - vec2(0., slope * 2.2 * DEPTH), 1.));
  float ao = B.w;
  float pz = (A.a + z * 2.2) * DEPTH;

  vec3 col = alb * (.035 + .3 * max(dot(n, normalize(KEY)), 0.) * vec3(.78, .86, 1.)) * ao;
  col += vec3(.6, .75, 1.) * .009 * gloss * ao;

  vec3 lv = vec3(uLight.xy, LZ) - vec3(p, pz);
  float dist = length(lv);
  vec3 l = lv / dist;
  float att = uLight.z * pow(1. / (1. + dist * dist / (REACH * REACH)), 1.5);
  float lit = 1.;
  float flat2 = length(uLight.xy - p);
  if (z < .01 && flat2 < REACH * 2.5) {
    // Short march toward the lamp: each tail shades the slate just below it.
    vec2 dir = (uLight.xy - p) / max(flat2, 1.);
    float rise = (LZ - pz) / max(flat2, 1.);
    for (int i = 1; i <= 6; i++) {
      float s = float(i) * 2.;
      lit = min(lit, 1. - clamp((texture(uA, toUV(p + dir * s)).a * DEPTH - pz - s * rise) * .5, 0., 1.));
    }
  }
  float diff = max(dot(n, l), 0.);
  // Slate has a satin sheen: a tight, Fresnel-weighted highlight whose
  // sharpness follows the baked gloss, so the lamp glints off the riven face.
  vec3 hv = normalize(l + vec3(0, 0, 1));
  float pw = mix(16., 110., gloss);
  float fres = .04 + .96 * pow(1. - max(dot(l, hv), 0.), 5.);
  float spec = pow(max(dot(n, hv), 0.), pw) * (pw + 8.) / 25.1 * fres;
  col += (alb * diff + spec * 1.4) * LAMP * 5. * att * max(lit, .1) * mix(.5, 1., ao);
  col *= 1. - shadow;

  // Under the slates: dark felt and timber battens, seen while the roof goes on.
  float batten = smoothstep(.5, .53, fract(p.y / G)) - smoothstep(.75, .78, fract(p.y / G));
  vec3 bed = mix(vec3(.006, .006, .007), vec3(.016, .011, .008), batten) * (1. + att * 2.);
  col = hole ? bed : mix(bed, col, alpha);
  col = 1. - exp(-col * 1.7);
  o = vec4(pow(col, vec3(1. / 2.2)), 1.);
}`;

export function SlateRoof({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl2", { antialias: false, depth: false, stencil: false, alpha: false });
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The riven face is only a fraction of a pixel deep; 8-bit height bands
    // into visible contour lines once it becomes normals, so bake height as
    // half-float where the GPU can render to it.
    const hdr = !!gl.getExtension("EXT_color_buffer_float");

    const surface = program(gl, BAKE_SURFACE);
    const normals = program(gl, BAKE_NORMALS);
    const frame = program(gl, FRAME);
    const texA = gl.createTexture()!;
    const texB = gl.createTexture()!;
    const texC = gl.createTexture()!;
    const dataTex = gl.createTexture()!;
    const fbo = gl.createFramebuffer()!;
    gl.bindVertexArray(gl.createVertexArray());

    let w = 0;
    let h = 0;
    let scale = 1;
    let slates: Slate[] = [];
    let data = new Float32Array(0);
    let rows = 0;
    let cols = 0;
    let raf = 0;
    let last = 0;
    let acc = 0;
    let introStart = 0;
    let introDone = still;
    // Smoothed lamp position and strength (1 = cursor, lower = drifting).
    let mx = 0;
    let my = 0;
    let energy = still ? 0.5 : 0;
    const pointer = { x: 0, y: 0, on: false };

    const target = (tex: WebGLTexture, half: boolean) => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      if (half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, canvas.width, canvas.height, 0, gl.RGBA, gl.HALF_FLOAT, null);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      scale = Math.min(devicePixelRatio, 2, Math.sqrt(MAX_PIXELS / (w * h)));
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      if (!mx) {
        mx = w * 0.72;
        my = h * 0.35;
      }

      cols = Math.ceil(w / PX) + 3;
      rows = Math.ceil(h / G) + 3;
      slates = [];
      for (let r = -1; r < rows - 1; r++) {
        for (let c = -1; c < cols - 1; c++) {
          const cy = r * G + G / 2;
          slates.push({
            cx: (c + 0.5) * PX - (r & 1) * (PX / 2),
            cy,
            // Slaters work up from the eaves, so the bottom course goes on first.
            d: (1 - cy / h) * INTRO_SPREAD + hash(c, r) * 250,
            ph: hash(r, c) * 6.283,
            h: 0,
            v: 0,
          });
        }
      }
      data = new Float32Array(cols * 2 * rows * 4);
      gl.bindTexture(gl.TEXTURE_2D, dataTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, cols * 2, rows, 0, gl.RGBA, gl.FLOAT, null);

      // Bake the roof at rest.
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      target(texA, hdr);
      target(texB, false);
      target(texC, false);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texA, 0);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, texC, 0);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
      select(surface);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texB, 0);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, null, 0);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
      select(normals);
      bindTex(normals, "uA", texA, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (introDone) draw(performance.now());
    };

    const select = (prog: WebGLProgram) => {
      gl.useProgram(prog);
      gl.uniform2f(gl.getUniformLocation(prog, "uDev"), canvas.width, canvas.height);
      gl.uniform1f(gl.getUniformLocation(prog, "uScale"), scale);
    };
    const bindTex = (prog: WebGLProgram, name: string, tex: WebGLTexture, unit: number) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(gl.getUniformLocation(prog, name), unit);
    };

    const simulate = (tx: number, ty: number, et: number) => {
      mx += (tx - mx) * 0.14;
      my += (ty - my) * 0.14;
      energy += (et - energy) * 0.05;
      for (const s of slates) {
        const dx = s.cx - mx;
        const dy = s.cy - my;
        const d2 = dx * dx + dy * dy;
        let goal = 0;
        if (d2 < REACH * REACH) {
          const k = 1 - Math.sqrt(d2) / REACH;
          goal = k * k * (3 - 2 * k) * energy;
        }
        // Light and springy: a slate overshoots a touch, then settles.
        s.v = (s.v + (goal - s.h) * 0.1) * 0.8;
        s.h += s.v;
      }
    };

    const draw = (now: number) => {
      let x0 = Infinity;
      let y0 = Infinity;
      let x1 = -Infinity;
      let y1 = -Infinity;
      let pending = false;
      slates.forEach((s, i) => {
        const t = introDone ? 1 : Math.min(Math.max((now - introStart - s.d) / INTRO_SLATE, 0), 1);
        if (t < 1) pending = true;
        const p = 1 - (1 - t) ** 3;
        const dx = s.cx - mx;
        const dy = s.cy - my;
        const dist = Math.max(Math.hypot(dx, dy), 1);
        const lift = Math.max(s.h, 0);
        // Tail swings out toward the viewer (drawn as a stretch about the
        // hinge), leans toward the lamp and flutters a little in the wind.
        // While the roof goes on, each slate slides down into its course.
        const j = i * 8;
        data[j] = (-dx / dist) * lift * 1.5;
        data[j + 1] = -(1 - p) * 24;
        data[j + 2] = 1 + lift * 0.09 + (1 - p) * 0.1;
        data[j + 3] = (-dx / REACH) * s.h * 0.05 + Math.sin(now * 0.009 + s.ph) * lift * 0.018;
        data[j + 4] = s.h;
        data[j + 5] = p;
        if (Math.abs(s.h) > 0.002 || Math.abs(s.v) > 0.002) {
          x0 = Math.min(x0, s.cx - PX * 1.4);
          y0 = Math.min(y0, s.cy - G * 1.8);
          x1 = Math.max(x1, s.cx + PX * 1.4);
          y1 = Math.max(y1, s.cy + G * 1.5);
        }
      });
      introDone = !pending;

      gl.bindTexture(gl.TEXTURE_2D, dataTex);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols * 2, rows, gl.RGBA, gl.FLOAT, data);
      gl.viewport(0, 0, canvas.width, canvas.height);
      select(frame);
      bindTex(frame, "uA", texA, 0);
      bindTex(frame, "uB", texB, 1);
      bindTex(frame, "uC", texC, 2);
      bindTex(frame, "uData", dataTex, 3);
      gl.uniform3f(gl.getUniformLocation(frame, "uLight"), mx, my, energy);
      gl.uniform4f(gl.getUniformLocation(frame, "uActive"), x0, y0, x1, y1);
      gl.uniform1f(gl.getUniformLocation(frame, "uIntro"), pending ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      if (!introStart) introStart = now;
      acc += Math.min(now - (last || now), 100);
      last = now;

      const rect = canvas.getBoundingClientRect();
      const x = pointer.x - rect.left;
      const y = pointer.y - rect.top;
      const inside = pointer.on && x >= 0 && y >= 0 && x <= w && y <= h;
      const t = now / 1000;
      const tx = inside ? x : w * (0.7 + 0.18 * Math.sin(t * 0.21));
      const ty = inside ? y : h * (0.38 + 0.24 * Math.sin(t * 0.29 + 1.3));
      const et = inside ? 1 : introDone ? 0.5 : 0.25;

      while (acc >= STEP) {
        acc -= STEP;
        simulate(tx, ty, et);
      }
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.on = true;
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) pointer.on = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (still) return () => ro.disconnect();

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerout", onOut);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}

// Stable 0..1 noise per grid cell.
function hash(a: number, b: number) {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function program(gl: WebGL2RenderingContext, frag: string) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  return prog;
}
