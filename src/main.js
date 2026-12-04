import {
  meta, verdict, externalAcademia, auburnAcademia, usenixPapers, usenixNote,
  soks, soksSynthesis, industry, directions, recommendation, contacts, plan, outreach,
  neurips, directionsVerdict, readingList,
} from "./data.js";

const el = (html) => {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const src = (url, label = "source") =>
  url ? `<a class="src" href="${url}" target="_blank" rel="noopener">${label}</a>` : "";

const sections = [
  { id: "verdict", n: "00", title: "Verdict" },
  { id: "external", n: "01", title: "Academia (external)" },
  { id: "auburn", n: "02", title: "Academia (Auburn)" },
  { id: "usenix", n: "03", title: "USENIX Security" },
  { id: "soks", n: "04", title: "SoKs & trends" },
  { id: "industry", n: "05", title: "Industry" },
  { id: "directions", n: "06", title: "Three directions" },
  { id: "recommendation", n: "07", title: "Recommendation & SoK call" },
  { id: "contacts", n: "08", title: "Who to talk to" },
  { id: "plan", n: "09", title: "Two-week plan" },
  { id: "outreach", n: "10", title: "Outreach drafts" },
  { id: "neurips", n: "11", title: "NeurIPS 2026 — who to meet" },
  { id: "reading", n: "12", title: "Reading list" },
];

/* ---------------- Nav ---------------- */
function renderNav() {
  const nav = document.getElementById("nav");
  nav.appendChild(el(`<div><h1>${esc(meta.title)}</h1><div class="tag">${esc(meta.asOf)} · single tool-using agent</div></div>`));
  sections.forEach((s) =>
    nav.appendChild(el(`<a href="#${s.id}" data-id="${s.id}"><span class="n">${s.n}</span>${esc(s.title)}</a>`))
  );
  document.getElementById("menuToggle").addEventListener("click", () =>
    nav.classList.toggle("open")
  );
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) nav.classList.remove("open");
  });
}

/* ---------------- Sections ---------------- */
function sec(id, kicker, title, inner) {
  return `<section id="${id}"><div class="kicker">${kicker}</div><h2>${title}</h2>${inner}</section>`;
}

function renderVerdict() {
  const why = verdict.why.map((w) => `<li>${esc(w)}</li>`).join("");
  return `
  <div class="hero" id="verdict">
    <div class="kicker">00 · Direct verdict</div>
    <h2>${esc(verdict.headline)}</h2>
    <p class="muted asof">${esc(meta.subtitle)}</p>
    <div class="verdict-box"><strong>Why.</strong><ul class="ticks">${why}</ul></div>
    <div class="verdict-box"><strong>The call on the SoK.</strong> ${esc(verdict.callOnSoK)}</div>
    <div class="verdict-box"><strong>Why it matters to industry.</strong> ${esc(verdict.industry)}</div>
    <div class="verdict-box"><strong>Contact first.</strong> ${esc(verdict.firstContact)}</div>
    <p class="muted" style="font-size:13px;margin-top:18px">${esc(meta.unit)}</p>
    <div class="callout" style="margin-top:14px">${esc(meta.caveat)}</div>
  </div>`;
}

function personCard(p) {
  const chip = p.kind
    ? `<span class="chip ${p.kind}">${p.kind}</span>`
    : "";
  return `<div class="card">
    <h3>${esc(p.name)} ${chip}<span class="affil">${esc(p.affil || p.dept || "")}</span></h3>
    <div class="body">${esc(p.work || p.brings)}</div>
    ${p.evidence ? `<div class="body muted">Evidence: ${esc(p.evidence)}</div>` : ""}
    <div class="links">${src(p.link)}${src(p.link2, "source 2")}</div>
    ${(p.note || p.confidence) ? `<div class="note">${esc(p.note || p.confidence)}</div>` : ""}
  </div>`;
}

function renderExternal() {
  return sec("external", "01 · Academia outside Auburn",
    "Who works directly on single-agent security",
    `<p class="muted">Green = direct security work. Orange = adjacent framing/safety.</p>
     ${externalAcademia.map(personCard).join("")}`);
}

function renderAuburn() {
  return sec("auburn", "02 · Academia at Auburn",
    "On-campus collaborators and what each brings",
    `<p class="muted">Affiliations verified where noted; <span class="chip inf">[inference]</span> marks fit I judged, not a stated fact.</p>
     ${auburnAcademia.map(personCard).join("")}`);
}

function renderUsenix() {
  const cards = usenixPapers.map((p) => `
    <div class="card">
      <h3><span class="rank">${p.rank}</span> ${esc(p.title)}</h3>
      <div class="affil muted">${esc(p.venue)}</div>
      <div class="field"><div class="label">Contribution</div>${esc(p.contribution)}</div>
      <div class="field"><div class="label">Main limitation</div>${esc(p.limitation)}</div>
      <div class="field"><div class="label">Open question</div>${esc(p.open)}</div>
      <div class="links">${src(p.link)}</div>
    </div>`).join("");
  return sec("usenix", "03 · USENIX Security",
    "Papers ranked by relevance to single-agent enforcement",
    `${cards}<div class="callout">${esc(usenixNote)}</div>`);
}

