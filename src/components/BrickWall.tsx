"use client";

import { useEffect, useRef } from "react";

// Copper-clay brick wall behind the desktop hero, drawn with WebGL so every
// pixel is lit. The cursor is a warm lamp: it rakes across the brick texture,
// casts shadows into the mortar, and the bricks nearest it lift toward it and
// spring back. With no cursor over the hero the lamp drifts by itself.
//
// The wall's colour, height and normals are baked into textures once per
// resize. Each frame is one full-screen draw that only reads those textures,
// plus a tiny texture holding each brick's lift.

const W = 112; // brick width
const H = 36; // brick height
const GAP = 8; // mortar joint
const PX = W + GAP;
const PY = H + GAP;
const REACH = 250; // how far the cursor's pull reaches
const STEP = 1000 / 60; // physics tick, so 120Hz screens move at the same speed
const MAX_PIXELS = 3.5e6; // cap the drawing buffer on very large screens
const INTRO_SPREAD = 900;
const INTRO_BRICK = 700;

type Brick = { cx: number; cy: number; d: number; h: number; v: number };

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0., 1.);
}`;

const COMMON = `#version 300 es
precision highp float;
uniform vec2 uDev;
uniform float uScale;
out vec4 o;
const float W = ${W}.;
const float H = ${H}.;
const float GAP = ${GAP}.;
const float PX = ${PX}.;
const float PY = ${PY}.;
const float RAD = 2.5;
const float DEPTH = 7.;
const vec3 KEY = vec3(-.6, -.8, .5); // dim light from the upper left

// Position in CSS px, y down, matching the page.
vec2 wallPos() { return vec2(gl_FragCoord.x, uDev.y - gl_FragCoord.y) / uScale; }
vec2 toUV(vec2 p) { vec2 d = p * uScale; return vec2(d.x, uDev.y - d.y) / uDev; }
float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
}
`;

// Pass 1: colour (rgb) and height (a) of the wall at rest.
const BAKE_SURFACE = `${COMMON}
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
void main() {
  vec2 p = wallPos();
  float r = floor(p.y / PY);
  float shift = mod(r, 2.) * PX * .5;
  float c = floor((p.x + shift) / PX);
  vec2 local = vec2(p.x + shift - c * PX, p.y - r * PY) - GAP * .5;
  vec2 id = vec2(c, r);
  float n1 = hash(id + 17.3), n2 = hash(id * 1.7 + 4.1), n3 = hash(id * 2.3 + 9.7);

  // Slightly wavy outline, a few bigger chips out of the edges, rounded arris.
  float d = sdBox(local - vec2(W, H) * .5, vec2(W, H) * .5, RAD) + (fbm(p * .12 + n1 * 40.) - .5) * 2.4;
  d += smoothstep(.74, .95, fbm(p * .07 + n2 * 60.)) * 5.;
  float t = clamp(-d / 5.5, 0., 1.);
  float face = sqrt(1. - (1. - t) * (1. - t));
  float mask = smoothstep(-.5, .8, -d);

  // Face: gentle warp, fine grain, pockmarks and pores.
  float warp = fbm(p * .045 + n2 * 20.);
  float grain = noise(p * 1.1 + n3 * 30.);
  float pit = smoothstep(.74, .9, fbm(p * .3 + n1 * 70.));
  float pore = smoothstep(.83, .96, noise(p * 1.2 + n2 * 11.));
  float top = .66 + warp * .32 + grain * .025 - pit * .38 - pore * .16;
  // Mortar: sandy and set back from the face.
  float mortar = .02 + noise(p * 2.1) * .06 + fbm(p * .28) * .08;
  float height = mix(mortar, top, face);

  // Copper-red clay: per-brick tone, a few over-burnt bricks, kiln-flashed
  // ends, mottling, iron spots and pale sand.
  vec3 col = mix(vec3(.40, .17, .08), vec3(.74, .39, .19), n2);
  if (n1 < .1) col = vec3(.22, .1, .055);
  col *= .72 + .5 * fbm(p * .035 + n3 * 9.);
  float end = n3 > .5 ? local.x / W : 1. - local.x / W;
  col *= 1. - smoothstep(.55, 1., end) * .4 * fract(n3 * 7.);
  col = mix(col, col * .4, smoothstep(.62, .9, noise(p * .7 + n2 * 50.)) * .6);
  col = mix(col, vec3(.8, .64, .48), smoothstep(.84, .97, noise(p * 1.7 + n1 * 90.)) * .45);
  col *= .88 + grain * .24;
  col = mix(col, col * .55, pit * .8);
  vec3 mcol = vec3(.3, .28, .25) * (.65 + noise(p * 2.4) * .5 + fbm(p * .3) * .25);
  o = vec4(mix(mcol, col, mask), height);
}`;

// Pass 2: surface normal (rgb) and ambient occlusion with the key light's shadow (a).
const BAKE_NORMALS = `${COMMON}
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

