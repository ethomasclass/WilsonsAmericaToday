/* How-to-play walkthrough. Opens on the first visit to the map; "How to play" reopens it. */
{
const $ = id => document.getElementById(id);
const A = "assets/";
const STEPS = [
  { k: "WELCOME", h: "Wilson's America Today",
    p: `<p>In 1913 Woodrow Wilson became president and changed the rules for shopping, paychecks, banks, workers and trade. You will see those rules in your own life today, then jump back to see where they came from.</p><p>Keep one question in mind the whole time: <b>Progress for whom?</b></p>`,
    art: `<div class="mini s1"><img class="room" src="${A}shopnow/thumb-now.jpg" alt="A living room today"><img class="room old" src="${A}shopnow/thumb-1913.jpg" alt="The same room in 1913"><span class="tag t1">Today</span><span class="tag t2">1913</span></div>` },
  { k: "STEP 1 · YOUR PHONE", h: "Tap the notification",
    p: `<p>Every station starts in a room today, with your phone in your hand. Something pops up: a paycheck, a price alert, a text from a coworker.</p><p><b>Tap it.</b> The room will jump back to the same spot in 1913.</p>`,
    art: `<div class="mini s2"><img class="room" src="${A}payday/now-room.jpg" alt=""><div class="hand"><div class="scr"><div class="clk">3:17</div><div class="nt"><i>$</i><span><b>PayDay · now</b><br>Your first paycheck is here.</span></div></div><img src="${A}hand.png" alt="A hand holding a phone" style="position:absolute;inset:0;width:100%;height:100%"></div><span class="tap"></span></div>` },
  { k: "STEP 2 · 1913", h: "Read the six cards",
    p: `<p>A sunbeam sweeps across the room and turns it into 1913. Six short cards tell the story.</p><p>Watch the room: <b>the object that lights up</b> is the one the card is about. Use <b>Next</b> and <b>Back</b> to move through them.</p>`,
    art: `<div class="mini s3"><img class="room" src="${A}shopnow/old-room.jpg" alt="A 1913 parlor"><div class="dim"></div><img class="obj" src="${A}shopnow/B3.png" alt="Medicine bottles, lit up" style="left:${722 / 15.7}%;top:${397 / 8.83}%;width:${150 / 15.7}%;height:${228 / 8.83}%"><div class="card"><b>1900s · Cures in a bottle</b><h4>Patent medicines</h4>Bottled "patent medicines" promised to cure everything from cancer to baldness...</div></div>` },
  { k: "STEP 3 · DECIDE TWICE", h: "You, then the government",
    p: `<ul><li><b>First, as yourself.</b> Back in today's room, choose on your phone.</li><li><b>Then, as the government.</b> A case file opens. Pick one of four options.</li></ul><p>There is <b>no wrong answer</b>. The meters show who gains and who pays, and then you see what really happened. Try another option if you are curious.</p>`,
    art: `<div class="mini s4"><img class="room" src="${A}mybank/now-room.jpg" alt=""><div class="dim"></div><div class="file"><span class="stamp">FEDERAL RESERVE · DECISION</span><h4>You chose: Lend emergency cash</h4><div class="chs"><span>Let it fail</span><span class="on">Lend emergency cash</span><span>Guarantee every dollar</span><span>Ask big banks to rescue it</span></div><div class="m">Savers protected<em><i style="width:50%;background:#2e7d5b"></i></em></div><div class="m">Low cost to the public<em><i style="width:50%;background:#c8781f"></i></em></div><div class="m">Banks stay careful<em><i style="width:50%;background:#3b5ba5"></i></em></div></div></div>` },
  { k: "STEP 4 · YOUR WORKSHEET", h: "Write it down, then print",
    p: `<ul><li>After each decision, the case file starts a sentence. <b>Finish it on your worksheet.</b></li><li>Play stations 1 to 5 in any order. The <b>finale</b> unlocks after all five.</li><li>At the end, print your <b>receipt</b> and turn it in with your worksheet.</li></ul><p class="small" style="font-size:14px;color:#6d5a40">Your progress saves on this Chromebook in this browser.</p>`,
    art: `<div class="mini s5"><img class="room" src="${A}payday/now-room.jpg" alt=""><div class="ws"><h4>Worksheet</h4>Station 2 · PayDay<br>To fund the government I chose: Graduated tax. It asks the most from<div class="ln pen">the richest few, while most</div><div class="ln pen">workers pay nothing.</div><div class="ln"></div></div><div class="rc"><b>WILSON'S AMERICA TODAY</b><br>Station 2 · PayDay<hr>You: Standard withholding<br>As Congress: Graduated tax<hr>Every choice protects someone and costs someone.</div></div>` }
];
const box = document.createElement("div");
box.className = "intro"; box.id = "intro"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "ih");
box.innerHTML = `<div class="ipanel"><div class="iart" id="iart"></div><div class="itext"><div class="ibody" id="ibody"></div>
  <div class="inav"><div class="idots" id="idots"></div><div style="display:flex;gap:8px;align-items:center"><button class="iskip" id="iskip">Skip</button><button class="btn ghost" id="iback">Back</button><button class="btn" id="inext">Next</button></div></div></div></div>`;
document.body.appendChild(box);
let i = 0;
function draw(first) {
  const s = STEPS[i], body = $("ibody"), art = $("iart");
  const put = () => {
    body.innerHTML = `<p class="istep">${s.k}</p><h2 id="ih">${s.h}</h2>${s.p}`;
    art.innerHTML = `<div class="scene">${s.art}</div>`;
    $("idots").innerHTML = STEPS.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("");
    $("iback").style.visibility = i ? "visible" : "hidden";
    $("inext").textContent = i < STEPS.length - 1 ? "Next" : "Go to the map";
    $("iskip").style.visibility = i < STEPS.length - 1 ? "visible" : "hidden";
  };
  if (first) { put(); return; }
  body.classList.add("out"); art.firstChild && art.firstChild.classList.add("out");
  setTimeout(() => { put(); body.classList.add("out"); art.firstChild.classList.add("out"); void body.offsetWidth; body.classList.remove("out"); art.firstChild.classList.remove("out"); }, 250);
}
function open() { i = 0; draw(true); box.classList.add("show"); setTimeout(() => $("inext").focus(), 50); }
function close() { box.classList.remove("show"); const d = Store.get(); d.introSeen = true; Store.set(d); }
$("inext").onclick = () => { if (i < STEPS.length - 1) { i++; draw(); } else close(); };
$("iback").onclick = () => { if (i) { i--; draw(); } };
$("iskip").onclick = close;
document.addEventListener("keydown", e => { if (!box.classList.contains("show")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") $("inext").click(); if (e.key === "ArrowLeft") $("iback").click(); });
window.openIntro = open;
if (!Store.get().introSeen || new URLSearchParams(location.search).has("intro")) open();
}