function renderSoks() {
  const cards = soks.map((s) => `
    <div class="card">
      <h3>${esc(s.title)}</h3>
      <div class="field"><div class="label">What it covers</div>${esc(s.covers)}</div>
      <div class="field"><div class="label">Gap it leaves</div>${esc(s.gap)}</div>
      <div class="links">${src(s.link)}</div>
    </div>`).join("");
  const synth = soksSynthesis.map((g) => `<li>${esc(g)}</li>`).join("");
  return sec("soks", "04 · SoKs & recent trends",
    "What is covered, and the three gaps worth synthesizing",
    `${cards}
     <div class="card" style="border-color:var(--accent)">
       <h3 style="color:var(--accent-2)">Where synthesis could produce a genuinely new finding</h3>
       <ul class="ticks">${synth}</ul>
     </div>`);
}

function renderIndustry() {
  const cards = industry.map((t) => `
    <div class="card">
      <h3>${esc(t.team)}</h3>
      <div class="field"><div class="label">Concrete problem</div>${esc(t.problem)}</div>
      <div class="field"><div class="label">Research hook</div>${esc(t.research)}</div>
      <div class="links">${src(t.link)}</div>
    </div>`).join("");
  return sec("industry", "05 · Industry",
    "Teams shipping agent-security controls, and the question each leaves open",
    cards);
}

function renderDirections() {
  const cols = ["Novelty", "Industry", "Evidence", "Feasibility", "Collaborators"];
  const keys = ["novelty", "industry", "evidence", "feasibility", "collaborators"];
  const rows = directions.map((d) => {
    const rec = d.name.includes("RECOMMENDED");
    const cells = keys.map((k) =>
      `<td class="score">${d[k]}<span class="bar" style="width:${d[k] * 10}px"></span></td>`).join("");
    return `<tr class="${rec ? "rec" : ""}">
      <td class="name">${esc(d.name)}</td>${cells}
    </tr>`;
  }).join("");
  const detail = directions.map((d) => `
    <div class="card ${d.name.includes("RECOMMENDED") ? "" : ""}">
      <h3>${esc(d.name)}</h3>
      <div class="field"><div class="label">Strongest competing work</div>${esc(d.competitor)}</div>
      <div class="field"><div class="label">What could make it unviable</div>${esc(d.unviable)}</div>
    </div>`).join("");
  return sec("directions", "06 · Three candidate directions",
    "Scored 1–5 (higher is better)",
    `<div class="table-wrap"><table>
       <thead><tr><th>Direction</th>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
       <tbody>${rows}</tbody>
     </table></div>${detail}`);
}

function renderRecommendation() {
  const r = recommendation;
  const rqs = r.rqs.map((q) => `<li>${esc(q)}</li>`).join("");
  return sec("recommendation", "07 · Recommendation & the SoK decision",
    esc(r.title),
    `<div class="verdict-box"><strong>One-sentence thesis.</strong> ${esc(r.thesis)}</div>
     <h3>Research questions</h3><ol class="rq">${rqs}</ol>
     <div class="card"><h3>Exact contribution beyond prior surveys</h3><p>${esc(r.contribution)}</p></div>
     <div class="grid2">
       <div class="card"><h3>Literature search & coding method</h3><p class="muted">${esc(r.litMethod)}</p></div>
       <div class="card"><h3>The experiment that tests the claim</h3><p class="muted">${esc(r.experiment)}</p></div>
     </div>
     <div class="callout"><strong>Paper type:</strong> ${esc(r.method)}</div>`);
}

function renderContacts() {
  const one = (c) => `<div class="card">
      <h3>${esc(c.name)}</h3>
      <div class="field"><div class="label">Why them</div>${esc(c.why)}</div>
      <div class="field"><div class="label">Specific ask</div>${esc(c.ask)}</div>
      <div class="links">${src(c.link)}</div>
    </div>`;
  return sec("contacts", "08 · Who to talk to",
    "Ranked Auburn contacts and external PhD students",
    `<h3>Auburn (ranked)</h3>${contacts.auburn.map(one).join("")}
     <h3 style="margin-top:24px">External PhD students / authors (ranked)</h3>${contacts.external.map(one).join("")}`);
}

function renderPlan() {
  const wk = (label, w) => `<div class="card">
      <h3>${label}</h3>
      <div class="field"><div class="label">Read</div><ul class="ticks">${w.read.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="field"><div class="label">Build / analyze</div><ul class="ticks">${w.build.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="gate"><strong>Continue / change signal.</strong> ${esc(w.continueIf)}</div>
    </div>`;
  return sec("plan", "09 · Two-week plan",
    "What to read, build, and the evidence that decides go/no-go",
    wk("Week 1 — reproduce & instrument", plan.week1) + wk("Week 2 — the two pilot results", plan.week2));
}

