/* Kimberly Liang portfolio: windows, taskbar, fish and bubbles. */
const $ = s => document.querySelector(s);
$("#name").textContent = PORTFOLIO.name;
$("#role").textContent = PORTFOLIO.role;
$("#lede").textContent = PORTFOLIO.lede;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const CTRLS = `<div class="ctrls">
  <button aria-label="Minimize" data-a="min"><svg viewBox="0 0 12 10"><rect x="1" y="6" width="10" height="3" rx=".5"/></svg></button>
  <button aria-label="Maximize" data-a="max"><svg viewBox="0 0 12 10"><path d="M1 1h10v8H1zM3 3.5v3.5h6V3.5z" fill-rule="evenodd"/></svg></button>
  <button class="x" aria-label="Close" data-a="close"><svg viewBox="0 0 12 10"><path d="M2 .5h2.6L6 2.6 7.4.5H10L7.4 5 10 9.5H7.4L6 7.4 4.6 9.5H2L4.6 5z"/></svg></button></div>`;

const SECTIONS = {
  projects:{ title:"Projects", html:() => `
    <h2>Projects</h2><p class="sub">Campaigns, content and research I’ve led.</p>
    <div class="grid">${PORTFOLIO.projects.map((p, i) => `
      <article class="proj" role="button" tabindex="0" data-open-project="${i}" aria-label="Open ${esc(p.title)} examples">
        <div class="thumb" style="background:radial-gradient(circle at 70% 30%, hsl(${p.hue[0]} 95% 75%), transparent 55%), linear-gradient(135deg, hsl(${p.hue[1]} 90% 55%), hsl(${p.hue[0]} 85% 60%))"></div>
        <div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
          <div class="meta">${p.tags.slice(0, 3).map(t=>`<span class="chip">${esc(t)}</span>`).join("")}<span class="yr">${esc(p.year)}</span></div>
          <span class="more">See examples ›</span></div>
      </article>`).join("")}</div>` },
  work:{ title:"Work", html:() => `
    <h2 style="margin-bottom:16px">Work</h2>
    <ol class="timeline">${PORTFOLIO.work.map(w => `
      <li><span class="dot"></span><div><div class="when">${esc(w.when)}</div><h3>${esc(w.title)}</h3><ul class="points">${w.points.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div></li>`).join("")}</ol>` },
  about:{ title:"About me", html:() => `
    <div class="about"><div class="avatar"><img src="${PHOTO_FACE}" alt="Kimberly Liang"></div>
    <div><h2>Hi, I’m ${esc(PORTFOLIO.name)}</h2><p class="sub">${esc(PORTFOLIO.role)}</p>
      ${PORTFOLIO.about.map(p=>`<p>${esc(p)}</p>`).join("")}
      <h3>Strengths</h3><div class="meta">${PORTFOLIO.skills.map(s=>`<span class="chip">${esc(s)}</span>`).join("")}</div>
      <h3>Tools</h3><div class="meta">${PORTFOLIO.tools.map(s=>`<span class="chip">${esc(s)}</span>`).join("")}</div>
      <h3>Languages</h3><div class="meta">${PORTFOLIO.languages.map(s=>`<span class="chip">${esc(s)}</span>`).join("")}</div>
      <h3>Off the clock</h3><div class="meta">${PORTFOLIO.interests.map(s=>`<span class="chip">${esc(s)}</span>`).join("")}</div>
    </div></div>` },
  contact:{ title:"Contact", html:() => `
    <h2>Contact</h2><p class="sub">Always happy to connect!</p>
    <div class="contact">${PORTFOLIO.contact.map((c,i) => `
      <div class="row"><span class="lbl">${esc(c.label)}</span>
        <span class="val" id="cv${i}">${c.href ? `<a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.value)}</a>` : esc(c.value)}</span>
        ${c.copy ? `<button class="btn" data-copy="cv${i}">Copy</button>` : ""}</div>`).join("")}</div>` }
};


PORTFOLIO.projects.forEach((p, i) => {
  SECTIONS["project-" + i] = { title: p.title, html: () => `
    <button class="btn back" data-back>‹ All projects</button>
    <div class="phero" style="background:radial-gradient(circle at 75% 25%, hsl(${p.hue[0]} 95% 78%), transparent 55%), linear-gradient(135deg, hsl(${p.hue[1]} 90% 55%), hsl(${p.hue[0]} 85% 60%))">
      <h2>${esc(p.title)}</h2><span>${esc(p.year)}</span>
    </div>
    <p class="summary">${esc(p.summary || p.text)}</p>
    ${p.stats ? `<div class="stats">${p.stats.map(([n, l]) => `<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>` : ""}
    ${p.points ? `<h3 class="label">What I did</h3><ul class="points">${p.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    <h3 class="label">${esc(p.exLabel || "Examples")}</h3>
    <div class="examples ${p.shape === "wide" ? "wide" : ""}">${(p.examples || []).map(ex => ex.src
      ? `<figure class="ex shot"><img src="${esc(ex.src)}" alt="${esc(ex.caption)}" data-zoom><figcaption>${esc(ex.caption)}</figcaption></figure>`
      : ex.url
      ? `<a class="ex link" href="${esc(ex.url)}" target="_blank" rel="noopener"><span class="frame"><span class="play">▶</span></span><figcaption>${esc(ex.caption)} ↗</figcaption></a>`
      : `<figure class="ex soon"><span class="frame"><span>Example coming soon</span></span><figcaption>${esc(ex.caption)}</figcaption></figure>`).join("")}</div>
    <div class="meta" style="margin-top:16px">${p.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div>` };
});
/* ----- Hero Notepad controls ----- */
const notepad = $("#notepad"); let notepadHidden = false;
notepad.querySelector(".bar").insertAdjacentHTML("beforeend", CTRLS);
notepad.querySelector(".ctrls").addEventListener("click", e => {
  const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
  if (a === "max"){ notepad.classList.toggle("max"); notepad.style.width = ""; }
  else { notepad.hidden = true; notepadHidden = true; renderTasks(); }
});
// the intro Notepad can be dragged too: on the first drag it lifts out of the centered layout
function liftNotepad(){
  if (!notepad.classList.contains("floating")){
    const r = notepad.getBoundingClientRect();
    $("#windows").appendChild(notepad);
    notepad.classList.add("floating");
    notepad.style.left = r.left + "px"; notepad.style.top = r.top + "px"; notepad.style.width = r.width + "px";
  }
  notepad.style.zIndex = ++zTop;
}
notepad.addEventListener("pointerdown", () => { if (notepad.classList.contains("floating")) notepad.style.zIndex = ++zTop; });

/* ----- Window manager ----- */
const wins = {}; let zTop = 20;
function openWin(key){
  if (wins[key]){ const w = wins[key]; w.el.hidden = false; w.min = false; focusWin(w); renderTasks(); return; }
  const s = SECTIONS[key];
  const el = document.createElement("section");
  el.className = "win aero"; el.setAttribute("role","dialog"); el.setAttribute("aria-label", s.title);
  el.innerHTML = `<div class="bar"><span class="ttl"><i></i>${s.title} - Notepad</span>${CTRLS}</div>
    <div class="menu"><span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span></div>
    <div class="paper">${s.html()}</div>`;
  $("#windows").appendChild(el);
  // open in the middle of the screen, above the taskbar
  const W = innerWidth, H = innerHeight - 40;
  if (W > 640){
    el.style.maxHeight = (H - 32) + "px";
    el.style.left = Math.max(16, (W - el.offsetWidth) / 2) + "px";
    el.style.top = Math.max(16, (H - el.offsetHeight) / 2) + "px";
  }
  const w = wins[key] = { key, el, min:false };
  el.addEventListener("pointerdown", () => focusWin(w));
  el.querySelector(".ctrls").addEventListener("click", e => {
    const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
    if (a === "close"){ el.remove(); delete wins[key]; }
    if (a === "min"){ el.hidden = true; w.min = true; }
    if (a === "max"){ el.classList.toggle("max"); }
    renderTasks();
  });
  el.addEventListener("click", e => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    const node = document.getElementById(b.dataset.copy), text = node.textContent.trim();
    const done = () => { b.textContent = "Copied"; setTimeout(()=> b.textContent = "Copy", 1600); };
    const fallback = () => { const r = document.createRange(); r.selectNodeContents(node); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); b.textContent = "Selected, press Ctrl+C"; };
    try { navigator.clipboard.writeText(text).then(done, fallback); } catch(_) { fallback(); }
  });
  drag(el, el.querySelector(".bar"));
  focusWin(w); renderTasks();
}
function focusWin(w){ w.el.style.zIndex = ++zTop; }
function drag(el, handle, before){
  let sx, sy, ox, oy, on = false;
  handle.addEventListener("pointerdown", e => {
    if (e.target.closest(".ctrls") || innerWidth <= 640 || (el.classList.contains("max") && el.classList.contains("win"))) return;
    if (before) before();
    on = true; sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop; handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove", e => {
    if (!on) return;
    el.style.left = Math.max(-el.offsetWidth + 80, Math.min(innerWidth - 80, ox + e.clientX - sx)) + "px";
    el.style.top = Math.max(0, Math.min(innerHeight - 90, oy + e.clientY - sy)) + "px";
  });
  handle.addEventListener("pointerup", () => on = false);
  handle.addEventListener("dblclick", e => { if (!e.target.closest(".ctrls")) el.classList.toggle("max"); });
}
function renderTasks(){
  $("#tasks").innerHTML = (notepadHidden ? `<button class="task min" data-task="notepad"><i></i>Portfolio - Notepad</button>` : "")
    + Object.values(wins).map(w => `<button class="task${w.min ? " min":""}" data-task="${w.key}"><i></i>${SECTIONS[w.key].title} - Notepad</button>`).join("");
}
$("#tasks").addEventListener("click", e => {
  const k = e.target.closest("[data-task]")?.dataset.task; if (!k) return;
  if (k === "notepad"){ notepad.hidden = false; notepadHidden = false; renderTasks(); return; }
  const w = wins[k];
  if (w.min){ w.el.hidden = false; w.min = false; focusWin(w); }
  else if (+w.el.style.zIndex === zTop){ w.el.hidden = true; w.min = true; }
  else focusWin(w);
  renderTasks();
});
drag(notepad, notepad.querySelector(".bar"), liftNotepad);

document.addEventListener("click", e => {
  const card = e.target.closest("[data-open-project]");
  if (card) openWin("project-" + card.dataset.openProject);
  const back = e.target.closest("[data-back]");
  if (back){ const w = back.closest(".win"); const k = Object.keys(wins).find(k => wins[k].el === w); if (k){ w.remove(); delete wins[k]; renderTasks(); } openWin("projects"); }
});
document.addEventListener("keydown", e => {
  const card = e.target.closest && e.target.closest("[data-open-project]");
  if (card && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); openWin("project-" + card.dataset.openProject); }
});

