// ============================================================
// CareerCompass AI — "I Am Lost" Mode
// A short, plain-language branching flow for students with
// no starting direction at all.
// ============================================================
import { CAREERS, TRAITS, TRAIT_LABELS } from "./data.js";
import { state, persist, markVisited } from "./storage.js";
import { addXP, refreshBadges } from "./badges.js";
import { toast, showBadgeToasts } from "./ui.js";
import { goTo } from "./router.js";
import { openCareerModal } from "./explorer.js";
import { saveCareer } from "./savedCareers.js";

const QUESTIONS = [
  { text: "Given a totally free afternoon, you'd most want to:", options: [
      { label: "Build or fix something", weights: { technical: 2 } },
      { label: "Make something — draw, write, design", weights: { creative: 2 } },
      { label: "Hang out and talk with people", weights: { social: 2 } },
      { label: "Plan and organise something properly", weights: { detail: 2 } }
  ]},
  { text: "In a group project, you naturally end up:", options: [
      { label: "Taking charge and assigning tasks", weights: { leadership: 2 } },
      { label: "Solving the trickiest part", weights: { analytical: 2 } },
      { label: "Making sure everyone's heard", weights: { social: 2 } },
      { label: "Polishing the final output", weights: { detail: 2 } }
  ]},
  { text: "Your ideal typical workday looks like:", options: [
      { label: "Deep focus on complex problems", weights: { analytical: 2, technical: 1 } },
      { label: "Constant variety and creative output", weights: { creative: 2 } },
      { label: "Lots of conversations and meetings", weights: { social: 2 } },
      { label: "Leading a team toward a goal", weights: { leadership: 2 } }
  ]},
  { text: "What matters most to you in a future career?", options: [
      { label: "Intellectual challenge", weights: { analytical: 2 } },
      { label: "Creative freedom", weights: { creative: 2 } },
      { label: "Helping or connecting with people", weights: { social: 2 } },
      { label: "Leadership and large-scale impact", weights: { leadership: 2 } }
  ]},
  { text: "How do you feel about detail-heavy work — forms, precision, repetition?", options: [
      { label: "I'm genuinely good at it", weights: { detail: 3 } },
      { label: "It's fine in small doses", weights: { detail: 1, analytical: 1 } },
      { label: "I'd rather avoid it entirely", weights: { creative: 1, social: 1 } },
      { label: "I'd just delegate it to someone else", weights: { leadership: 2 } }
  ]}
];

let qIndex = 0;
let accumulated = Object.fromEntries(TRAITS.map(t => [t, 0]));

export function initLostMode() {
  markVisited("lost");
  qIndex = 0;
  accumulated = Object.fromEntries(TRAITS.map(t => [t, 0]));

  if (state.lostMode.result) {
    renderResult(state.lostMode.result);
  } else {
    renderQuestion();
  }
}

function renderProgressDots() {
  return `<div class="lost-progress-dots">${QUESTIONS.map((_, i) => `<span class="lost-dot ${i < qIndex ? "filled" : ""}"></span>`).join("")}</div>`;
}

function renderQuestion() {
  const panel = document.getElementById("lostModePanel");
  const q = QUESTIONS[qIndex];
  panel.innerHTML = `
    <div class="lost-step">
      ${renderProgressDots()}
      <h3 class="lost-question">${q.text}</h3>
      <div class="lost-options">
        ${q.options.map((opt, i) => `<button class="lost-opt" data-i="${i}">${opt.label}</button>`).join("")}
      </div>
    </div>
  `;
  panel.querySelectorAll(".lost-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const opt = q.options[Number(btn.dataset.i)];
      Object.entries(opt.weights).forEach(([t, v]) => { accumulated[t] += v; });
      qIndex++;
      if (qIndex < QUESTIONS.length) renderQuestion();
      else finishLostMode();
    });
  });
}

function finishLostMode() {
  const maxRaw = Math.max(1, ...TRAITS.map(t => accumulated[t]));
  const traitScores = {};
  TRAITS.forEach(t => { traitScores[t] = Math.round((accumulated[t] / maxRaw) * 100); });

  const scored = CAREERS.map(career => {
    let weightedSum = 0, weightTotal = 0;
    TRAITS.forEach(t => {
      weightedSum += (career.traits[t] ?? 0) * traitScores[t];
      weightTotal += (career.traits[t] ?? 0) * 100;
    });
    const pct = weightTotal > 0 ? Math.round((weightedSum / weightTotal) * 100) : 0;
    return { ...career, matchPct: pct };
  }).sort((a, b) => b.matchPct - a.matchPct);

  const topTraitEntries = Object.entries(traitScores).sort((a, b) => b[1] - a[1]).slice(0, 2);
  const result = { traitScores, topTraits: topTraitEntries.map(e => e[0]), matchIds: scored.slice(0, 3).map(c => c.id) };

  state.lostMode = { history: [...(state.lostMode.history || []), Date.now()], result };
  addXP(20);
  persist();
  const newBadges = refreshBadges();
  if (newBadges.length) showBadgeToasts(newBadges);
  toast("We found some direction for you!", "🔦");

  renderResult(result);
}

function renderResult(result) {
  const panel = document.getElementById("lostModePanel");
  const matches = result.matchIds.map(id => CAREERS.find(c => c.id === id)).filter(Boolean);
  const traitText = result.topTraits.map(t => TRAIT_LABELS[t]).join(" and ");

  panel.innerHTML = `
    <div style="text-align:center; margin-bottom:24px;">
      <span class="lost-result-icon">🔦</span>
      <h3 style="font-size:1.3rem; margin-bottom:8px;">Here's where your answers point.</h3>
      <p style="max-width:520px; margin:0 auto;">Your answers lean strongly toward <b style="color:var(--mist-white);">${traitText}</b>. That's not a final answer — it's a starting direction worth exploring.</p>
    </div>
    <div class="match-grid">
      ${matches.map(c => `
        <div class="glass match-card">
          <div class="match-card-top"><span class="match-icon">${c.icon}</span><span class="match-pct">${c.matchPct}%</span></div>
          <h4>${c.name}</h4>
          <p class="match-reason">${c.blurb}</p>
          <div class="match-actions">
            <button class="btn btn-ghost btn-sm" data-act="view" data-id="${c.id}">View Details</button>
            <button class="btn btn-ghost btn-sm" data-act="save" data-id="${c.id}">Save</button>
          </div>
        </div>
      `).join("")}
    </div>
    <div style="text-align:center; margin-top:26px; display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
      <button class="btn btn-outline" id="lostRetryBtn">Try Again</button>
      <button class="btn btn-primary" id="lostFullAssessmentBtn">Take the Full Career DNA Assessment</button>
    </div>
  `;

  panel.querySelectorAll('[data-act="view"]').forEach(b => b.addEventListener("click", () => openCareerModal(b.dataset.id)));
  panel.querySelectorAll('[data-act="save"]').forEach(b => b.addEventListener("click", () => saveCareer(b.dataset.id)));
  document.getElementById("lostRetryBtn").addEventListener("click", () => {
    state.lostMode.result = null;
    persist();
    initLostMode();
  });
  document.getElementById("lostFullAssessmentBtn").addEventListener("click", () => goTo("assessment"));
}