function mailBlock(m) {
  return `<div class="mail">
    <div class="hd">
      <button class="copy" data-body="${esc(m.body)}">copy</button>
      <span class="draftflag">draft — not sent</span><br/>
      <b>To:</b> ${esc(m.to)}<br/><b>Subject:</b> ${esc(m.subject)}
    </div>
    <pre>${esc(m.body)}</pre>
  </div>`;
}

function renderOutreach() {
  return sec("outreach", "10 · Outreach drafts",
    "Both left as drafts — review before sending",
    `<h3>Auburn contact</h3>${mailBlock(outreach.auburn)}
     <h3 style="margin-top:20px">External PhD student</h3>${mailBlock(outreach.external)}`);
}

function renderNeurips() {
  const person = (p) => `<div class="card">
      <h3>${esc(p.name)} <span class="affil">${esc(p.affil)}</span></h3>
      <div class="field"><div class="label">Relevant work</div>${esc(p.paper)}</div>
      <div class="field"><div class="label">Why / what to ask</div>${esc(p.why)}</div>
      <div class="note">Schedule: ${esc(p.status)}</div>
      <div class="links">${src(p.link)}</div>
    </div>`;
  const co = (c) => `<div class="card">
      <h3>${esc(c.org)} <span class="affil">${esc(c.who)}</span></h3>
      <div class="field"><div class="label">Talk / presence</div>${esc(c.talk)}</div>
      <div class="field"><div class="label">Why / what to ask</div>${esc(c.why)}</div>
      <div class="links">${src(c.link)}</div>
    </div>`;
  return sec("neurips", "11 · NeurIPS 2026 — who to meet",
    "Atlanta satellite (Dec 9–13) — targets, not confirmed slots",
    `<div class="callout">${esc(neurips.logistics)}</div>
     <div class="gate"><strong>Read this first.</strong> ${esc(neurips.warning)}</div>
     <div class="verdict-box"><strong>Anchor.</strong> ${esc(neurips.anchor)}</div>
     <h3 style="margin-top:22px">1 · Academia — professors & PhD students</h3>
     ${neurips.academia.map(person).join("")}
     <h3 style="margin-top:22px">2 · Companies — who & why</h3>
     ${neurips.company.map(co).join("")}
     <div class="callout"><strong>How to turn this into a real schedule:</strong> ${esc(neurips.howToConfirm)}</div>`);
}

function renderReading() {
  const v = directionsVerdict;
  const ranked = v.ranked.map((r) => `<div class="card">
      <h3>${esc(r.dir)} <span class="chip direct">${esc(r.call)}</span></h3>
      <div class="body">${esc(r.why)}</div>
    </div>`).join("");
  const tiers = ["Essential", "Important", "Foundational (skim for the principle)", "Verify before adding"];
  const items = tiers.map((t) => {
    const rows = readingList.filter((p) => p.tier === t);
    if (!rows.length) return "";
    const cards = rows.map((p) => `<div class="card">
        <h3>${esc(p.title)}</h3>
        <div class="affil muted">${esc(p.authors)} · ${esc(p.venue)} · <b>${esc(p.direction)}</b></div>
        <div class="body">${esc(p.why)}</div>
        <div class="links">${p.link ? src(p.link) : '<span class="muted" style="font-size:13px">no verified link — confirm citation</span>'}</div>
      </div>`).join("");
    return `<h3 style="margin-top:22px">${esc(t)}</h3>${cards}`;
  }).join("");
  return sec("reading", "12 · Reading list (filtered)",
    "Your three directions, ranked — and the papers tiered by priority",
    `<div class="verdict-box">${esc(v.intro)}</div>
     ${ranked}
     <div class="gate"><strong>Next step.</strong> ${esc(v.nextStep)}</div>
     ${items}`);
}

/* ---------------- Mount ---------------- */
function render() {
  renderNav();
  const app = document.getElementById("app");
  app.innerHTML =
    renderVerdict() + renderExternal() + renderAuburn() + renderUsenix() +
    renderSoks() + renderIndustry() + renderDirections() + renderRecommendation() +
    renderContacts() + renderPlan() + renderOutreach() + renderNeurips() + renderReading();

  // copy buttons
  app.querySelectorAll(".copy").forEach((b) =>
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.body);
        const t = b.textContent; b.textContent = "copied ✓";
        setTimeout(() => (b.textContent = t), 1400);
      } catch { b.textContent = "select & copy"; }
    })
  );

  // scroll spy
  const links = [...document.querySelectorAll(".nav a")];
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.dataset.id === en.target.id));
      }
    });
  }, { rootMargin: "-20% 0px -70% 0px" });
  sections.forEach((s) => {
    const node = document.getElementById(s.id);
    if (node) obs.observe(node);
  });
}

render();
