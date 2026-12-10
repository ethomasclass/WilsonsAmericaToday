/* Station engine. station.html?s=<id> plays one station from LAB (data.js):
   phone notification, sunbeam time jump to 1913, context cards, back to today,
   decision 1 on the phone, decision 2 on the case file, then a receipt line.
   The finale (finale: true) swaps the two decisions for a form check and a museum label. */
{
const $ = id => document.getElementById(id);
const P = new URLSearchParams(location.search);
const D = LAB.stations.find(s => s.id === P.get("s")) || LAB.stations[0];
const st = $("st"), hand = $("hand"), card = $("card"), label = $("label");
document.title = `${D.n}. ${D.name} · ${LAB.title}`;
st.style.setProperty("--c", D.color);
const base = `assets/${D.id}/`;
$("nowbg").src = base + "now-room.jpg"; $("nowbg").alt = D.roomNow;
$("oldbg").src = base + "old-room.jpg"; $("oldbg").alt = D.roomOld;

/* object slots, four frames each: 0 today, 1 and 2 in between, 3 is 1913 */
const S = {};
for (const [n, [x, y, w, h]] of Object.entries(SLOTS[D.id])) {
  const d = document.createElement("div"); d.className = "slot";
  d.style.cssText = `left:${x / 15.7}%;top:${y / 8.83}%;width:${w / 15.7}%;height:${h / 8.83}%`;
  const halo = document.createElement("img"); halo.className = "halo"; halo.src = base + n + "3.png"; halo.alt = ""; d.appendChild(halo);
  const fr = [0, 1, 2, 3].map(f => { const i = document.createElement("img"); i.src = base + n + f + ".png"; i.alt = ""; d.appendChild(i); return i; });
  $("slots").appendChild(d); S[n] = { el: d, fr, box: [x, y, w, h], cx: (x + w / 2) / 1570, f: 0 }; fr[0].classList.add("on");
}
function setF(n, f, hop) {
  const s = S[n]; s.f = f; s.fr.forEach((i, k) => i.classList.toggle("on", k === f));
  if (hop) { s.el.classList.remove("hop"); void s.el.offsetWidth; s.el.classList.add("hop"); }
}
let T = []; const later = (f, ms) => T.push(setTimeout(f, ms)); const clear = () => { T.forEach(clearTimeout); T = []; };
function setView(v) { for (const x of ["lock", "app"]) $(x).classList.toggle("on", x === v); }
const hit = cx => 2800 * ((.5 + (cx - .5) * .91 + .2) / 1.6) - 260;   /* when the beam reaches an object, in ms */

/* notification */
$("nico").textContent = D.icon; $("napp").textContent = D.notify.app + " · now"; $("ntext").textContent = D.notify.text;
$("note").setAttribute("aria-label", "Open the " + D.notify.app + " notification: " + D.notify.text);

/* cards */
let ci = 0;
const wait = ms => new Promise(r => later(r, ms));
function light(c) {
  if (Room.ok) return Room.light(c);
  for (const n in S) S[n].el.classList.toggle("glow", !!c && n === c.obj);
  $("dim").classList.toggle("on", !!(c && c.obj));
  const sp = $("spot");
  if (c && c.spot) { const [x, y, w, h] = c.spot; Object.assign(sp.style, { left: x / 15.7 + "%", top: y / 8.83 + "%", width: w / 15.7 + "%", height: h / 8.83 + "%" }); sp.classList.add("on"); }
  else sp.classList.remove("on");
}
const isLow = c => !!(c && c.spot && c.spot[1] + c.spot[3] / 2 < 450);
function cardHTML() {
  const c = D.cards[ci];
  return `<div class="cin"><p class="yr">${c.yr}</p><h2>${c.h}</h2><p>${c.p}</p><div class="row"><div class="dots" aria-label="Card ${ci + 1} of ${D.cards.length}">${D.cards.map((_, k) => `<i class="${k === ci ? "on" : ""}"></i>`).join("")}</div><div><button class="btn" id="prev" ${ci ? "" : "hidden"}>Back</button> <button class="btn" id="next">${ci < D.cards.length - 1 ? "Next" : "Back to today"}</button></div></div></div>`;
}
function wire() {
  $("next").onclick = () => { if (ci < D.cards.length - 1) go(ci + 1); else toToday(); };
  $("prev").onclick = () => go(ci - 1);
  $("next").focus({ preventScroll: true });
}
let busy = false;
async function go(k) {               /* move to card k: same spot = crossfade the words; new spot = fade the card out and back */
  if (busy) return; busy = true;
  const moving = isLow(D.cards[k]) !== card.classList.contains("low");
  ci = k;
  if (moving) { card.classList.remove("show"); light(D.cards[k]); await wait(520); card.classList.toggle("low", isLow(D.cards[k])); card.innerHTML = cardHTML(); wire(); card.classList.add("show"); }
  else { const cin = card.querySelector(".cin"); cin.classList.add("out"); light(D.cards[k]); await wait(220); card.innerHTML = cardHTML(); const n = card.querySelector(".cin"); n.classList.add("out"); wire(); void n.offsetWidth; n.classList.remove("out"); }
  busy = false;
}
function firstCard() { ci = 0; light(D.cards[0]); card.classList.toggle("low", isLow(D.cards[0])); card.innerHTML = cardHTML(); wire(); card.classList.add("show"); }
function era(t, on, off) { later(() => { $("eraT").textContent = t; $("era").classList.add("on"); }, on); later(() => $("era").classList.remove("on"), off); }
function relabel(t, at) { later(() => label.classList.add("out"), at); later(() => { label.textContent = t; label.classList.remove("out"); }, at + 350); }

/* time jump there and back */
function jump(e) {
  const r = $("screen").getBoundingClientRect(), tf = $("tapfx");
  tf.style.left = (e.clientX ? e.clientX - r.left : r.width / 2) + "px"; tf.style.top = (e.clientY ? e.clientY - r.top : r.height * .35) + "px";
  tf.classList.remove("go"); void tf.offsetWidth; tf.classList.add("go"); $("note").disabled = true; $("hint").textContent = "";
  later(() => { hand.className = "hand dip"; }, 250);
  later(() => { hand.className = "hand"; }, 520);
  if (Room.ok) later(() => Room.jump(true, 2.8), 1150);
  else later(() => { st.classList.add("jumping", "past"); for (const n in S) { const d = hit(S[n].cx); [1, 2, 3].forEach(f => later(() => setF(n, f, true), d + (f - 1) * 190)); } }, 1150);
  relabel("1913", 2300); era("1913", 2500, 3900);
  later(firstCard, 4600);
}
function toToday() {
  card.classList.remove("show"); light(null); later(() => card.classList.remove("low"), 600);
  if (Room.ok) Room.jump(false, 2.8);
  else { st.classList.remove("past"); }
  if (!Room.ok) for (const n in S) { const d = 2800 - hit(S[n].cx) - 640; [2, 1, 0].forEach((f, k) => later(() => setF(n, f, true), Math.max(0, d) + k * 190)); }
  relabel("Today", 1400); era("Today", 1500, 2700);
  later(() => { st.classList.remove("jumping"); D.finale ? openApplication() : openApp(); }, 3100);
}
function raisePhone() { hand.className = "hand"; later(() => { hand.className = "hand zoom"; }, 60); }
function swapApp(html, then) { const a = $("app"); if (!a.innerHTML) { a.innerHTML = html; then && then(); return; } a.classList.add("out"); later(() => { a.innerHTML = html; then && then(); void a.offsetWidth; a.classList.remove("out"); }, 250); }
function swapFile(html, then) { const f = $("file"); if (!$("desk").classList.contains("show") || !f.innerHTML) { f.innerHTML = html; then && then(); return; } f.classList.add("out"); later(() => { f.innerHTML = html; then && then(); void f.offsetWidth; f.classList.remove("out"); }, 250); }
const bar = () => `<div class="bar"><span>${D.notify.app}</span></div>`;

/* decision 1: on the phone */
let you = "", gov = "";
function openApp() {
  $("app").innerHTML = `${bar()}${D.d1.html}<div class="q">${D.d1.q}</div><div class="opts">${D.d1.options.map((o, k) => `<button class="opt" data-k="${k}">${o.t}</button>`).join("")}</div>`;
  $("app").querySelectorAll(".opt").forEach(b => b.onclick = () => pick1(D.d1.options[+b.dataset.k]));
  setView("app"); raisePhone();
}
function pick1(o) {
  you = o.t;
  swapApp(`${bar()}<div class="res"><b>Your choice</b>${o.r}${D.d1.after ? `<span class="aft">${D.d1.after}</span>` : ""}<br><br><b>Now switch sides.</b>${D.gov.bridge}</div><div class="opts"><button class="opt" id="go2" style="background:#172033">${D.gov.btn}</button></div>`,
    () => { $("go2").onclick = desk; $("go2").focus({ preventScroll: true }); });
}

/* decision 2: the government's case file */
const mcols = ["#2e7d5b", "#c8781f", "#3b5ba5"];
function openDesk(html, then) {
  if ($("desk").classList.contains("show")) return swapFile(html, then);
  hand.className = "hand"; $("file").innerHTML = html; then && then();
  later(() => $("desk").classList.add("show"), 250);
}
function desk() {
  const g = D.gov;
  openDesk(`<span class="stamp">${g.stamp}</span><h2>${g.h}</h2>
    <div class="facts">${g.facts.map(([b, t]) => `<div><b>${b}</b>${t}</div>`).join("")}</div>
    <div class="choices">${g.options.map((o, k) => `<button class="ch" data-k="${k}">${o.t}<small>${o.s}</small></button>`).join("")}</div>`,
    () => { $("file").querySelectorAll(".ch").forEach(b => b.onclick = () => pick2(g.options[+b.dataset.k])); $("file").querySelector(".ch").focus({ preventScroll: true }); });
}
const fill = (line, v) => line.replace("{gov}", v);
function pick2(o) {
  const g = D.gov; gov = o.t; const line = fill(g.line, o.t);
  swapFile(`<span class="stamp">${g.stamp.split(" · ")[0]} · DECISION</span><h2>You chose: ${o.t}</h2><p style="margin:.2cqw 0">${o.r}</p>
    <div class="meters">${g.meters.map((n, k) => `<div class="m"><span>${n}</span><span class="t"><i style="background:${mcols[k]}" data-w="${o.m[k]}"></i></span><b>${o.m[k]}</b></div>`).join("")}</div>
    ${g.after ? `<div class="aft2">${g.after}</div>` : ""}
    <div class="real"><b>What really happened.</b> ${g.real}</div>
    <div class="toWs"><b>On your worksheet, finish this line:</b><span class="pre">${esc(line)} ${esc(g.ask)}</span></div>
    <div class="row" style="margin-top:.8cqw"><button class="btn" id="redo">Try another option</button><button class="btn dark" id="fin">Print receipt line</button></div>`,
    () => {
      later(() => $("file").querySelectorAll(".t i").forEach(i => i.style.transform = `scaleX(${i.dataset.w / 100})`), 120);
      $("redo").onclick = desk;
      $("fin").onclick = () => { Store.save(D.id, { done: true, you, gov, line, at: Date.now() }); receipt(line); };
    });
}
function receipt(line) {
  $("desk").classList.remove("show");
  $("rcpt").innerHTML = `<b>WILSON'S AMERICA TODAY</b><br>Station ${D.n} · ${D.name}<hr>Reform: ${D.reform}<br>You: ${esc(you)}<br>As ${D.gov.who}: ${esc(gov)}<hr>${esc(line)} ${esc(D.gov.ask)}
    <div class="btns"><a class="btn dark" href="index.html">Back to the map</a><button class="btn" id="again">Replay station</button></div>`;
  later(() => $("rcpt").classList.add("show"), 450); $("again").onclick = start;
}

/* finale: the application, the 1913 form and the museum label */
function openApplication() {
  $("app").innerHTML = `${bar()}<div class="pb"><b style="font-size:.9cqw">Summer internship application</b>
    <ul class="chk"><li>Name<b>✓</b></li><li>School<b>✓</b></li><li>Transcript<b>✓</b></li><li>Short essay<b>✓</b></li><li>Two references<b>✓</b></li></ul>
    <div class="bub">Before you submit, compare your form with the 1913 application on the desk. One line on it could never be on yours.</div></div>
    <div class="opts"><button class="opt" id="go2" style="background:#172033">Compare with the 1913 form</button></div>`;
  $("go2").onclick = formCheck; setView("app"); raisePhone();
}
function formCheck() {
  openDesk(`<span class="stamp">1913 · CIVIL SERVICE APPLICATION</span><h2>Tap the line that could not be on your application today.</h2>
    <div class="form1913"><h3>UNITED STATES CIVIL SERVICE COMMISSION</h3><div class="sub">Application for Examination · Washington, D.C.</div>
    <div class="fgrid">${D.form1913.map((f, k) => `<button class="fi${/Photo/.test(f.t) ? " photo" : ""}" data-k="${k}">${f.t}</button>`).join("")}</div></div>
    <div class="fb" id="fb" aria-live="polite"></div>`, () => {
    $("file").querySelectorAll(".fi").forEach(b => b.onclick = () => {
      const f = D.form1913[+b.dataset.k];
      if (f.ok) {
        b.classList.add("yes");
        $("fb").innerHTML = `${f.r}<div class="row" style="margin-top:.8cqw"><span></span><button class="btn dark" id="tolabel">Build the museum label</button></div>`;
        $("tolabel").onclick = verdict; $("tolabel").focus({ preventScroll: true });
      } else { b.classList.add("no"); $("fb").textContent = f.r + " Try another line."; }
    });
  });
}
function labelHTML(start, ev, fact) {   /* the plaque is built from the student's picks, no typing */
  const rec = Store.get().st;
  const evs = ev.map(id => LAB.stations.find(s => s.id === id)).filter(Boolean).map(s => `<li>${esc(s.name)}: ${esc(rec[s.id].gov)}</li>`).join("");
  return `${start != null ? `<p class="lead">${esc(D.starts[start])}</p>` : `<p class="lead ghost">Pick a starting line.</p>`}
    ${evs || fact != null ? `<p class="evh">The evidence</p><ul>${evs}${fact != null ? `<li>${esc(D.facts[fact])}</li>` : ""}</ul>` : ""}`;
}
function verdict() {
  const rec = Store.get().st, done = LAB.stations.filter(s => !s.finale && rec[s.id] && rec[s.id].done);
  swapFile(`<span class="stamp">MUSEUM OF AMERICAN HISTORY · NEW LABEL</span><h2>Build the label that hangs under Wilson's portrait.</h2>
    <div class="museum"><div><div class="frame">Woodrow Wilson<br>President, 1913 to 1921</div><div class="plaque"><b>WOODROW WILSON</b><div id="pv"></div></div></div>
    <div>
      <div class="step">1 · PICK A STARTING LINE</div><div class="pick" id="starts">${D.starts.filter(Boolean).map((s, k) => `<label><input type="radio" name="start" value="${k}"> "${s}"</label>`).join("")}</div>
      <div class="step">2 · PICK TWO OF YOUR DECISIONS AS EVIDENCE</div><div class="pick" id="ev">${done.length ? done.map(s => `<label><input type="checkbox" value="${s.id}"> <span><b>${s.name}:</b> as ${esc(s.gov.who)} you chose ${esc(rec[s.id].gov)}</span></label>`).join("") : `<span style="font-size:1cqw">You have no decisions saved yet. Finish other stations first, or use a fact from this room.</span>`}</div>
      <div class="step">3 · PICK ONE FACT FROM THIS ROOM</div><div class="pick" id="fx">${D.facts.map((f, k) => `<label><input type="radio" name="fact" value="${k}"> ${f}</label>`).join("")}</div>
      <div class="err" id="err"></div>
      <div class="row"><span style="font-size:1cqw">Explain your label on your worksheet.</span><button class="btn dark" id="hang">Hang the label</button></div>
    </div></div>`, () => {
    const pick = () => { const st0 = $("starts").querySelector("input:checked"), fx = $("fx").querySelector("input:checked");
      return { start: st0 ? +st0.value : null, ev: [...$("ev").querySelectorAll("input:checked")].map(i => i.value), fact: fx ? +fx.value : null }; };
    const pv = () => { const p = pick(); $("pv").innerHTML = labelHTML(p.start, p.ev, p.fact); };
    $("ev").onchange = e => { const c = [...$("ev").querySelectorAll("input:checked")]; if (c.length > 2) { const other = c.find(i => i !== e.target); if (other) other.checked = false; } pv(); };
    $("starts").onchange = pv; $("fx").onchange = pv; pv();
    $("hang").onclick = () => {
      const p = pick(), need = Math.min(2, done.length);
      const miss = p.start == null ? "Pick a starting line." : p.ev.length < need ? `Pick ${need} of your decisions as evidence.` : p.fact == null ? "Pick one fact from this room." : "";
      if (miss) { $("err").textContent = miss; return; }
      Store.save(D.id, { done: true, start: p.start, evidence: p.ev, fact: p.fact, at: Date.now() });
      hung();
    };
  });
}
function hung() {
  const r = Store.get().st[D.id];
  swapFile(`<span class="stamp">MUSEUM OF AMERICAN HISTORY · LABEL HUNG</span><h2>Your label is on the wall.</h2>
    <div class="museum"><div class="frame">Woodrow Wilson<br>President, 1913 to 1921</div><div><div class="plaque"><b>WOODROW WILSON · 1913 TO 1921</b>${labelHTML(r.start, r.evidence, r.fact)}</div>
    <div class="real"><b>How people have answered.</b> ${D.epilogue}</div>
    <div class="row" style="margin-top:1cqw"><a class="btn" href="index.html">Back to the map</a><a class="btn dark" href="receipt.html">Print my receipt</a></div></div></div>`);
}

/* start */
function start() {
  clear(); busy = false; $("app").innerHTML = ""; $("rcpt").classList.remove("show"); $("desk").classList.remove("show"); card.classList.remove("show"); light(null);
  st.className = Room.ok ? "stage gl" : "stage"; if (Room.ok) Room.set({ wipe: -0.2, beam: 0, dim: 0, spotA: 0, glow: null, glowA: 0 }); label.textContent = "Today"; for (const n in S) { S[n].el.className = "slot"; setF(n, 0); }
  setView("lock"); hand.className = "hand"; const nt = $("note"); nt.classList.remove("show"); nt.disabled = false; $("hint").textContent = "";
  later(() => { hand.className = "hand up"; }, 700);
  later(() => { nt.classList.add("show"); $("hint").textContent = "Tap the notification"; }, 1700);
}
$("note").onclick = jump;
const now = new Date();
$("clock").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, "");
$("date").textContent = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
/* wait for every layer so nothing pops in during the jump.
   The room is drawn on a WebGL canvas when every image is in; otherwise the plain layers are used. */
const roomImgs = [$("nowbg"), $("oldbg"), ...Object.values(S).flatMap(s => s.fr)];
const all = roomImgs.map(i => i.decode ? i.decode().then(() => true, () => false) : Promise.resolve(i.complete));
Promise.race([Promise.all(all), new Promise(r => setTimeout(() => r(null), 8000))]).then(ok => {
  if (ok && ok.every(Boolean) && !P.has("nogl")) Room.init(st, $("nowbg"), $("oldbg"), Object.entries(S).map(([n, s]) => ({ n, box: s.box, imgs: s.fr })));
  start();
});
}