// Every frame: place lifted bricks, then light everything with the lamp.
const FRAME = `${COMMON}
uniform sampler2D uA;
uniform sampler2D uB;
uniform highp sampler2D uData;
uniform vec3 uLight; // x, y, strength
uniform vec4 uActive; // box around moving bricks
uniform float uIntro;
const float REACH = ${REACH}.;
const float LZ = 150.;

// Per brick: (offset x, offset y, scale, rotation) then (lift, intro progress).
vec4 brick(float c, float r, int k) { return texelFetch(uData, ivec2(int(c + 1.) * 2 + k, int(r + 1.)), 0); }
vec2 centre(float c, float r) { return vec2(c * PX - mod(r, 2.) * PX * .5, r * PY) + GAP * .5 + vec2(W, H) * .5; }

void main() {
  vec2 p = wallPos();
  vec2 src = p;
  float z = 0., alpha = 1., shadow = 0.;
  bool socket = false;

  if (uIntro > 0. || all(greaterThan(p, uActive.xy)) && all(lessThan(p, uActive.zw))) {
    float r0 = floor(p.y / PY), top = -1e3;
    bool found = false;
    for (int dr = -1; dr <= 1; dr++) {
      float r = r0 + float(dr);
      float c0 = floor((p.x + mod(r, 2.) * PX * .5) / PX);
      for (int dc = -1; dc <= 1; dc++) {
        float c = c0 + float(dc);
        vec4 a = brick(c, r, 0), b = brick(c, r, 1);
        if (a.z < .01 || b.y <= 0.) continue;
        vec2 ctr = centre(c, r);
        vec2 q = (mat2(cos(a.w), -sin(a.w), sin(a.w), cos(a.w)) * (p - ctr - a.xy)) / a.z;
        if (b.x > top && sdBox(q, vec2(W, H) * .5, RAD) < 0.) {
          top = b.x;
          src = ctr + q;
          z = max(b.x, 0.);
          alpha = b.y;
          found = true;
        }
      }
    }
    socket = !found;
    // Shadows cast by bricks lifted higher than this surface.
    for (int dr = -1; dr <= 1; dr++) {
      float r = r0 + float(dr);
      float c0 = floor((p.x + mod(r, 2.) * PX * .5) / PX);
      for (int dc = -1; dc <= 1; dc++) {
        float c = c0 + float(dc);
        vec4 a = brick(c, r, 0), b = brick(c, r, 1);
        if (a.z < .01 || b.x < z + .03) continue;
        vec2 ctr = centre(c, r);
        vec2 away = normalize(ctr - uLight.xy + .001);
        float sd = sdBox((p - ctr - away * b.x * 12. - vec2(0, b.x * 4.)) / a.z, vec2(W, H) * .5, RAD);
        shadow = max(shadow, (1. - smoothstep(-3., 4. + b.x * 12., sd)) * min(b.x - z, 1.) * .8 * b.y);
      }
    }
  }

  vec4 A = texture(uA, toUV(src));
  vec4 B = texture(uB, toUV(src));
  vec3 alb = pow(A.rgb, vec3(2.2));
  vec3 n = normalize(B.xyz * 2. - 1.);
  float ao = B.w;
  float pz = (A.a + z * 2.2) * DEPTH;

  vec3 col = alb * (.03 + .32 * max(dot(n, normalize(KEY)), 0.) * vec3(.82, .88, 1.)) * ao;

  vec3 lv = vec3(uLight.xy, LZ) - vec3(p, pz);
  float dist = length(lv);
  vec3 l = lv / dist;
  float att = uLight.z * pow(1. / (1. + dist * dist / (REACH * REACH)), 1.5);
  float lit = 1.;
  float flat2 = length(uLight.xy - p);
  if (z < .01 && flat2 < REACH * 2.5) {
    // Short march toward the lamp: brick edges shade the mortar beside them.
    vec2 dir = (uLight.xy - p) / max(flat2, 1.);
    float rise = (LZ - pz) / max(flat2, 1.);
    for (int i = 1; i <= 6; i++) {
      float s = float(i) * 2.;
      lit = min(lit, 1. - clamp((texture(uA, toUV(p + dir * s)).a * DEPTH - pz - s * rise) * .5, 0., 1.));
    }
  }
  float diff = max(dot(n, l), 0.);
  float spec = pow(max(dot(n, normalize(l + vec3(0, 0, 1))), 0.), 28.) * .12;
  col += (alb * diff + spec) * vec3(1., .6, .34) * 3. * att * max(lit, .12) * mix(.55, 1., ao);
  col *= 1. - shadow;

  vec3 bed = vec3(.006, .005, .004) + vec3(1., .6, .34) * att * .015;
  col = socket ? bed : mix(bed, col, alpha);
  col = 1. - exp(-col * 1.7);
  o = vec4(pow(col, vec3(1. / 2.2)), 1.);
}`;

