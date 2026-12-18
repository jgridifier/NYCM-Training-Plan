const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const $ = (id) => document.getElementById(id);
const { groups } = PAGE;
// A page is either one session (PAGE.exercises) or several days (PAGE.days, selected via #hash).
const days = PAGE.days || [{ key: "all", kicker: PAGE.kicker, heading: PAGE.heading, exercises: PAGE.exercises }];
const dayFromHash = () => days.find((d) => "#" + d.key === location.hash) || days[0];
const setsLabel = (e) => e.setsLabel || e.sets;

// ---- static parts
$("chips").innerHTML = PAGE.chips.map((c) => `<span class="chip${c.accent ? " accent" : ""}">${esc(c.k)}: <b>${esc(c.v)}</b></span>`).join("");
document.title = `${PAGE.title} · NYCM Training Plan`;
$("page-title").textContent = PAGE.title;
$("rules").innerHTML = PAGE.rules.map((r) => `<div class="rule ${r.tone}"><h4>${esc(r.title)}</h4><p>${esc(r.body)}</p></div>`).join("");
$("intro").textContent = PAGE.intro;
$("extras").innerHTML = PAGE.extras.map((x) => `<section class="rules"><h3>${esc(x.title)}</h3><ul>${x.items.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></section>`).join("");
const arrow = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>`;
$("swaps").innerHTML = (PAGE.swaps || []).map((s) => `
  <div class="swap${s.skip ? " skip" : ""}"><div class="from">${esc(s.from)}</div>
    <div class="to">${arrow}<span>${esc(s.to)}</span></div><div class="keep">${esc(s.keep)}</div></div>`).join("");
$("swaps-wrap").hidden = !PAGE.swaps;

function setOpen(card, open) {
  card.classList.toggle("open", open);
  card.querySelector(".row").setAttribute("aria-expanded", open);
}

// ---- parts that change with the selected day
function render() {
  const day = dayFromHash();
  const exercises = day.exercises;
  const totalSets = exercises.reduce((a, e) => a + e.sets, 0);
  const bySet = Object.keys(groups)
    .map((k) => ({ k, n: exercises.filter((e) => e.group === k).reduce((a, e) => a + e.sets, 0) }))
    .filter((b) => b.n > 0);

  $("sub").textContent = `${PAGE.subPrefix} · ${PAGE.days ? day.tab + " · " : ""}${totalSets} working sets`;
  $("page-kicker").textContent = day.kicker;
  $("page-heading").textContent = day.heading;

  if ($("week") && PAGE.week) {
    $("week").hidden = false;
    $("week").innerHTML = PAGE.week.map((w) => w.key
      ? `<a class="wd${w.key === day.key ? " on" : ""}" href="#${w.key}"><b>${esc(w.d)}</b><span>${esc(w.t)}</span></a>`
      : `<div class="wd off"><b>${esc(w.d)}</b><span>${esc(w.t)}</span></div>`).join("");
  }

  $("map").innerHTML = `
    <div class="map-head"><h3>Session map</h3><span class="map-total"><b>${totalSets}</b> working sets · ${exercises.length} exercises</span></div>
    <div class="split" role="img" aria-label="${bySet.map((b) => `${groups[b.k].label} ${b.n} sets`).join(", ")}">
      ${bySet.map((b) => `<i style="flex:${b.n};background:${groups[b.k].color}"></i>`).join("")}
    </div>
    <div class="legend">
      ${bySet.map((b) => `<span><i style="background:${groups[b.k].color}"></i>${esc(groups[b.k].label)} · ${b.n} sets (${Math.round((b.n / totalSets) * 100)}%)</span>`).join("")}
    </div>
    ${PAGE.diagramLegend ? `<div class="legend"><span><i class="bnd"></i>Mini band</span><span><i class="dot"></i>Left leg, unloaded</span></div>` : ""}
    ${exercises.map((e, i) => `
      <button type="button" class="mrow" data-i="${i}" aria-label="Open ${esc(e.name)}">
        <span class="n">${pad(i + 1)}</span><span class="t">${esc(e.name)}</span><span class="r">${setsLabel(e)} × ${esc(e.reps)}</span>
        <span class="tiles">${Array.from({ length: e.sets }, () => `<i style="background:${groups[e.group].color}"></i>`).join("")}</span>
      </button>`).join("")}`;

  $("list").innerHTML = exercises.map((e, i) => `
    ${e.section && e.section !== (exercises[i - 1] || {}).section ? `<div class="sect">${esc(e.section)}</div>` : ""}<article class="card" id="ex${i}">
      <button type="button" class="row" aria-expanded="false">
        <span class="num">${pad(i + 1)}</span>
        <span class="info"><span class="name">${esc(e.name)}</span>
          <span class="meta"><span class="tag" style="background:color-mix(in srgb,${groups[e.group].color} 18%,transparent);color:var(--fg)">${esc(e.muscle)}</span><span class="tag rest">${esc(e.rest)} rest</span></span></span>
        <span class="sets">${setsLabel(e)} × ${esc(e.reps)}</span>
        <svg class="chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div class="panel"><div class="panel-inner"><div class="detail">
        <div class="diagram-box">${getDiagramSVG(e.diagram)}<div class="dots" aria-label="${setsLabel(e)} sets">${Array.from({ length: e.sets }, () => `<i style="background:${groups[e.group].color}"></i>`).join("")}</div></div>
        <div>
          <h3>How to do it</h3>
          <ul>${e.cues.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
          <div class="links">
            <a class="btn primary" href="${yt(e.tutorialQuery)}" target="_blank" rel="noopener noreferrer">▶ Form tutorial</a>
            <a class="btn" href="${yt(e.shortsQuery)}" target="_blank" rel="noopener noreferrer">Shorts demo</a>
          </div>
        </div>
      </div></div></div>
    </article>`).join("");

  document.querySelectorAll("#list .row").forEach((b) => b.addEventListener("click", () => {
    const card = b.closest(".card");
    setOpen(card, !card.classList.contains("open"));
  }));
  document.querySelectorAll(".mrow").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#list .card").forEach((c) => setOpen(c, false));
    const card = $("ex" + b.dataset.i);
    setOpen(card, true);
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
  }));
}

render();
window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); });

const hdr = document.querySelector(".site-header");
const onScroll = () => hdr.classList.toggle("raised", window.scrollY > 4);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
document.querySelector(".sitenav [aria-current]")?.scrollIntoView({ inline: "center", block: "nearest" });
