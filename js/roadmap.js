// ============================================================
// CareerCompass AI — Career Roadmap Generator
// ============================================================
import { CAREERS, EXAMS } from "./data.js";
import { state, persist, markVisited } from "./storage.js";
import { addXP, refreshBadges } from "./badges.js";
import { toast, showBadgeToasts } from "./ui.js";

const STAGE_INDEX = { class10: 0, class12: 1, ug: 2, grad: 3 };

export function initRoadmap() {
  markVisited("roadmap");
  const select = document.getElementById("roadmapCareerSelect");
  select.innerHTML = CAREERS.map(c => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join("");

  document.getElementById("roadmapGenerateBtn").addEventListener("click", () => {
    const careerId = select.value;
    const stage = document.getElementById("roadmapStageSelect").value;
    generateRoadmap(careerId, stage);
  });

  // If a roadmap already exists for the currently-selected career, show it
  if (state.roadmaps[select.value]) renderRoadmap(select.value);
}

function buildSteps(career, userStage) {
  const idx = STAGE_INDEX[userStage] ?? 0;
  const relevantExams = EXAMS.filter(e => career.examIds.includes(e.id)).map(e => e.name).join(" / ") || "Relevant entrance exam(s)";

  const steps = [];
  if (idx <= 0) steps.push({ id: "foundation", stage: "Current Stage", title: `Strengthen ${career.subjects.join(", ")}`, desc: `Build a strong base in your core subjects now — everything later in this path depends on this foundation.` });
  if (idx <= 1) steps.push({ id: "exams", stage: "Exams", title: relevantExams, desc: `Eligibility: ${career.eligibility.split("→")[0].trim()}` });
  if (idx <= 1) steps.push({ id: "college", stage: "College", title: "Pursue the right degree program", desc: career.eligibility });
  steps.push({ id: "skills", stage: "Skills", title: "Build core professional skills", desc: `Focus on: ${career.skills.join(", ")}.` });
  steps.push({ id: "internship", stage: "Internship", title: "Get real-world exposure", desc: `Seek internships, projects, or shadowing opportunities in ${career.category.toLowerCase()} to test the fit before committing fully.` });
  steps.push({ id: "career", stage: "Career", title: `Enter as an early-career ${career.name}`, desc: `Typical starting range: ${career.salaryRange.split("(")[0].trim()}.` });
  steps.push({ id: "growth", stage: "Long-Term Growth", title: "Grow into senior roles", desc: career.growth });

  return steps;
}

function generateRoadmap(careerId, userStage) {
  const career = CAREERS.find(c => c.id === careerId);
  if (!career) return;
  const steps = buildSteps(career, userStage);

  state.roadmaps[careerId] = {
    careerId,
    userStage,
    steps: steps.map(s => ({ ...s, done: false })),
    createdAt: Date.now()
  };
  addXP(25);
  persist();
  const newBadges = refreshBadges();
  if (newBadges.length) showBadgeToasts(newBadges);
  toast(`Roadmap built for ${career.name}.`, "🛣️");

  renderRoadmap(careerId);
}

function renderRoadmap(careerId) {
  const career = CAREERS.find(c => c.id === careerId);
  const roadmap = state.roadmaps[careerId];
  const out = document.getElementById("roadmapOutput");
  if (!career || !roadmap) { out.innerHTML = ""; return; }

  const doneCount = roadmap.steps.filter(s => s.done).length;
  const pct = Math.round((doneCount / roadmap.steps.length) * 100);

  out.innerHTML = `
    <div class="glass panel">
      <div class="roadmap-progress-summary">
        <span style="font-family:var(--font-mono); font-weight:700; color:var(--emerald-soft); font-size:1.1rem;">${pct}%</span>
        <div class="progress-track" style="flex:1; margin:0;"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>
      <p style="font-size:0.84rem;">${doneCount} of ${roadmap.steps.length} stages marked complete for <b style="color:var(--mist-white);">${career.name}</b>. Click any marker to toggle it.</p>
    </div>
    <div class="timeline" id="timelineWrap"></div>
  `;

  const wrap = document.getElementById("timelineWrap");
  roadmap.steps.forEach((step, i) => {
    const stepEl = document.createElement("div");
    stepEl.className = "timeline-step";
    stepEl.innerHTML = `
      <div class="timeline-dot ${step.done ? "done" : ""}" data-idx="${i}" role="button" aria-label="Toggle stage complete"></div>
      <div class="glass timeline-card">
        <div class="timeline-stage-label">${step.stage}</div>
        <h4>${step.title}</h4>
        <p>${step.desc}</p>
      </div>
    `;
    stepEl.querySelector(".timeline-dot").addEventListener("click", () => toggleStep(careerId, i));
    wrap.appendChild(stepEl);
  });
}

function toggleStep(careerId, idx) {
  const roadmap = state.roadmaps[careerId];
  if (!roadmap) return;
  roadmap.steps[idx].done = !roadmap.steps[idx].done;
  if (roadmap.steps[idx].done) addXP(10);
  persist();
  const newBadges = refreshBadges();
  if (newBadges.length) showBadgeToasts(newBadges);
  if (roadmap.steps.every(s => s.done)) toast("Roadmap fully completed! 🎉", "🏁");
  renderRoadmap(careerId);
}