document.addEventListener("click", e => {
  const img = e.target.closest("img[data-zoom]");
  if (img){
    const box = document.createElement("div"); box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", img.alt);
    box.innerHTML = `<figure><img src="${img.src}" alt=""><figcaption>${esc(img.alt)} · click anywhere to close</figcaption></figure>`;
    box.addEventListener("click", () => box.remove());
    document.body.appendChild(box); return;
  }
});
addEventListener("keydown", e => { if (e.key === "Escape") document.querySelector(".lightbox")?.remove(); });
document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openWin(b.dataset.open)));
$(".start").addEventListener("click", () => { Object.values(wins).forEach(w => w.el.remove()); for (const k in wins) delete wins[k]; notepad.hidden = false; notepadHidden = false; renderTasks(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !document.querySelector(".lightbox")){ const top = Object.values(wins).filter(w=>!w.min).sort((a,b)=>b.el.style.zIndex - a.el.style.zIndex)[0]; if (top){ top.el.remove(); delete wins[top.key]; renderTasks(); } } });

function tick(){ const d = new Date(); $("#clock").innerHTML = d.toLocaleTimeString([], {hour:"numeric", minute:"2-digit"}) + "<br>" + d.toLocaleDateString(); }
tick(); setInterval(tick, 15000);

/* ----- Wallpaper fish (always behind the windows) ----- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tank = $("#tank"), ctx = tank.getContext("2d");
let W, H;
function resize(){
  const DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  tank.width = W * DPR; tank.height = H * DPR; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
}
resize(); addEventListener("resize", resize);


/* Fish: photo sprites, all facing right. base = head tilt inside the image, len = drawn length at size 1 */
const SPRITES = FISH_SRC.map((src, i) => { const img = new Image(); img.src = src; return { img, base: [0, 0, 0, 0.12, 0, 0, 0][i], len: [120, 105, 115, 115, 105, 112, 100][i] }; });
function drawFish(c, f){
  const sp = SPRITES[f.sprite], img = sp.img;
  if (!img.complete || !img.naturalWidth) return;
  const k = f.size * sp.len / img.naturalWidth;
  c.save(); c.translate(f.x, f.y); c.rotate(f.angle + Math.sin(f.phase) * 0.018);
  if (Math.cos(f.angle) < 0) c.scale(1, -1);
  c.rotate(-sp.base);
  c.scale(k, k);
  c.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  c.restore();
}
const N_FISH = 12;
// Each fish crosses the whole screen in one direction, then (once off-screen) turns and comes back in a new lane.
// Half start on the left, half on the right, staggered so they arrive at different heights and times.
const fish = Array.from({length: N_FISH}, (_, i) => ({
  sprite: i % FISH_SRC.length, size: 0.6 + Math.random() * 0.65, speed: 0.75 + Math.random() * 0.55,
  dir: i % 2 ? -1 : 1, vy: 0, t: Math.random() * 1000,
  fa: 0.6 + Math.random() * 0.6, fb: 1.3 + Math.random() * 0.8, p1: Math.random() * 6, p2: Math.random() * 6, phase: Math.random() * 6
})).sort((a, b) => a.size - b.size); // smaller fish drawn first so they read as farther away
let fishPlaced = false;
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
function placeFish(){
  // fish are already mid-swim when the page opens: spread across the width and height, each in its own lane
  const lanes = Array.from({length: N_FISH}, (_, i) => 0.1 + (i + 0.5) / N_FISH * 0.72).sort(() => Math.random() - .5);
  const cols = Array.from({length: N_FISH}, (_, i) => (i + 0.15 + Math.random() * 0.7) / N_FISH).sort(() => Math.random() - .5);
  const saved = null;
  fish.forEach((f, i) => {
    const prev = saved && saved.fish && saved.fish[i];
    if (prev){ Object.assign(f, { dir: prev.dir, lane: prev.lane, t: prev.t ?? f.t }); f.x = prev.xf * W; f.y = H * prev.lane; }
    else { f.lane = lanes[i]; f.y = H * f.lane; f.x = cols[i] * W; }
    f.angle = f.dir > 0 ? 0 : Math.PI;
  });
  if (saved && saved.bubbles) saved.bubbles.forEach((b, i) => { if (bubbles[i]) Object.assign(bubbles[i], b); });
  fishPlaced = true;
}
function newLane(f){
  // pick a height away from the other fish so they stay spread out
  let best = 0.5, bestGap = -1;
  for (let k = 0; k < 8; k++){
    const c = 0.1 + Math.random() * 0.72;
    const gap = Math.min(...fish.filter(o => o !== f).map(o => Math.abs(o.lane - c)));
    if (gap > bestGap){ bestGap = gap; best = c; }
  }
  return best;
}
function swim(f, dt){
  // glide along a smooth curve: steady forward speed, with height following two slow, gentle waves around the fish's lane
  f.t += dt * 0.01;
  const A = 20 * f.size, B = 6 * f.size;
  const a1 = f.t * f.fa + f.p1, a2 = f.t * f.fb + f.p2;
  f.x += f.dir * f.speed * dt;
  f.y = H * f.lane + A * Math.sin(a1) + B * Math.sin(a2);
  // lean exactly along the path, so the tilt changes as smoothly as the curve itself
  const slope = (A * f.fa * Math.cos(a1) + B * f.fb * Math.cos(a2)) * 0.01;
  f.angle = Math.atan2(slope, f.dir * f.speed);
  f.phase += 0.045 * dt;
  // off the far side: turn around out of sight and come back in a new lane
  const m = 80 * f.size;
  if ((f.dir > 0 && f.x > W + m) || (f.dir < 0 && f.x < -m)){
    f.dir *= -1; f.lane = newLane(f);
    f.x = f.dir > 0 ? -m - Math.random() * 120 : W + m + Math.random() * 120;
  }
}
/* Soap bubbles: one pre-rendered 3D sprite (lit from the upper left), drawn at many sizes */
const BUB = (() => {
  const R = 128, c = document.createElement("canvas"); c.width = c.height = R * 2 + 8; const x = c.getContext("2d"), o = R + 4;
  const radial = (cx, cy, r0, r1, stops) => { const g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); stops.forEach(([k, col]) => g.addColorStop(k, col)); return g; };
  x.save(); x.beginPath(); x.arc(o, o, R, 0, 7); x.clip();
  // body: clear centre thickening toward the edge, offset toward the light for a sphere
  x.fillStyle = radial(o - R * .25, o - R * .3, 0, R * 1.35, [[0,"rgba(255,255,255,.04)"],[.55,"rgba(210,235,255,.06)"],[.82,"rgba(190,225,255,.28)"],[1,"rgba(255,255,255,.55)"]]);
  x.fillRect(0, 0, c.width, c.height);
  // shadow side, lower right
  x.fillStyle = radial(o - R * .35, o - R * .4, R * .9, R * 1.6, [[0,"rgba(20,70,140,0)"],[1,"rgba(20,70,140,.32)"]]);
  x.fillRect(0, 0, c.width, c.height);
  // light passing through, glowing low inside
  x.fillStyle = radial(o + R * .15, o + R * .55, 0, R * .55, [[0,"rgba(255,255,255,.45)"],[1,"rgba(255,255,255,0)"]]);
  x.fillRect(0, 0, c.width, c.height);
  x.restore();
  // rainbow film near the rim
  if (x.createConicGradient){
    const cg = x.createConicGradient(0.4, o, o);
    [[0,"rgba(255,120,200,.05)"],[.1,"rgba(255,130,210,.6)"],[.2,"rgba(255,230,120,.55)"],[.3,"rgba(120,255,220,.45)"],[.42,"rgba(140,170,255,.1)"],
     [.6,"rgba(150,120,255,.1)"],[.7,"rgba(200,140,255,.5)"],[.8,"rgba(255,170,150,.5)"],[.9,"rgba(255,240,150,.4)"],[1,"rgba(255,120,200,.05)"]].forEach(([k, col]) => cg.addColorStop(k, col));
    x.strokeStyle = cg; x.lineWidth = R * 0.09; x.beginPath(); x.arc(o, o, R * 0.94, 0, 7); x.stroke();
  }
  x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = R * 0.022; x.beginPath(); x.arc(o, o, R * 0.985, 0, 7); x.stroke();
  // window reflection, upper left
  x.save(); x.translate(o - R * .4, o - R * .42); x.rotate(-0.75); x.scale(1, 0.55);
  x.fillStyle = radial(0, 0, 0, R * .32, [[0,"rgba(255,255,255,.95)"],[.45,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]);
  x.beginPath(); x.arc(0, 0, R * .32, 0, 7); x.fill(); x.restore();
  x.fillStyle = radial(o - R * .5, o - R * .52, 0, R * .07, [[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]]);
  x.beginPath(); x.arc(o - R * .5, o - R * .52, R * .07, 0, 7); x.fill();
  // soft rim highlight on the lit edge, small bounce light lower right
  x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = R * .045; x.lineCap = "round";
  x.beginPath(); x.arc(o, o, R * .86, Math.PI * 1.05, Math.PI * 1.42); x.stroke();
  x.fillStyle = radial(o + R * .58, o + R * .5, 0, R * .1, [[0,"rgba(255,255,255,.85)"],[1,"rgba(255,255,255,0)"]]);
  x.beginPath(); x.arc(o + R * .58, o + R * .5, R * .1, 0, 7); x.fill();
  return { img: c, R, o };
})();
const bubbles = Array.from({length: 24}, () => newBubble(Math.random()));
function newBubble(yFrac){
  const roll = Math.random();
  const r = roll < 0.6 ? 5 + Math.random() * 11 : roll < 0.92 ? 16 + Math.random() * 14 : 30 + Math.random() * 12;
  return { x: Math.random(), y: yFrac, r,
    v: 0.12 + Math.random() * 0.22, sw: Math.random() * 6, swA: 8 + Math.random() * 18, rot: Math.random() * 6 };
}
function drawBubbles(dt, front){
  for (let i = 0; i < bubbles.length; i++){
    const b = bubbles[i];
    if (front !== (b.r < 14)) continue;
    b.y -= b.v * dt / H * (1 + 30 / b.r); b.sw += 0.008 * dt;
    const px = b.x * W + Math.sin(b.sw) * b.swA, py = b.y * H;
    if (py < -b.r * 2){ bubbles[i] = newBubble(1 + Math.random() * 0.2); continue; }
    const k = b.r / BUB.R;
    ctx.save(); ctx.translate(px, py); ctx.scale(k, k);
    ctx.drawImage(BUB.img, -BUB.o, -BUB.o); ctx.restore();
  }
}
let last = performance.now(), smoothDt = 1;
function frame(now){
  const raw = Math.min(3, (now - last) / 16.67); last = now;
  smoothDt += (raw - smoothDt) * 0.12;   // average out uneven frames so motion never stutters
  const dt = smoothDt * (reduce ? 0.35 : 1);
  ctx.clearRect(0, 0, W, H);
  drawBubbles(dt, false);
  if (!fishPlaced && W > 0 && H > 0) placeFish();
  if (fishPlaced) for (const f of fish){ swim(f, dt); drawFish(ctx, f); }
  drawBubbles(dt, true);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
