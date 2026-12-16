{
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ICON = {
  cable:'<path d="M6 3v5M10 3v5M5 8h6v4l-2 2v3c0 3 2 4 5 4s5-1 5-4V8"/><path d="M17 3v5M15 8h4"/>',
  charger:'<rect x="6" y="9" width="12" height="12" rx="3"/><path d="M10 4v5M14 4v5"/>',
  power:'<rect x="7" y="3" width="10" height="18" rx="3"/><path d="M10 8h4M10 11h4"/>',
  buds:'<path d="M5 13a7 7 0 0 1 14 0v4"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/>',
  aux:'<path d="M12 2v6M9 8h6v5l-3 3-3-3z"/><path d="M12 16v6"/>',
  hub:'<rect x="3" y="9" width="18" height="7" rx="2"/><path d="M7 12.5h2M11 12.5h2M15 12.5h2M12 9V4"/>',
  holder:'<rect x="8" y="2" width="8" height="13" rx="2"/><path d="M5 9v3a7 7 0 0 0 14 0V9M12 19v3M8 22h8"/>',
  speaker:'<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14" r="3"/><circle cx="12" cy="7.5" r="1"/>',
  case:'<rect x="7" y="2" width="10" height="20" rx="3"/><rect x="9" y="4" width="4" height="5" rx="1.5"/>',
  tech:'<path d="M14 8a5 5 0 1 0-5 5h3l5 5v-6"/><circle cx="9" cy="8" r="2"/>',
  watch:'<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6V2h6v4M9 18v4h6v-4"/>',
  car:'<path d="M5 16V11l2-5h10l2 5v5"/><rect x="3" y="11" width="18" height="6" rx="2"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/>',
  gift:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-5-6-4-5-1M12 9c2-5 6-4 5-1"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]||""}</svg>`;
const ids = CATEGORIES.map(c => c.id);
let view = "", sub = "", q = "", gfor = "women", gpage = false;
const GN = {women:"Әйелдерге", men:"Ерлерге"};
const sel = {};
let list = {};
try { list = JSON.parse(localStorage.getItem("tranyoo-list") || "{}"); } catch (e) {}
const save = () => { try { localStorage.setItem("tranyoo-list", JSON.stringify(list)); } catch (e) {} };

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === "home") { q = ""; $("#q").value = ""; }
  view = ids.includes(h) ? h : ""; sub = "";
  gpage = h === "gifts";
  draw(); window.scrollTo(0, 0);
}
function card(p, i) {
  const k = sel[i] || 0, v = p.v[k], inList = !!list[p.name + '|' + v.m];
  const lab = p.v.map(x => x.t || x.m), uniq = new Set(lab).size === lab.length;
  return `<article class="card">
    <div class="ph${/images\/n\//.test(v.img)?" full":""}"><img src="${esc(v.img)}" alt="${esc(p.name)}" loading="lazy"></div>
    <div class="info">
      <h4>${esc(p.name)}</h4>
      <span class="model">${esc(v.m)}</span>
      ${p.v.length > 6 ? `<select class="vsel" data-i="${i}" aria-label="Модель">${p.v.map((x, j) => `<option value="${j}"${j===k?" selected":""}>${esc(uniq ? lab[j] : x.m)}</option>`).join("")}</select>` : p.v.length > 1 ? `<div class="vars">${p.v.map((x, j) => `<button class="var${j===k?" on":""}" data-i="${i}" data-j="${j}">${esc(uniq ? lab[j] : x.m)}</button>`).join("")}</div>` : ""}
      ${(p.v.length === 1 || !uniq) && v.t ? `<span class="spec">${esc(v.t)}</span>` : ""}
      ${v.col && v.col.length ? `<span class="cols">${esc(v.col.join(", "))}</span>` : ""}
      ${p.feat ? `<span class="feat">${esc(p.feat)}</span>` : ""}
      ${(v.p || p.price) ? `<b class="pprice">${esc(v.p || p.price)}</b>` : ""}
      <button class="ask${inList?" in":""}" data-i="${i}">${inList ? "Таңдалды ✓" : "Таңдау"}</button>
    </div></article>`;
}
function drawCats() {
  $("#cats").innerHTML = `<a class="cat homec${!view&&!gpage?" on":""}" href="#home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></svg>Басты бет</a>` + CATEGORIES.map(c => `<a class="cat${c.id===view?" on":""}" href="#${esc(c.id)}">${svg(c.icon)}${esc(c.name)}</a>`).join("") + `<a class="cat${gpage?" on":""}" href="#gifts">${svg("gift")}Сыйлық бокстар</a>`;
}
const gbox = g => `<article class="gbox">
    <img class="gmain" src="${esc(g.img)}" alt="" loading="lazy">
    <h4>${esc(g.name)}</h4>
    <div class="gimgs">${g.items.map(x => `<img src="${esc(x.img)}" alt="" loading="lazy">`).join("")}</div>
    <ul>${g.items.map(x => `<li>${esc(x.name)}</li>`).join("")}</ul>
    ${g.extra ? `<p class="gx">🎁 ${esc(g.extra)}</p>` : ""}
    <div class="gfoot">${g.price ? `<b class="gp">${esc(g.price)}</b>` : ""}<button class="ask gift${list[g.id]?" in":""}" data-g="${esc(g.id)}">${list[g.id] ? "Таңдалды ✓" : "Таңдау"}</button></div></article>`;
