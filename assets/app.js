// Rendering. Selected day is kept in the URL hash (#day3) so days are linkable.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function dayFromHash() {
  const m = location.hash.match(/^#day(\d)$/);
  const n = m ? +m[1] : 1;
  return PLAN.some((d) => d.dayNum === n) ? n : 1;
}

let activeDay = dayFromHash();
let openIdx = null;

function renderTabs() {
  const nav = document.getElementById("day-tabs");
  nav.innerHTML = PLAN.map((d) => `
    <button type="button" role="tab" class="tab${d.dayNum === activeDay ? " active" : ""}"
      aria-selected="${d.dayNum === activeDay}" data-day="${d.dayNum}">
      <span>${esc(d.tabLabel)}</span><small>${esc(d.tabSub)}</small>
    </button>`).join("");
  nav.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      location.hash = "day" + b.dataset.day; // triggers hashchange
    })
  );
}

function renderDay() {
  const day = PLAN.find((d) => d.dayNum === activeDay);
  document.getElementById("day-kicker").textContent = day.kicker;
  document.getElementById("day-title").textContent = day.title;
  const pill = document.getElementById("day-intensity");
  pill.hidden = !day.intensity;
  pill.textContent = { hard: "Hard day", easy: "Easier day", arms: "Arm day" }[day.intensity] || "";
  pill.className = "pill " + (day.intensity || "");
  const note = document.getElementById("day-note");
  note.hidden = !day.note;
  note.textContent = day.note || "";
  // long notes start collapsed
  let more = document.getElementById("note-more");
  if (!more) {
    more = Object.assign(document.createElement("button"), { id: "note-more", type: "button", className: "more" });
    note.after(more);
    more.addEventListener("click", () => {
      const clamped = note.classList.toggle("clamp");
      more.textContent = clamped ? "Show full note" : "Show less";
    });
  }
  const long = (day.note || "").length > 150;
  note.classList.toggle("clamp", long);
  more.hidden = !long;
  more.textContent = "Show full note";

  document.getElementById("exercise-list").innerHTML = day.exercises.map((ex, i) => {
    const open = openIdx === i;
    return `
    <article class="card${open ? " open" : ""}">
      <button type="button" class="row" aria-expanded="${open}" data-i="${i}">
        <span class="num">0${i + 1}</span>
        <span class="info">
          <span class="name">${esc(ex.name)}</span>
          <span class="meta"><span class="tag">${esc(ex.muscle)}</span>${ex.rir ? `<span class="tag rir">${esc(ex.rir)} RIR</span>` : ""}${ex.superset ? `<span class="tag ss">${esc(ex.superset)}</span>` : ""}${ex.technique ? `<span class="tag tech">${esc(ex.technique)}</span>` : ""}${ex.subNote ? `<span class="sub">${esc(ex.subNote)}</span>` : ""}</span>
        </span>
        <span class="sets">${esc(ex.setsReps)}</span>
        <svg class="chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div class="panel"><div class="panel-inner"><div class="detail">
        <div class="diagram-box">${getDiagramSVG(ex.diagram)}</div>
        <div>
          <h3>Key form cues (6'5" frame)</h3>
          <ul>${ex.cues.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
          <div class="links">
            <a class="btn primary" href="${ytSearch(ex.tutorialQuery)}" target="_blank" rel="noopener noreferrer">▶ Form tutorial</a>
            <a class="btn" href="${ex.shortsUrl ? esc(ex.shortsUrl) : ytSearch(ex.shortsQuery)}" target="_blank" rel="noopener noreferrer">Quick Shorts demo</a>
            ${ex.reelUrl ? `<a class="btn" href="${esc(ex.reelUrl)}" target="_blank" rel="noopener noreferrer">Instagram reel</a>` : ""}
          </div>
        </div>
      </div></div></div>
    </article>`;
  }).join("");

  const copyWrap = document.createElement("div");
  copyWrap.className = "links";
  copyWrap.style.margin = "14px 0 4px";
  copyWrap.innerHTML = `<button type="button" class="btn primary" id="copy-day">Copy day as markdown</button>`;
  document.getElementById("exercise-list").appendChild(copyWrap);
  document.getElementById("copy-day").addEventListener("click", async (e) => {
    const md = dayMarkdown(day);
    try { await navigator.clipboard.writeText(md); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = md; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    e.target.textContent = "Copied \u2713";
    setTimeout(() => { e.target.textContent = "Copy day as markdown"; }, 1600);
  });

  document.querySelectorAll("#exercise-list .row").forEach((b) =>
    b.addEventListener("click", () => {
      const i = +b.dataset.i;
      openIdx = openIdx === i ? null : i;
      renderDay();
    })
  );
}

function dayMarkdown(day) {
  const lines = [`# ${day.title}`, `_${day.kicker}_`, ""];
  if (day.note) lines.push(day.note, "");
  day.exercises.forEach((ex, i) => {
    const meta = [ex.setsReps, ex.rir ? `${ex.rir} RIR` : "", ex.muscle,
      ex.superset || "", ex.technique || "", ex.subNote || ""].filter(Boolean).join(" \u00b7 ");
    lines.push(`## ${i + 1}. ${ex.name}`, meta, "");
    (ex.cues || []).forEach((c) => lines.push(`- ${c}`));
    if (ex.tutorialQuery) lines.push(`- Form tutorial: ${ytSearch(ex.tutorialQuery)}`);
    lines.push(`- Shorts demo: ${ex.shortsUrl || ytSearch(ex.shortsQuery)}`, "");
  });
  return lines.join("\n").trim() + "\n";
}

function render() { renderTabs(); renderDay(); }

window.addEventListener("hashchange", () => { activeDay = dayFromHash(); openIdx = null; render(); window.scrollTo({ top: 0 }); });
render();

// Lift the header with a shadow once the page scrolls.
const hdr = document.querySelector(".site-header");
const onScroll = () => hdr.classList.toggle("raised", window.scrollY > 4);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
