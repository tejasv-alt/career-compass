// ============================================================
// CareerCompass AI — AI Study Planner
// ============================================================
import { EXAMS } from "./data.js";
import { state, persist, markVisited } from "./storage.js";
import { addXP, refreshBadges } from "./badges.js";
import { toast, showBadgeToasts } from "./ui.js";

const PHASES = [
  { name: "Foundation", share: 0.4, tasks: [
      "Build concept clarity from the basics — don't skip fundamentals to save time.",
      "Make structured notes as you go; you'll reuse these in the revision phase.",
      "Identify your 2-3 weakest topics early and give them extra attention now.",
      "Take one short diagnostic test to see where you genuinely stand."
  ]},
  { name: "Practice & Application", share: 0.4, tasks: [
      "Shift from learning to solving — timed problem sets, not just reading.",
      "Take one full-length mock test this week and review every mistake.",
      "Revisit your weak topics from Foundation with fresh practice sets.",
      "Start building exam-day speed, not just accuracy."
  ]},
  { name: "Final Revision & Mocks", share: 0.2, tasks: [
      "Daily quick-revision of formulas, facts, and high-yield concepts only.",
      "Take a full mock under real exam conditions and time pressure.",
      "Review your personal error log — the same mistakes shouldn't repeat.",
      "Taper intensity in the final days; prioritise rest and confidence."
  ]}
];

export function initPlanner() {
  markVisited("planner");
  const goalSelect = document.getElementById("plannerGoal");
  goalSelect.innerHTML = EXAMS.map(e => `<option value="${e.id}">Crack the ${e.name}</option>`).join("");

  document.getElementById("plannerForm").addEventListener("submit", e => {
    e.preventDefault();
    const examId = goalSelect.value;
    const hours = Math.max(2, Number(document.getElementById("plannerHours").value) || 10);
    const weeks = Math.max(2, Number(document.getElementById("plannerWeeks").value) || 12);
    generatePlan(examId, hours, weeks);
  });

  if (state.studyPlans.length) renderPlan(state.studyPlans[state.studyPlans.length - 1]);
}

function weeksPerPhase(totalWeeks) {
  const raw = PHASES.map(p => Math.max(1, Math.round(totalWeeks * p.share)));
  let diff = totalWeeks - raw.reduce((a, b) => a + b, 0);
  raw[1] += diff; // absorb rounding drift into the middle phase
  if (raw[1] < 1) { raw[1] = 1; raw[0] = Math.max(1, totalWeeks - raw[1] - raw[2]); }
  return raw;
}

function generatePlan(examId, hours, totalWeeks) {
  const exam = EXAMS.find(e => e.id === examId);
  const phaseWeeks = weeksPerPhase(totalWeeks);
  const schedule = [];
  let weekCounter = 1;

  PHASES.forEach((phase, pIdx) => {
    for (let w = 0; w < phaseWeeks[pIdx]; w++) {
      const taskText = phase.tasks[w % phase.tasks.length];
      schedule.push({
        week: weekCounter,
        phase: phase.name,
        focus: weekCounter === 1 ? `Kick off prep for ${exam.name}` : `${phase.name} — week ${w + 1}`,
        tasks: `${hours} hrs this week. ${taskText}`,
        done: false
      });
      weekCounter++;
    }
  });
  // Make sure the very first week references the exam's official tip for grounding
  if (schedule[0]) schedule[0].tasks += ` Specific tip for this exam: ${exam.tips}`;

  const plan = { id: `plan_${Date.now()}`, examId, examName: exam.name, hours, weeks: totalWeeks, schedule, createdAt: Date.now() };
  state.studyPlans.push(plan);
  addXP(20);
  persist();
  const newBadges = refreshBadges();
  if (newBadges.length) showBadgeToasts(newBadges);
  toast(`Study plan built for ${exam.name}.`, "🗓️");

  renderPlan(plan);
}

function renderPlan(plan) {
  const out = document.getElementById("plannerOutput");
  const doneCount = plan.schedule.filter(s => s.done).length;
  const pct = Math.round((doneCount / plan.schedule.length) * 100);

  out.innerHTML = `
    <div class="glass panel">
      <div class="plan-output-header">
        <h3>${plan.weeks}-Week Plan — ${plan.examName}</h3>
        <span style="font-family:var(--font-mono); color:var(--emerald-soft); font-weight:700;">${pct}% complete</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
    </div>
    <div class="plan-weeks" id="planWeeksWrap"></div>
  `;

  const wrap = document.getElementById("planWeeksWrap");
  plan.schedule.forEach((wk, i) => {
    const card = document.createElement("div");
    card.className = "glass plan-week-card";
    card.innerHTML = `
      <div>
        <div class="plan-week-num">Week ${wk.week}</div>
        <span class="plan-week-phase">${wk.phase}</span>
      </div>
      <div>
        <div class="plan-week-focus">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
            <input type="checkbox" ${wk.done ? "checked" : ""} style="accent-color:var(--emerald-growth); width:16px; height:16px;" />
            <span style="${wk.done ? "text-decoration:line-through; color:var(--slate-fog-dim);" : ""}">${wk.focus}</span>
          </label>
        </div>
        <div class="plan-week-tasks">${wk.tasks}</div>
      </div>
    `;
    card.querySelector("input").addEventListener("change", e => {
      wk.done = e.target.checked;
      if (wk.done) addXP(5);
      persist();
      const newBadges = refreshBadges();
      if (newBadges.length) showBadgeToasts(newBadges);
      renderPlan(plan);
    });
    wrap.appendChild(card);
  });
}