function drawHome() {
  $("#tiles").innerHTML = CATEGORIES.map(c => `<a class="tile" href="#${esc(c.id)}"><img src="${esc(c.img)}" alt="" loading="lazy"><b>${esc(c.name)}</b></a>`).join("");
  $("#hits").innerHTML = PRODUCTS.map((p, i) => [p, i]).filter(([p]) => p.hit).map(([p, i]) => card(p, i)).join("");
  $("#gtabs").innerHTML = Object.entries(GN).map(([k, n]) => `<button class="gt${k===gfor?" on":""}" data-g="${k}">${n}</button>`).join("");
  $("#gboxes").innerHTML = GIFTS.filter(g => g.for === gfor).map(gbox).join("");
  $("#carImgs").innerHTML = PRODUCTS.filter(p => p.cat === "car").slice(0, 3).map(p => `<img src="${esc(p.img)}" alt="" loading="lazy">`).join("");
}
function draw() {
  drawCats();
  const t = q.trim().toLowerCase(), gp = gpage && !t, home = !view && !t && !gp;
  $("#home").hidden = !home; $("#view").hidden = home || gp; $("#giftPage").hidden = !gp;
  if (gp) { $("#gpAll").innerHTML = Object.keys(GN).map(k => `<section class="gpsec"><h3>${GN[k]}</h3><div class="gboxes">${GIFTS.filter(g => g.for === k).map(gbox).join("")}</div></section>`).join(""); return; }
  if (home) { drawHome(); return; }
  const c = CATEGORIES.find(x => x.id === view);
  $("#vtitle").textContent = t ? "Іздеу нәтижесі" : c.name;
  $("#vnote").textContent = !t && c.note ? c.note : ""; $("#vnote").hidden = !!t || !c.note;
  const tiles = !t && c.subs.length;
  const cards = list2 => list2.map(([p, i]) => card(p, i)).join("");
  const all = PRODUCTS.map((p, i) => [p, i]);
  $("#stiles").innerHTML = tiles ? c.subs.map(s => { const f = PRODUCTS.find(p => p.cat === c.id && p.sub === s && p.hit) || PRODUCTS.find(p => p.cat === c.id && p.sub === s); const n = PRODUCTS.filter(p => p.cat === c.id && p.sub === s).length; if (!f) return ""; const tile = `<button class="stile${s===sub?" on":""}" data-s="${esc(s===sub?"":s)}"><img src="${esc(f.img)}" alt="" loading="lazy"><b>${esc(s)}</b><span>${n}</span></button>`; return s === sub ? tile + `<div class="sexp grid">${cards(all.filter(([p]) => p.cat === c.id && p.sub === s))}</div>` : tile; }).join("") : "";
  $("#subs").innerHTML = "";
  $("#stiles").classList.toggle("pick", !!tiles);
  const items = tiles ? [] : all.filter(([p]) => t
    ? (p.name + " " + p.v.map(x => x.m + " " + x.t).join(" ")).toLowerCase().includes(t)
    : p.cat === view);
  $("#grid").innerHTML = cards(items);
  $("#empty").hidden = tiles || items.length > 0;
}
function drawList() {
  const keys = Object.keys(list);
  $("#listCount").textContent = keys.length;
  $("#list").innerHTML = keys.length ? keys.map(m => `<div class="li"><img src="${esc(list[m].img)}" alt=""><div><b>${esc(list[m].name)}</b><span>${esc(list[m].sub || m)}</span></div><button class="rm" data-m="${esc(m)}" aria-label="Өшіру">×</button></div>`).join("") : '<p class="empty">Әлі ештеңе таңдалмады</p>';
  $("#hint").textContent = SHOP.whatsapp ? "Тізім WhatsApp-та өзі жазылады." : "WhatsApp нөмірі жақында қосылады.";
}
let tt;
const toast = m => { const e = $("#toast"); e.textContent = m; e.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("show"), 1600); };

