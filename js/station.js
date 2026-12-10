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
  const fr = [0, 1, 2, 3].map(f => { const i = document.createElement("img"); i.src = base + n + f + ".png"; i.alt = ""; d.appendChild(i); return i; });
  $("slots").appendChild(d); S[n] = { el: d, fr, cx: (x + w / 2) / 1570, f: 0 }; fr[0].classList.add("on");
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
function light(c) {
  for (const n in S) S[n].el.classList.toggle("glow", !!c && n === c.obj);
  const sp = $("spot");
  if (c && c.spot) { const [x, y, w, h] = c.spot; sp.style.cssText = `left:${x / 15.7}%;top:${y / 8.83}%;width:${w / 15.7}%;height:${h / 8.83}%`; sp.classList.add("on"); }
  else sp.classList.remove("on");
  card.classList.toggle("low", !!(c && c.spot && c.spot[1] + c.spot[3] / 2 < 450));
}
function showCard(flip) {
  const c = D.cards[ci]; light(c);
  card.innerHTML = `<p class="yr">${c.yr}</p><h2>${c.h}</h2><p>${c.p}</p><div class="row"><div class="dots" aria-label="Card ${ci + 1} of ${D.cards.length}">${D.cards.map((_, k) => `<i class="${k === ci ? "on" : ""}"></i>`).join("")}</div><div><button class="btn" id="prev" ${ci ? "" : "hidden"}>Back</button> <button class="btn" id="next">${ci < D.cards.length - 1 ? "Next" : "Back to today"}</button></div></div>`;
  card.classList.add("show"); if (flip) { card.classList.remove("flip"); void card.offsetWidth; card.classList.add("flip"); }
  $("next").onclick = () => { if (ci < D.cards.length - 1) { ci++; showCard(true); } else toToday(); };
  $("prev").onclick = () => { ci--; showCard(true); };
  $("next").focus({ preventScroll: true });
}

/* time jump there and back */
function jump(e) {
  const r = $("screen").getBoundingClientRect(), tf = $("tapfx");
  tf.style.left = (e.clientX ? e.clientX - r.left : r.width / 2) + "px"; tf.style.top = (e.clientY ? e.clientY - r.top : r.height * .35) + "px";
  tf.classList.remove("go"); void tf.offsetWidth; tf.classList.add("go"); $("note").disabled = true; $("hint").textContent = "";
  later(() => { hand.className = "hand dip"; }, 250);
  later(() => { hand.className = "hand"; }, 520);
  later(() => { st.classList.add("jumping", "past"); for (const n in S) { const d = hit(S[n].cx); [1, 2, 3].forEach(f => later(() => setF(n, f, true), d + (f - 1) * 190)); } }, 1150);
  later(() => { label.textContent = "1913"; }, 2400);
  later(() => { ci = 0; showCard(); }, 4500);
}
function toToday() {
  card.classList.remove("show"); light(null);
  st.classList.remove("past");
  for (const n in S) { const d = 2800 - hit(S[n].cx) - 640; [2, 1, 0].forEach((f, k) => later(() => setF(n, f, true), Math.max(0, d) + k * 190)); }
  later(() => { label.textContent = "Today"; }, 1500);
  later(() => { st.classList.remove("jumping"); D.finale ? openApplication() : openApp(); }, 3100);
}
function raisePhone() { hand.className = "hand"; later(() => { hand.className = "hand up"; }, 60); later(() => { hand.className = "hand zoom"; }, 900); }
const bar = () => `<div class="bar"><span>${D.notify.app}</span></div>`;

/* decision 1: on the phone */
let you = "", gov = "";
function openApp() {
  setView("app"); raisePhone();
  $("app").innerHTML = `${bar()}${D.d1.html}<div class="q">${D.d1.q}</div><div class="opts">${D.d1.options.map((o, k) => `<button class="opt" data-k="${k}">${o.t}</button>`).join("")}</div>`;
  $("app").querySelectorAll(".opt").forEach(b => b.onclick = () => pick1(D.d1.options[+b.dataset.k]));
}
function pick1(o) {
  you = o.t;
  $("app").innerHTML = `${bar()}<div class="res"><b>Your choice</b>${o.r}${D.d1.after ? `<span class="aft">${D.d1.after}</span>` : ""}<br><br><b>Now switch sides.</b>${D.gov.bridge}</div><div class="opts"><button class="opt" id="go2" style="background:#172033">${D.gov.btn}</button></div>`;
  $("go2").onclick = desk; $("go2").focus({ preventScroll: true });
}

