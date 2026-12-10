/* Room renderer. Draws the room, the time-jump sunbeam, the object morphs, the dim,
   the spotlight and the halos on one WebGL2 canvas, so every frame is drawn by the GPU
   and nothing has to be repainted by the page. GSAP drives the numbers in Room.s.
   If WebGL2 is missing or fails, Room.ok stays false and station.js uses the old layers. */
window.Room = (() => {
const W = 1570, H = 883;
const R = { ok: false, s: { wipe: -0.2, beam: 0, dim: 0, spotA: 0, sx: 0, sy: 0, sw: 10, sh: 10, glow: null, glowA: 0 } };
let gl, cv, progS, progF, quad, tex = {}, slots = [], dirty = true, live = 0, t0 = performance.now();

const VS = `#version 300 es
in vec2 a; uniform vec4 rect; out vec2 sp;
void main(){ sp = rect.xy + a*rect.zw; vec2 c = sp/vec2(${W}.,${H}.)*2.-1.; gl_Position = vec4(c.x,-c.y,0,1); }`;
const P = `float P(vec2 s){ return ((s.x-${W / 2}.)*0.985+(s.y-${H / 2})*0.174)/1700.+.5; }`;
const FS_SPRITE = `#version 300 es
precision highp float; in vec2 sp; out vec4 o;
uniform sampler2D t0,t1,t2,t3; uniform vec4 box; uniform int mode; uniform float wipe, alpha;
${P}
vec4 S(sampler2D t, vec2 u){ return (u.x<0.||u.y<0.||u.x>1.||u.y>1.) ? vec4(0) : texture(t,u); }
void main(){
  vec2 u = (sp-box.xy)/box.zw; float p = P(sp);
  if(mode==0){ o = S(t0,u); return; }
  if(mode==1){ o = S(t0,u)*(1.-smoothstep(wipe-.10,wipe,p)); return; }
  if(mode==2){
    float k = clamp((wipe-.02-p)/.15,0.,1.)*3.;
    vec4 c0=S(t0,u),c1=S(t1,u),c2=S(t2,u),c3=S(t3,u);
    o = k<1. ? mix(c0,c1,k) : k<2. ? mix(c1,c2,k-1.) : mix(c2,c3,k-2.);
    o *= alpha; return;
  }
  /* mode 3: a soft warm halo made from the 1913 frame's outline */
  float a = 0.; vec2 px = 1./box.zw;
  for(int r=1;r<=3;r++) for(int i=0;i<12;i++){
    float an = float(i)*.5236 + float(r)*.26; vec2 d = vec2(cos(an),sin(an))*float(r)*6.*px;
    a += S(t3,u+d).a*(1.25-float(r)*.25);
  }
  a = clamp(a/16.,0.,1.); o = vec4(1.,.80,.42,1.)*a*alpha;
}`;
const FS_FX = `#version 300 es
precision highp float; in vec2 sp; out vec4 o;
uniform float dim, spotA, beam, wipe; uniform vec4 spot;
${P}
float rr(vec2 q, vec2 b, float r){ vec2 d = abs(q)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
void main(){
  float d = rr(sp-(spot.xy+spot.zw*.5), spot.zw*.5, 19.);
  float inside = 1.-smoothstep(-1.5,1.5,d);
  float da = .34*dim*(1.-spotA*inside);
  float ring = (1.-smoothstep(1.8,4.2,abs(d)))*.95 + exp(-max(d,0.)/16.)*.45*step(0.,d);
  ring *= spotA;
  vec3 c = vec3(.094,.063,.031)*da;
  float a = da*(1.-ring) + ring;
  c = c*(1.-ring) + vec3(1.,.84,.48)*ring;
  float p = P(sp);
  float b = exp(-pow((p-(wipe-.012))/.03,2.))*.85 + exp(-pow((p-(wipe-.08))/.07,2.))*.3;
  c += vec3(1.,.9,.68)*b*beam*.6;
  o = vec4(c,a);
}`;

function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
function prog(fs) {
  const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
  return { p, u };
}
function texture(img) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
function size() {
  const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(2, Math.min(2560, Math.round(r.width * dpr))), h = Math.round(w * H / W);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; dirty = true; }
}
function bind(ts) { ts.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); }
function sprite(mode, ts, box, rect, alpha) {
  const { p, u } = progS; gl.useProgram(p); bind(ts);
  ["t0", "t1", "t2", "t3"].forEach((n, i) => gl.uniform1i(u[n], Math.min(i, ts.length - 1)));
  gl.uniform4fv(u.box, box); gl.uniform4fv(u.rect, rect || box); gl.uniform1i(u.mode, mode);
  gl.uniform1f(u.wipe, R.s.wipe); gl.uniform1f(u.alpha, alpha == null ? 1 : alpha);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function draw() {
  const s = R.s; gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(.94, .9, .82, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  const full = [0, 0, W, H];
  sprite(0, [tex.now], full);
  if (s.wipe > -0.1) sprite(1, [tex.old], full);
  for (const sl of slots) sprite(2, sl.t, sl.box);
  if (s.dim > 0.001 || s.beam > 0.001 || s.spotA > 0.001) {
    const { p, u } = progF; gl.useProgram(p);
    gl.uniform4fv(u.rect, full); gl.uniform1f(u.dim, s.dim); gl.uniform1f(u.spotA, s.spotA); gl.uniform1f(u.beam, s.beam); gl.uniform1f(u.wipe, s.wipe);
    gl.uniform4f(u.spot, s.sx, s.sy, s.sw, s.sh); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  const g = slots.find(x => x.n === s.glow);
  if (g && s.glowA > 0.001) {
    const br = .86 + .14 * Math.cos((performance.now() - t0) / 3600 * Math.PI * 2);
    const m = 22, b = g.box;
    sprite(3, g.t, b, [b[0] - m, b[1] - m, b[2] + 2 * m, b[3] + 2 * m], s.glowA * br);
    sprite(2, g.t, b, null, s.glowA);
  }
}
function tick() { size(); if (dirty || live > 0 || (R.s.glow && R.s.glowA > 0)) { draw(); dirty = false; } }

R.init = (stage, now, old, slotImgs) => {
  try {
    cv = document.createElement("canvas"); cv.className = "lay room"; cv.setAttribute("aria-hidden", "true");
    gl = cv.getContext("webgl2", { premultipliedAlpha: true, alpha: false, antialias: false, powerPreference: "default" });
    if (!gl || !window.gsap) return false;
    progS = prog(FS_SPRITE); progF = prog(FS_FX);
    quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    tex.now = texture(now); tex.old = texture(old);
    slots = slotImgs.map(({ n, box, imgs }) => ({ n, box, t: imgs.map(texture) }));
    if (gl.getError() !== gl.NO_ERROR) return false;
    stage.insertBefore(cv, stage.firstChild); size(); draw();
    gsap.ticker.add(tick); window.addEventListener("resize", () => { dirty = true; });
    R.ok = true; return true;
  } catch (e) { console.warn("Room renderer off:", e.message); if (cv) cv.remove(); return false; }
};
/* run a tween on the room's numbers and keep drawing while it runs */
R.to = ({ done, ...vars }) => { live++; return gsap.to(R.s, { ...vars, onComplete() { live--; dirty = true; done && done(); } }); };
R.set = (vars) => { gsap.killTweensOf(R.s); live = 0; Object.assign(R.s, vars); dirty = true; };
R.jump = (past, dur) => {
  R.to({ beam: 1, duration: .4, ease: "sine.out" });
  R.to({ wipe: past ? 1.4 : -0.2, duration: dur, ease: "sine.inOut" });
  R.to({ beam: 0, duration: .5, delay: dur - .35, ease: "sine.in" });
};
/* card focus: dim the room, then either lift an object with a halo or open a spotlight on a wall item */
R.light = (c) => {
  const s = R.s, on = !!(c && (c.obj || c.spot));
  R.to({ dim: on ? 1 : 0, duration: .8, ease: "sine.inOut" });
  const glow = c && c.obj ? c.obj : null;
  if (glow !== s.glow) {
    if (s.glow && s.glowA > 0) R.to({ glowA: 0, duration: .35, ease: "sine.in", done: () => { s.glow = glow; if (glow) R.to({ glowA: 1, duration: .7, ease: "sine.out" }); } });
    else { s.glow = glow; s.glowA = 0; if (glow) R.to({ glowA: 1, duration: .8, ease: "sine.out" }); }
  }
  if (c && c.spot) {
    const [x, y, w, h] = c.spot;
    if (s.spotA < .05) Object.assign(s, { sx: x, sy: y, sw: w, sh: h });
    R.to({ sx: x, sy: y, sw: w, sh: h, duration: .75, ease: "power2.inOut" });
    R.to({ spotA: 1, duration: .7, ease: "sine.out" });
  } else R.to({ spotA: 0, duration: .6, ease: "sine.inOut" });
};
return R;
})();
