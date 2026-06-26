// ============================================================
// CareerCompass AI — Exam & Scholarship Hub
// ============================================================
import { EXAMS, SCHOLARSHIPS, CAREERS } from "./data.js";
import { markVisited } from "./storage.js";

let activeTab = "exams";
let searchTerm = "";

export function initExamHub() {
  markVisited("examhub");
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b === btn));
      document.getElementById("examList").classList.toggle("hidden", activeTab !== "exams");
      document.getElementById("scholarshipList").classList.toggle("hidden", activeTab !== "scholarships");
      render();
    });
  });

  document.getElementById("examhubSearch").addEventListener("input", e => {
    searchTerm = e.target.value.toLowerCase().trim();
    render();
  });

  render();
}

function careerNamesFor(examId) {
  return CAREERS.filter(c => c.examIds.includes(examId)).map(c => c.name);
}

function render() {
  renderExams();
  renderScholarships();
}

function renderExams() {
  const list = document.getElementById("examList");
  const filtered = EXAMS.filter(e => !searchTerm || e.name.toLowerCase().includes(searchTerm) || e.type.toLowerCase().includes(searchTerm) || careerNamesFor(e.id).some(n => n.toLowerCase().includes(searchTerm)));
  list.innerHTML = filtered.length ? filtered.map(e => `
    <div class="glass exam-card">
      <div class="exam-card-top">
        <span class="exam-type-badge">${e.type}</span>
      </div>
      <h4>${e.name}</h4>
      <div class="exam-meta-row"><b>Eligibility:</b> ${e.eligibility}</div>
      <div class="exam-meta-row"><b>Timeline:</b> ${e.timeline}</div>
      ${careerNamesFor(e.id).length ? `<div class="tag-row" style="margin-top:8px;">${careerNamesFor(e.id).map(n => `<span class="tag">${n}</span>`).join("")}</div>` : ""}
      <p class="exam-tip"><b style="color:var(--mist-white);">Prep tip:</b> ${e.tips}</p>
    </div>
  `).join("") : `<p class="dash-empty">No exams match that search.</p>`;
}

function renderScholarships() {
  const list = document.getElementById("scholarshipList");
  const filtered = SCHOLARSHIPS.filter(s => !searchTerm || s.name.toLowerCase().includes(searchTerm) || s.provider.toLowerCase().includes(searchTerm));
  list.innerHTML = filtered.length ? filtered.map(s => `
    <div class="glass exam-card">
      <h4>${s.name}</h4>
      <div class="exam-meta-row"><b>Provider:</b> ${s.provider}</div>
      <div class="exam-meta-row"><b>Eligibility:</b> ${s.eligibility}</div>
      <div class="exam-meta-row"><b>Timeline:</b> ${s.timeline}</div>
      <div class="exam-meta-row"><b>Benefit:</b> ${s.benefit}</div>
      <p class="exam-tip"><b style="color:var(--mist-white);">Tip:</b> ${s.tips}</p>
    </div>
  `).join("") : `<p class="dash-empty">No scholarships match that search.</p>`;
}
