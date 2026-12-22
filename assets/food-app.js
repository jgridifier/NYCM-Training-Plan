const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString(undefined, { maximumFractionDigits: 1 });
const days = [...LOG].sort((a, b) => b.date.localeCompare(a.date)); // newest first
const dateLabel = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });

function current() {
  const m = location.hash.match(/^#(\d{4}-\d{2}-\d{2})$/);
  return days.find((d) => d.date === m?.[1]) || days[0];
}
const sum = (items, k) => items.reduce((a, i) => a + (i[k] || 0), 0);

// Per-day kcal range: parsed from the day label, e.g. "(target ~3,400–3,600 kcal)".
const targetsFor = (day) => TARGETS.find((t) => day.date >= t.from) || TARGETS[TARGETS.length - 1];
function kcalRange(day) {
  const m = (day.label || "").match(/([\d,]{4,})\s*[–-]\s*([\d,]{4,})/);
  if (m) return [+m[1].replace(/,/g, ""), +m[2].replace(/,/g, "")];
  return targetsFor(day).kcal;
}

function renderDateNav(day) {
  const idx = days.indexOf(day);
  const todayIso = new Date().toLocaleDateString("en-CA");
  const WIN = 7;
  const start = Math.max(0, Math.min(idx - Math.floor(WIN / 2), days.length - WIN));
  const strip = days.slice(start, start + WIN).slice().reverse();
  const tile = (d) => {
    const dt = new Date(d.date + "T12:00:00");
    const wd = dt.toLocaleDateString(undefined, { weekday: "short" });
    const mo = dt.toLocaleDateString(undefined, { month: "short" });
    const dot = d.date === todayIso
      ? '<span style="display:block;width:5px;height:5px;border-radius:50%;background:currentColor;margin:2px auto 0"></span>'
      : '<span style="display:block;height:7px"></span>';
    return `<button type="button" role="tab" class="tab${d === day ? " active" : ""}" aria-selected="${d === day}" data-d="${d.date}" style="flex:1 1 0;min-width:0;padding:4px 2px;text-align:center;line-height:1.25">
      <small>${esc(wd)}</small><span style="display:block;font-size:1.05em;font-weight:600">${dt.getDate()}</span><small>${esc(mo)}</small>${dot}
    </button>`;
  };
  const arrow = (label, target, disabled) =>
    `<button type="button" class="tab" data-d="${target || ""}" ${disabled ? "disabled" : ""} aria-label="${label}" style="flex:0 0 auto;padding:4px 10px;text-align:center;${disabled ? "opacity:.35" : ""}">${label === "Older day" ? "‹" : "›"}</button>`;
  let html = `<div style="display:flex;gap:6px;align-items:stretch">`
    + arrow("Older day", days[idx + 1]?.date, idx >= days.length - 1)
    + strip.map(tile).join("")
    + arrow("Newer day", days[idx - 1]?.date, idx <= 0)
    + `</div>`;
  if (days.length > WIN) {
    html += `<div style="display:flex;gap:8px;align-items:center;margin-top:8px">
      <label style="font-size:.85em;color:var(--muted)">All days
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

function totals(day) {
  return { kcal: sum(day.items, "kcal"), p: sum(day.items, "p"), c: sum(day.items, "c"),
           sugar: sum(day.items, "sugar"), f: sum(day.items, "f"), fiber: sum(day.items, "fiber") };
}

function statCard(label, value, sub, pct, over) {
  return `<div class="stat big"><span class="k">${label}</span><span class="v">${value}</span><span class="t">${sub}</span>
    <div class="bar"><i style="width:${Math.min(100, pct)}%${over ? ";background:#D97706" : ""}"></i></div></div>`;
}

function render() {
  const day = current();
  const T = totals(day);
  const goal = targetsFor(day);
  renderDateNav(day);
  document.getElementById("day-kicker").textContent = dateLabel(day.date) + (day.label ? " · " + day.label.replace(/\s*\(target[^)]*\)/, "") : "");

  const [kLo, kHi] = kcalRange(day);
  const kSub = T.kcal > kHi ? `${fmt(T.kcal - kHi)} over` : T.kcal >= kLo ? "in range" : `${fmt(kLo - T.kcal)}–${fmt(kHi - T.kcal)} to go`;
  const [pLo, pHi] = goal.protein;
  const pSub = T.p > pHi ? "above range" : T.p >= pLo ? "in range" : `${fmt(pLo - T.p)} g to go`;
  const fSub = T.f > goal.fatCap ? `${fmt(T.f - goal.fatCap)} g over cap` : `${fmt(goal.fatCap - T.f)} g headroom`;
  const sSub = T.sugar > goal.sugarCap ? `${fmt(T.sugar - goal.sugarCap)} g over cap` : `${fmt(goal.sugarCap - T.sugar)} g headroom`;
  const fibSub = T.fiber >= goal.fiberFloor ? "floor met" : `${fmt(goal.fiberFloor - T.fiber)} g to ~${goal.fiberFloor} g floor`;

  document.getElementById("summary").innerHTML =
    statCard("Calories", fmt(T.kcal), `target ${kLo.toLocaleString()}–${kHi.toLocaleString()} · ${kSub}`, (T.kcal / kHi) * 100, T.kcal > kHi)
    + statCard("Protein", fmt(T.p) + " g", `target ${pLo}–${pHi} g · ${pSub}`, (T.p / pHi) * 100, false)
    + statCard("Fat", fmt(T.f) + " g", `soft cap ${goal.fatCap} g · ${fSub}`, (T.f / goal.fatCap) * 100, T.f > goal.fatCap)
    + statCard("Added sugar", fmt(T.sugar) + " g", `soft cap ${goal.sugarCap} g · ${sSub}`, (T.sugar / goal.sugarCap) * 100, T.sugar > goal.sugarCap)
    + `<div class="stat"><span class="k">Carbs</span><span class="v">${fmt(T.c)} g</span>${goal.carbs ? `<span class="t">target ${goal.carbs[0]}–${goal.carbs[1]} g</span>` : ""}</div>`
    + statCard("Fiber", fmt(T.fiber) + " g", fibSub, (T.fiber / goal.fiberFloor) * 100, false);

  document.getElementById("items").innerHTML = `
    <div class="food-table-wrap"><table class="food-table">
      <thead><tr><th>Item</th><th>kcal</th><th>P</th><th>C</th><th>Sugar</th><th>Fat</th><th>Fiber</th></tr></thead>
      <tbody>${day.items.map((i) => `<tr>
        <td><span class="name">${esc(i.name)}</span><span class="sub block">${esc(i.portion)}</span></td>
        <td data-l="kcal">${fmt(i.kcal)}</td><td data-l="P">${fmt(i.p)}</td><td data-l="C">${fmt(i.c)}</td><td data-l="Sugar">${fmt(i.sugar)}</td><td data-l="Fat">${fmt(i.f)}</td><td data-l="Fiber">${fmt(i.fiber || 0)}</td>
      </tr>`).join("")}</tbody>
      <tfoot><tr><td>Total</td><td data-l="kcal">${fmt(T.kcal)}</td><td data-l="P">${fmt(T.p)}</td><td data-l="C">${fmt(T.c)}</td><td data-l="Sugar">${fmt(T.sugar)}</td><td data-l="Fat">${fmt(T.f)}</td><td data-l="Fiber">${fmt(T.fiber)}</td></tr></tfoot>
    </table></div>
    <div class="links" style="margin:14px 0 4px"><button type="button" class="btn primary" id="copy-day">Copy day as markdown</button></div>`;

  document.getElementById("copy-day").addEventListener("click", async (e) => {
    const md = dayMarkdown(day, T, [kLo, kHi]);
    try { await navigator.clipboard.writeText(md); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = md; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    e.target.textContent = "Copied ✓";
    setTimeout(() => { e.target.textContent = "Copy day as markdown"; }, 1600);
  });

  const notes = document.getElementById("notes");
  notes.hidden = !day.notes?.length;
  notes.innerHTML = day.notes?.length ? `<h3>Takeaways</h3><ul>${day.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "";
}

function dayMarkdown(day, T, [kLo, kHi]) {
  const goal = targetsFor(day);
  const lines = [`# Food log — ${dateLabel(day.date)}`, day.label || "", "",
    "| Item | Portion | kcal | P | C | Sugar | Fat | Fiber |",
    "|---|---|---:|---:|---:|---:|---:|---:|"];
  day.items.forEach((i) => lines.push(
    `| ${i.name} | ${i.portion} | ${fmt(i.kcal)} | ${fmt(i.p)} | ${fmt(i.c)} | ${fmt(i.sugar)} | ${fmt(i.f)} | ${fmt(i.fiber || 0)} |`));
  lines.push(`| **Total** | | **${fmt(T.kcal)}** | **${fmt(T.p)}** | **${fmt(T.c)}** | **${fmt(T.sugar)}** | **${fmt(T.f)}** | **${fmt(T.fiber)}** |`, "",
    `Targets: ${kLo.toLocaleString()}–${kHi.toLocaleString()} kcal · protein ${goal.protein[0]}–${goal.protein[1]} g · fat ≤${goal.fatCap} g · added sugar ≤${goal.sugarCap} g · fiber ~${goal.fiberFloor} g+`);
  if (day.notes?.length) lines.push("", ...day.notes.map((n) => `- ${n}`));
  return lines.join("\n") + "\n";
}

window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); });
render();

const hdr = document.querySelector(".site-header");
const onScroll = () => hdr.classList.toggle("raised", window.scrollY > 4);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
