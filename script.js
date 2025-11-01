// Data
const PROJECTS = [
  {
    title: "Finance System Quality – D365 F&O (RCN)",
    blurb: "Planned and supported end‑to‑end testing for core finance modules (AP, AR, Procurement, GL, Fixed Assets, VAT). Facilitated UAT with SMEs, ran defect triage, and reported progress via ADO dashboards.",
    highlights: [
      "Designed UAT scenarios from end‑user perspective",
      "Maintained traceability and entry/exit criteria in ADO",
      "Reduced defect leakage across cycles via root‑cause insights"
    ],
    tags: ["D365 F&O", "UAT", "ADO"],
    cta: { label: "Case Study (Read)", url: "#rcn-case" }
  },
  {
    title: "Retail Web – Functional & Regression (Infosys)",
    blurb: "Delivered cross‑browser regression suites for a retail web platform. Owned smoke tests, release sign‑off, and defect lifecycle in Jira. Automated happy paths using Selenium.",
    highlights: [
      "Built stable smoke/regression packs",
      "Clear, reproducible defect steps and swift triage",
      "Mobile sanity on common device profiles"
    ],
    tags: ["Selenium", "Jira", "Regression"],
    cta: { label: "Mini Report", url: "#infosys-report" }
  },
  {
    title: "Sample UAT Project – OrangeHRM Demo",
    blurb: "Public demo site used to showcase my full QA workflow: micro test plan, scenario design, execution log, and defect report with evidence.",
    highlights: [
      "10+ UAT scenarios with acceptance criteria",
      "Defect report with severity/priority rationale",
      "Test summary with risk‑based recommendations"
    ],
    tags: ["UAT", "Defect Report", "Web"],
    cta: { label: "Open Showcase", url: "#orangehrm" }
  },
  {
    title: "Data Quality & Analytics – NHANES Diabetes (Side)",
    blurb: "A data‑quality‑first review of a health dataset. Validated joins, null handling, and label consistency; produced QA checks before ML steps.",
    highlights: [
      "Data validation SQL checklist",
      "Profiling & outlier flags",
      "Reproducible notebook with tests"
    ],
    tags: ["Data QA", "SQL", "Python"],
    cta: { label: "GitHub Repo", url: "https://github.com/kkniranjan/NHANES-Diabetes-Prediction-using-Machine-Learning-and-HPC-technique" }
  }
];

const DOCS = {
  plan: `Purpose: Ensure fit‑for‑purpose delivery with risk‑based depth.
Scope: Web + ERP flows; Interfaces: APIs, Data Migration.
Approach: UAT + System + Regression; coverage via ADO traceability.
Risks: Env stability; Data readiness; Mitigation: smoke gates, dry runs.`,
  cases: `UC‑AP‑001: Create supplier invoice (PO matched) → 3‑way match → Auto‑approval → Post.
UC‑PR‑004: Raise non‑PO invoice → Approval rule → VAT validation → Post.
UC‑GL‑009: Month‑end journal upload → Review → Post → Report.`,
  bugs: `RCN‑BUG‑027: VAT miscalc on non‑PO invoice (Severity: High, Priority: P1).
Steps: create non‑PO, set VAT 20%, totals mismatch.
Expected: VAT = 20% of net. Status: Fixed; Evidence: screenshot link.`,
  summary: `Executed: 86; Passed: 78; Failed: 6; Blocked: 2.
Top risks closed: approval rules, data import mapping.
Go‑Live Gate: Proceed with caveat on env refresh cadence.`
};

// Render projects
const grid = document.getElementById("projectsGrid");
const filterInput = document.getElementById("filterInput");

function renderProjects(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <h3 class="text-lg font-semibold">${p.title}</h3>
      <p class="mt-2 text-neutral-300">${p.blurb}</p>
      <ul class="list-disc pl-5 mt-2 space-y-1 text-neutral-300">
        ${p.highlights.map(h => `<li>${h}</li>`).join("")}
      </ul>
      <div class="flex flex-wrap gap-2 mt-3">
        ${p.tags.map(t => `<span class="badge">${t}</span>`).join("")}
      </div>
      <div class="pt-3">
        <a class="btn btn-primary text-sm" href="${p.cta.url}">${p.cta.label}</a>
      </div>
    `;
    card.style.animation = "fadeUp .4s ease both";
    grid.appendChild(card);
  });
}

renderProjects(PROJECTS);

filterInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = PROJECTS.filter(p => p.title.toLowerCase().includes(q) || p.tags.join(" ").toLowerCase().includes(q));
  renderProjects(filtered);
});

// Tabs
const tabButtons = document.querySelectorAll(".tab");
const tabContent = document.getElementById("tabContent");

function activateTab(id) {
  tabButtons.forEach(b => b.classList.toggle("active", b.dataset.tab === id));
  tabContent.innerHTML = "";
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<h3 class="card-title">${document.querySelector(`.tab[data-tab="${id}"]`).textContent}</h3>
  <pre class="whitespace-pre-wrap leading-relaxed text-neutral-300 mt-3">${DOCS[id]}</pre>`;
  tabContent.appendChild(card);
}

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => activateTab(btn.dataset.tab));
});

activateTab("plan");

// Year
document.getElementById("year").textContent = new Date().getFullYear();