/* decision 2: the government's case file */
const mcols = ["#2e7d5b", "#c8781f", "#3b5ba5"];
function desk() {
  const g = D.gov; hand.className = "hand"; $("desk").classList.add("show");
  $("file").innerHTML = `<span class="stamp">${g.stamp}</span><h2>${g.h}</h2>
    <div class="facts">${g.facts.map(([b, t]) => `<div><b>${b}</b>${t}</div>`).join("")}</div>
    <div class="choices">${g.options.map((o, k) => `<button class="ch" data-k="${k}">${o.t}<small>${o.s}</small></button>`).join("")}</div>`;
  $("file").querySelectorAll(".ch").forEach(b => b.onclick = () => pick2(g.options[+b.dataset.k]));
  $("file").querySelector(".ch").focus({ preventScroll: true });
}
const fill = (line, v) => line.replace("{gov}", v);
function pick2(o) {
  const g = D.gov; gov = o.t;
  $("file").innerHTML = `<span class="stamp">${g.stamp.split(" · ")[0]} · DECISION</span><h2>You chose: ${o.t}</h2><p style="margin:.2cqw 0">${o.r}</p>
    <div class="meters">${g.meters.map((n, k) => `<div class="m"><span>${n}</span><span class="t"><i style="background:${mcols[k]}" data-w="${o.m[k]}"></i></span><b>${o.m[k]}</b></div>`).join("")}</div>
    ${g.after ? `<div class="aft2">${g.after}</div>` : ""}
    <div class="real"><b>What really happened.</b> ${g.real}</div>
    <div class="why"><label for="why">Finish your receipt line</label><div class="pre">${esc(fill(g.line, o.t))}</div>
      <textarea class="fld" id="why" maxlength="240" placeholder="${esc(g.ask)}"></textarea><div class="err" id="err"></div></div>
    <div class="row" style="margin-top:.6cqw"><button class="btn" id="redo">Try another option</button><button class="btn dark" id="fin">Print receipt line</button></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $("file").querySelectorAll(".t i").forEach(i => i.style.width = i.dataset.w + "%")));
  $("redo").onclick = desk;
  $("fin").onclick = () => {
    const why = $("why").value.trim();
    if (why.split(/\s+/).filter(Boolean).length < 3) { $("err").textContent = "Write at least a few words to finish the line."; $("why").focus(); return; }
    const line = fill(g.line, o.t) + " " + g.ask.replace(/\.\.\.$/, "") + " " + why;
    Store.save(D.id, { done: true, you, gov, why, line, at: Date.now() });
    receipt(line);
  };
}
function receipt(line) {
  $("desk").classList.remove("show");
  $("rcpt").innerHTML = `<b>WILSON'S AMERICA TODAY</b><br>Station ${D.n} · ${D.name}<hr>Reform: ${D.reform}<br>You: ${esc(you)}<br>As ${D.gov.who}: ${esc(gov)}<hr>${esc(line)}
    <div class="btns"><a class="btn dark" href="index.html">Back to the map</a><button class="btn" id="again">Replay station</button></div>`;
  $("rcpt").classList.add("show"); $("again").onclick = start;
}

/* finale: the application, the 1913 form and the museum label */
function openApplication() {
  setView("app"); raisePhone();
  $("app").innerHTML = `${bar()}<div class="pb"><b style="font-size:.9cqw">Summer internship application</b>
    <ul class="chk"><li>Name<b>✓</b></li><li>School<b>✓</b></li><li>Transcript<b>✓</b></li><li>Short essay<b>✓</b></li><li>Two references<b>✓</b></li></ul>
    <div class="bub">Before you submit, compare your form with the 1913 application on the desk. One line on it could never be on yours.</div></div>
    <div class="opts"><button class="opt" id="go2" style="background:#172033">Compare with the 1913 form</button></div>`;
  $("go2").onclick = formCheck; $("go2").focus({ preventScroll: true });
}
function formCheck() {
  hand.className = "hand"; $("desk").classList.add("show");
  $("file").innerHTML = `<span class="stamp">1913 · CIVIL SERVICE APPLICATION</span><h2>Tap the line that could not be on your application today.</h2>
    <div class="form1913"><h3>UNITED STATES CIVIL SERVICE COMMISSION</h3><div class="sub">Application for Examination · Washington, D.C.</div>
    <div class="fgrid">${D.form1913.map((f, k) => `<button class="fi${/Photo/.test(f.t) ? " photo" : ""}" data-k="${k}">${f.t}</button>`).join("")}</div></div>
    <div class="fb" id="fb" aria-live="polite"></div>`;
  $("file").querySelectorAll(".fi").forEach(b => b.onclick = () => {
    const f = D.form1913[+b.dataset.k];
    if (f.ok) {
      b.classList.add("yes");
      $("fb").innerHTML = `${f.r}<div class="row" style="margin-top:.8cqw"><span></span><button class="btn dark" id="tolabel">Write the museum label</button></div>`;
      $("tolabel").onclick = verdict; $("tolabel").focus({ preventScroll: true });
    } else { b.classList.add("no"); $("fb").textContent = f.r + " Try another line."; }
  });
}
function verdict() {
  const rec = Store.get().st, done = LAB.stations.filter(s => !s.finale && rec[s.id] && rec[s.id].done);
  $("file").innerHTML = `<span class="stamp">MUSEUM OF AMERICAN HISTORY · NEW LABEL</span><h2>Write the label that hangs under Wilson's portrait.</h2>
    <div class="museum"><div><div class="frame">Woodrow Wilson<br>President, 1913 to 1921</div><div class="plaque" id="plaque"><b>WOODROW WILSON</b><span id="pv">Your label appears here.</span></div></div>
    <div>
      <div class="step">1 · PICK A STARTING LINE</div><div class="pick" id="starts">${D.starts.map((s, k) => `<label><input type="radio" name="start" value="${k}"> ${s ? `"${s}"` : "Write your own"}</label>`).join("")}</div>
      <div class="step">2 · PICK TWO RECEIPT LINES AS EVIDENCE</div><div class="pick" id="ev">${done.length ? done.map(s => `<label><input type="checkbox" value="${s.id}"> <span><b>${s.name}:</b> ${esc(rec[s.id].line)}</span></label>`).join("") : `<span style="font-size:1cqw">You have no receipt lines yet. Finish other stations first, or use facts from this one.</span>`}</div>
      <div class="step">3 · PICK ONE FACT FROM THIS ROOM</div><div class="pick" id="fx">${D.facts.map((f, k) => `<label><input type="radio" name="fact" value="${k}"> ${f}</label>`).join("")}</div>
      <div class="step">4 · WRITE YOUR LABEL (2 TO 4 SENTENCES)</div>
      <textarea class="fld" id="lab" maxlength="600" placeholder="Start with your line, then back it up."></textarea><div class="err" id="err"></div>
      <div class="row"><span></span><button class="btn dark" id="hang">Hang the label</button></div>
    </div></div>`;
  const lab = $("lab"), pv = () => { $("pv").textContent = lab.value.trim() || "Your label appears here."; };
  lab.oninput = pv;
  $("starts").onchange = e => { const s = D.starts[+e.target.value]; if (s && (!lab.value.trim() || D.starts.some(x => x && lab.value.trim().startsWith(x)))) { lab.value = s + " " + lab.value.trim().replace(new RegExp("^(" + D.starts.filter(Boolean).map(x => x.replace(/[.?]/g, "\\$&")).join("|") + ")\\s*"), ""); pv(); } };
  $("ev").onchange = () => { const c = [...$("ev").querySelectorAll("input:checked")]; if (c.length > 2) c[0].checked = false; };
  $("hang").onclick = () => {
    const start = $("starts").querySelector("input:checked"), fact = $("fx").querySelector("input:checked");
    const ev = [...$("ev").querySelectorAll("input:checked")].map(i => i.value), need = Math.min(2, done.length);
    const words = lab.value.trim().split(/\s+/).filter(Boolean).length;
    const miss = !start ? "Pick a starting line." : ev.length < need ? `Pick ${need} receipt line${need > 1 ? "s" : ""} as evidence.` : !fact ? "Pick one fact from this room." : words < 15 ? "Your label needs at least 15 words." : "";
    if (miss) { $("err").textContent = miss; return; }
    Store.save(D.id, { done: true, label: lab.value.trim(), start: +start.value, evidence: ev, fact: +fact.value, at: Date.now() });
    hung();
  };
}
function hung() {
  const r = Store.get().st[D.id];
  $("file").innerHTML = `<span class="stamp">MUSEUM OF AMERICAN HISTORY · LABEL HUNG</span><h2>Your label is on the wall.</h2>
    <div class="museum"><div class="frame">Woodrow Wilson<br>President, 1913 to 1921</div><div><div class="plaque"><b>WOODROW WILSON · 1913 TO 1921</b>${esc(r.label)}</div>
    <div class="real"><b>How people have answered.</b> ${D.epilogue}</div>
    <div class="row" style="margin-top:1cqw"><a class="btn" href="index.html">Back to the map</a><a class="btn dark" href="receipt.html">Print my receipt</a></div></div></div>`;
}

/* start */
function start() {
  clear(); $("rcpt").classList.remove("show"); $("desk").classList.remove("show"); card.classList.remove("show"); light(null);
  st.className = "stage"; label.textContent = "Today"; for (const n in S) { S[n].el.className = "slot"; setF(n, 0); }
  setView("lock"); hand.className = "hand"; const nt = $("note"); nt.classList.remove("show"); nt.disabled = false; $("hint").textContent = "";
  later(() => { hand.className = "hand up"; }, 700);
  later(() => { nt.classList.add("show"); $("hint").textContent = "Tap the notification"; }, 1700);
}
$("note").onclick = jump;
const now = new Date();
$("clock").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, "");
$("date").textContent = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
/* wait for every layer so nothing pops in during the jump */
const all = [...document.querySelectorAll("#st img")].map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve());
Promise.race([Promise.all(all), new Promise(r => setTimeout(r, 3500))]).then(start);
}