export function BrickWall({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl2", { antialias: false, depth: false, stencil: false, alpha: false });
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const surface = program(gl, BAKE_SURFACE);
    const normals = program(gl, BAKE_NORMALS);
    const frame = program(gl, FRAME);
    const texA = gl.createTexture()!;
    const texB = gl.createTexture()!;
    const dataTex = gl.createTexture()!;
    const fbo = gl.createFramebuffer()!;
    gl.bindVertexArray(gl.createVertexArray());

    let w = 0;
    let h = 0;
    let scale = 1;
    let cols = 0;
    let bricks: Brick[] = [];
    let data = new Float32Array(0);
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
      const rows = Math.ceil(h / PY) + 3;
      bricks = [];
      for (let r = -1; r < rows - 1; r++) {
        for (let c = -1; c < cols - 1; c++) {
          const cy = r * PY + GAP / 2 + H / 2;
          bricks.push({
            cx: c * PX - (r & 1) * (PX / 2) + GAP / 2 + W / 2,
            cy,
            d: (1 - cy / h) * INTRO_SPREAD + hash(c, r) * 250,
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

      // Bake the wall at rest.
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      for (const [tex, prog] of [
        [texA, surface],
        [texB, normals],
      ] as const) {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        select(prog);
        bindTex(prog, "uA", texA, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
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
      for (const b of bricks) {
        const dx = b.cx - mx;
        const dy = b.cy - my;
        const d2 = dx * dx + dy * dy;
        let target = 0;
        if (d2 < REACH * REACH) {
          const k = 1 - Math.sqrt(d2) / REACH;
          target = k * k * (3 - 2 * k) * energy;
        }
        // Springy: overshoots a touch, then settles.
        b.v = (b.v + (target - b.h) * 0.12) * 0.78;
        b.h += b.v;
      }
    };

    const draw = (now: number) => {
      let x0 = Infinity;
      let y0 = Infinity;
      let x1 = -Infinity;
      let y1 = -Infinity;
      let pending = false;
      bricks.forEach((b, i) => {
        const t = introDone ? 1 : Math.min(Math.max((now - introStart - b.d) / INTRO_BRICK, 0), 1);
        if (t < 1) pending = true;
        const p = 1 - (1 - t) ** 3;
        const dx = b.cx - mx;
        const dy = b.cy - my;
        const dist = Math.max(Math.hypot(dx, dy), 1);
        const lift = Math.max(b.h, 0);
        // Brick rises toward the viewer, leans a little and is pulled toward the lamp.
        const j = ((i / cols) | 0) * cols * 8 + (i % cols) * 8;
        data[j] = (-dx / dist) * lift * 4;
        data[j + 1] = (-dy / dist) * lift * 4 - lift * 3 - (1 - p) * 18;
        data[j + 2] = 1 + b.h * 0.07 + (1 - p) * 0.25;
        data[j + 3] = (-dx / REACH) * b.h * 0.06;
        data[j + 4] = b.h;
        data[j + 5] = p;
        if (Math.abs(b.h) > 0.002 || Math.abs(b.v) > 0.002) {
          x0 = Math.min(x0, b.cx - W);
          y0 = Math.min(y0, b.cy - H * 2);
          x1 = Math.max(x1, b.cx + W);
          y1 = Math.max(y1, b.cy + H * 2);
        }
      });
      introDone = !pending;

      gl.bindTexture(gl.TEXTURE_2D, dataTex);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols * 2, data.length / (cols * 8), gl.RGBA, gl.FLOAT, data);
      gl.viewport(0, 0, canvas.width, canvas.height);
      select(frame);
      bindTex(frame, "uA", texA, 0);
      bindTex(frame, "uB", texB, 1);
      bindTex(frame, "uData", dataTex, 2);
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
