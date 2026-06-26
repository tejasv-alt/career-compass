// ============================================================
// CareerCompass AI — Career Explorer
// ============================================================
import { CAREERS, CATEGORIES } from "./data.js";
import { markVisited } from "./storage.js";
import { isSaved, saveCareer } from "./savedCareers.js";
import { goTo } from "./router.js";

let activeCategory = "All";
let searchTerm = "";

export function initExplorer() {
  markVisited("explorer");
  renderCategoryChips();
  renderGrid();

  document.getElementById("explorerSearch").addEventListener("input", e => {
    searchTerm = e.target.value.toLowerCase().trim();
    renderGrid();
  });

  document.getElementById("careerModalOverlay").addEventListener("click", e => {
    if (e.target.id === "careerModalOverlay") closeCareerModal();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeCareerModal(); });
  document.addEventListener("savedCareersChanged", renderGrid);
}

function renderCategoryChips() {
  const wrap = document.getElementById("categoryChips");
  wrap.innerHTML = "";
  ["All", ...CATEGORIES].forEach(cat => {
    const chip = document.createElement("button");
    chip.className = "chip" + (cat === activeCategory ? " active" : "");
    chip.textContent = cat;
    chip.addEventListener("click", () => {
      activeCategory = cat;
      renderCategoryChips();
      renderGrid();
    });
    wrap.appendChild(chip);
  });
}

function demandClass(demand) {
  return demand.toLowerCase().replace(/[^a-z]/g, "");
}

function renderGrid() {
  const grid = document.getElementById("explorerGrid");
  const filtered = CAREERS.filter(c => {
    const matchCat = activeCategory === "All" || c.category === activeCategory;
    const matchSearch = !searchTerm || c.name.toLowerCase().includes(searchTerm) || c.category.toLowerCase().includes(searchTerm) || c.skills.some(s => s.toLowerCase().includes(searchTerm));
    return matchCat && matchSearch;
  });

  grid.innerHTML = "";
  if (!filtered.length) {
    grid.innerHTML = `<p class="dash-empty">No careers match that search. Try a different term or category.</p>`;
    return;
  }

  filtered.forEach(c => {
    const card = document.createElement("div");
    card.className = "career-card";
    card.innerHTML = `
      <div class="career-card-top">
        <span class="cc-icon">${c.icon}</span>
        <button class="save-star ${isSaved(c.id) ? "saved" : ""}" aria-label="Save career">★</button>
      </div>
      <span class="cc-category">${c.category}</span>
      <h4>${c.name}</h4>
      <p class="cc-blurb">${c.blurb}</p>
      <div class="cc-meta">
        <span>${c.salaryRange.split("(")[0].trim()}</span>
        <span class="demand-badge ${demandClass(c.demand)}">${c.demand} demand</span>
      </div>
    `;
    card.querySelector(".save-star").addEventListener("click", e => {
      e.stopPropagation();
      saveCareer(c.id);
    });
    card.addEventListener("click", () => openCareerModal(c.id));
    grid.appendChild(card);
  });
}

export function openCareerModal(careerId) {
  const c = CAREERS.find(x => x.id === careerId);
  if (!c) return;
  const overlay = document.getElementById("careerModalOverlay");
  const card = document.getElementById("careerModalCard");

  card.innerHTML = `
    <button class="modal-close" id="modalCloseBtn" aria-label="Close">✕</button>
    <span style="font-size:2.2rem;">${c.icon}</span>
    <p class="section-eyebrow" style="margin-top:10px;">${c.category}</p>
    <h2 style="font-size:1.5rem; margin-bottom:10px;">${c.name}</h2>
    <p>${c.overview}</p>

    <div class="modal-grid">
      <div class="modal-stat"><div class="modal-stat-label">Salary Range</div><div class="modal-stat-value">${c.salaryRange}</div></div>
      <div class="modal-stat"><div class="modal-stat-label">Future Demand</div><div class="modal-stat-value">${c.demand}</div></div>
    </div>

    <div class="modal-section">
      <h5>Eligibility</h5>
      <p>${c.eligibility}</p>
    </div>
    <div class="modal-section">
      <h5>Required Skills</h5>
      <div class="tag-row">${c.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
    </div>
    <div class="modal-section">
      <h5>Why Demand Is ${c.demand}</h5>
      <p>${c.demandNote}</p>
    </div>
    <div class="modal-section">
      <h5>Growth Path</h5>
      <p>${c.growth}</p>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" id="modalSaveBtn">${isSaved(c.id) ? "★ Saved" : "☆ Save Career"}</button>
      <button class="btn btn-ghost" id="modalGapBtn">Run Skill Gap Analysis</button>
      <button class="btn btn-primary" id="modalRoadmapBtn">Build Roadmap</button>
    </div>
  `;

  card.querySelector("#modalCloseBtn").addEventListener("click", closeCareerModal);
  card.querySelector("#modalSaveBtn").addEventListener("click", () => {
    saveCareer(c.id);
    card.querySelector("#modalSaveBtn").textContent = isSaved(c.id) ? "★ Saved" : "☆ Save Career";
  });
  card.querySelector("#modalGapBtn").addEventListener("click", () => {
    closeCareerModal();
    goTo("skillgap");
    setTimeout(() => { const sel = document.getElementById("skillgapCareerSelect"); if (sel) { sel.value = c.id; sel.dispatchEvent(new Event("change")); } }, 60);
  });
  card.querySelector("#modalRoadmapBtn").addEventListener("click", () => {
    closeCareerModal();
    goTo("roadmap");
    setTimeout(() => { const sel = document.getElementById("roadmapCareerSelect"); if (sel) sel.value = c.id; }, 60);
  });

  overlay.classList.remove("hidden");
}

export function closeCareerModal() {
  document.getElementById("careerModalOverlay").classList.add("hidden");
}
