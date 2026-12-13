const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString(undefined, { maximumFractionDigits: 1 });
const days = [...LOG].sort((a, b) => b.date.localeCompare(a.date)); // newest first
const dateLabel = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });

function current() {
  const m = location.hash.match(/^#(\d{4}-\d{2}-\d{2})$/);
  return days.find((d) => d.date === m?.[1]) || days[0];
}
const sum = (items, k) => items.reduce((a, i) => a + i[k], 0);

function renderDateNav(day) {
  const idx = days.indexOf(day); // days newest-first
  const todayIso = new Date().toLocaleDateString("en-CA");
  const WIN = 7;
  let start = Math.max(0, Math.min(idx - Math.floor(WIN / 2), days.length - WIN));
  const strip = days.slice(start, start + WIN).slice().reverse(); // oldest -> newest
  const tile = (d) => {
    const dt = new Date(d.date + "T12:00:00");
    const wd = dt.toLocaleDateString(undefined, { weekday: "short" });
    const mo = dt.toLocaleDateString(undefined, { month: "short" });
    const dot = d.date === todayIso ? '<span style="display:block;width:5px;height:5px;border-radius:50%;background:currentColor;margin:2px auto 0"></span>' : '<span style="display:block;height:7px"></span>';
    return `<button type="button" role="tab" class="tab${d === day ? " active" : ""}" aria-selected="${d === day}" data-d="${d.date}" style="flex:1 1 0;min-width:0;padding:6px 2px">
      <small>${esc(wd)}</small><span style="font-size:1.05em;font-weight:600">${dt.getDate()}</span><small>${esc(mo)}</small>${dot}
    </button>`;
  };
  const arrow = (label, target, disabled) =>
    `<button type="button" class="tab" data-d="${target || ""}" ${disabled ? "disabled" : ""} aria-label="${label}" style="flex:0 0 auto;padding:6px 10px;${disabled ? "opacity:.35" : ""}">${label === "Older day" ? "\u2039" : "\u203a"}</button>`;
  let html = `<div style="display:flex;gap:6px;align-items:stretch">`
    + arrow("Older day", days[idx + 1]?.date, idx >= days.length - 1)
    + strip.map(tile).join("")
    + arrow("Newer day", days[idx - 1]?.date, idx <= 0)
    + `</div>`;
  if (days.length > WIN) {
    html += `<div style="display:flex;gap:8px;align-items:center;margin-top:8px">
      <label style="font-size:.85em;opacity:.75">All days
        <select id="all-days" style="margin-left:6px;padding:4px 6px;border-radius:8px">
          ${days.map((d) => `<option value="${d.date}"${d === day ? " selected" : ""}>${esc(dateLabel(d.date))}</option>`).join("")}
        </select></label>
      ${day.date !== todayIso && days.some((d) => d.date === todayIso) ? `<button type="button" class="tab" data-d="${todayIso}" style="padding:4px 12px">Today</button>` : ""}
    </div>`;
  }
  const nav = document.getElementById("date-tabs");
  nav.innerHTML = html;
  nav.querySelectorAll("button[data-d]").forEach((b) =>
    b.addEventListener("click", () => { if (b.dataset.d) location.hash = b.dataset.d; }));
  const sel = document.getElementById("all-days");
  if (sel) sel.addEventListener("change", () => (location.hash = sel.value));
}

function render() {
  const day = current();
  const T = { kcal: sum(day.items, "kcal"), p: sum(day.items, "p"), c: sum(day.items, "c"), sugar: sum(day.items, "sugar"), f: sum(day.items, "f") };

  renderDateNav(day);

  document.getElementById("day-kicker").textContent = dateLabel(day.date);
  const kcalPct = Math.min(100, (T.kcal / TARGETS.kcal) * 100);
  const [pLo, pHi] = TARGETS.protein;
  const pPct = Math.min(100, (T.p / pHi) * 100);
  const pStatus = T.p > pHi ? "above range" : T.p >= pLo ? "in range" : "below range";

  document.getElementById("summary").innerHTML = `
    <div class="stat big"><span class="k">Calories</span><span class="v">${fmt(T.kcal)}</span><span class="t">target ~${TARGETS.kcal.toLocaleString()} kcal</span>
      <div class="bar"><i style="width:${kcalPct}%"></i></div></div>
    <div class="stat big"><span class="k">Protein</span><span class="v">${fmt(T.p)} g</span><span class="t">target ${pLo}–${pHi} g · ${pStatus}</span>
      <div class="bar"><i style="width:${pPct}%"></i></div></div>
    <div class="stat"><span class="k">Carbs</span><span class="v">${fmt(T.c)} g</span></div>
    <div class="stat"><span class="k">Fat</span><span class="v">${fmt(T.f)} g</span></div>
    <div class="stat"><span class="k">Added sugar</span><span class="v">${fmt(T.sugar)} g</span></div>`;

  document.getElementById("items").innerHTML = day.items.map((i) => `
    <article class="card food">
      <div class="row static">
        <span class="info"><span class="name">${esc(i.name)}</span><span class="sub block">${esc(i.portion)}</span>
          <span class="meta"><span class="tag rir">P ${fmt(i.p)} g</span><span class="tag">C ${fmt(i.c)} g</span><span class="tag">F ${fmt(i.f)} g</span><span class="tag tech">Sugar ${fmt(i.sugar)} g</span></span></span>
        <span class="sets">${fmt(i.kcal)} kcal</span>
      </div>
    </article>`).join("");

  const notes = document.getElementById("notes");
  notes.hidden = !day.notes?.length;
  notes.innerHTML = day.notes?.length ? `<h3>Takeaways</h3><ul>${day.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
}
window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); });
render();

const hdr = document.querySelector(".site-header");
const onScroll = () => hdr.classList.toggle("raised", window.scrollY > 4);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