document.addEventListener("click", e => {
  const s = e.target.closest(".sub,.stile"); if (s) { sub = s.dataset.s; draw(); const o = document.querySelector(".stile.on"); if (o) o.scrollIntoView({block: "start", behavior: "smooth"}); return; }
  const v = e.target.closest(".var"); if (v) { sel[v.dataset.i] = +v.dataset.j; draw(); return; }
  const g = e.target.closest(".gt"); if (g) { gfor = g.dataset.g; draw(); return; }
  const a = e.target.closest(".ask");
  if (a) {
    if (a.dataset.g) {
      const b = GIFTS.find(x => x.id === a.dataset.g);
      if (list[b.id]) delete list[b.id]; else { list[b.id] = { name: "Сыйлық: " + b.name, sub: b.items.map(x => x.m).join(", "), img: b.items[0].img }; toast("Таңдалды"); }
    } else {
      const p = PRODUCTS[a.dataset.i], x = p.v[sel[a.dataset.i] || 0];
      const key = p.name + '|' + x.m;
      if (list[key]) delete list[key]; else { list[key] = { name: p.name, sub: x.m + (x.t ? " · " + x.t : ""), img: x.img }; toast("Таңдалды"); }
    }
    save(); drawList(); draw(); return;
  }
  const r = e.target.closest(".rm"); if (r) { delete list[r.dataset.m]; save(); drawList(); draw(); }
});
document.addEventListener("change", e => { const v = e.target.closest(".vsel"); if (v) { sel[v.dataset.i] = +v.value; draw(); } });
$("#q").addEventListener("input", e => { q = e.target.value; draw(); });
const open = o => { $("#drawer").classList.toggle("open", o); $("#drawer").setAttribute("aria-hidden", !o); };
$("#listOpen").addEventListener("click", () => open(true));
$("#listClose").addEventListener("click", () => open(false));
$("#shade").addEventListener("click", () => open(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") open(false); });
window.addEventListener("hashchange", route);

const wa = SHOP.whatsapp ? `https://wa.me/${encodeURIComponent(SHOP.whatsapp)}` : "";
if (wa) { $("#wa").href = wa; $("#wa").hidden = false; }
const ct = [];
if (SHOP.whatsapp) ct.push(`<a href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>`);
if (SHOP.instagram) ct.push(`<a href="https://instagram.com/${esc(SHOP.instagram)}" target="_blank" rel="noopener">Instagram</a>`);
$("#contacts").innerHTML = ct.join("");

$("#send").addEventListener("submit", e => {
  e.preventDefault();
  const keys = Object.keys(list);
  if (!keys.length) { toast("Әлі ештеңе таңдалмады"); return; }
  const n = $("#fName").value.trim(), ph = $("#fPhone").value.trim();
  const text = "Сәлеметсіз бе! Мына тауарлар қызықтырады:\n" + keys.map((m, i) => `${i + 1}. ${list[m].name} — ${list[m].sub || m}`).join("\n") + (n ? `\n\nАты: ${n}` : "") + (ph ? `\nТелефон: ${ph}` : "");
  if (!wa) { toast("WhatsApp нөмірі әлі қосылмаған"); return; }
  const u = wa + "?text=" + encodeURIComponent(text);
  if (!window.open(u, "_blank")) location.href = u;
});
route(); drawList();
// Жеткізу шарты
if (SHOP.delivery) { $("#ship").innerHTML = SHOP.delivery.map(t => `<span>${esc(t)}</span>`).join(""); $("#shipHint").textContent = SHOP.delivery.join(" · "); $("#fship").textContent = SHOP.delivery.join(" · "); }
// Төменгі байланыс
$("#phones").innerHTML = (SHOP.phones || []).length ? SHOP.phones.map(n => `<a href="tel:${esc(n.replace(/[^+\d]/g, ""))}">${esc(n)}</a>`).join("") : "<span>Нөмір жақында қосылады</span>";
if (wa) $("#waFoot").href = wa; else $("#waFoot").hidden = true;
}
