// ============================================================
// CareerCompass AI — Career DNA Assessment
// ============================================================
import { ASSESSMENT_QUESTIONS, TRAITS, TRAIT_LABELS, CAREERS } from "./data.js";
import { state, persist, markVisited } from "./storage.js";
import { addXP, refreshBadges } from "./badges.js";
import { toast, showBadgeToasts } from "./ui.js";
import { goTo } from "./router.js";
import { openCareerModal } from "./explorer.js";
import { saveCareer } from "./savedCareers.js";

let currentQ = 0;
let answers = new Array(ASSESSMENT_QUESTIONS.length).fill(null);

const introEl = () => document.getElementById("assessmentIntro");
const runnerEl = () => document.getElementById("assessmentRunner");
const resultsEl = () => document.getElementById("assessmentResults");

export function initAssessment() {
  markVisited("assessment");
  document.getElementById("startAssessmentBtn").addEventListener("click", startAssessment);
  document.getElementById("qBackBtn").addEventListener("click", goBack);

  if (state.assessment.completed) {
    renderResults();
  }
}

function startAssessment() {
  currentQ = 0;
  answers = new Array(ASSESSMENT_QUESTIONS.length).fill(null);
  introEl().classList.add("hidden");
  resultsEl().classList.add("hidden");
  runnerEl().classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const q = ASSESSMENT_QUESTIONS[currentQ];
  document.getElementById("qCount").textContent = `Question ${currentQ + 1} of ${ASSESSMENT_QUESTIONS.length}`;
  document.getElementById("qText").textContent = q.text;
  document.getElementById("assessmentProgressFill").style.width = `${(currentQ / ASSESSMENT_QUESTIONS.length) * 100}%`;
  document.getElementById("qBackBtn").style.visibility = currentQ === 0 ? "hidden" : "visible";

  const opts = document.querySelectorAll(".likert-opt");
  opts.forEach(opt => {
    opt.classList.toggle("selected", Number(opt.dataset.val) === answers[currentQ]);
    opt.onclick = () => selectAnswer(Number(opt.dataset.val));
  });
}

function selectAnswer(val) {
  answers[currentQ] = val;
  if (currentQ < ASSESSMENT_QUESTIONS.length - 1) {
    currentQ++;
    setTimeout(renderQuestion, 160);
  } else {
    document.getElementById("assessmentProgressFill").style.width = "100%";
    setTimeout(finishAssessment, 280);
  }
}

function goBack() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
  }
}

function finishAssessment() {
  const traitScores = computeTraitScores(answers);
  const topMatches = computeMatches(traitScores);

  state.assessment = { completed: true, traitScores, topMatches: topMatches.map(m => m.id), completedAt: Date.now() };
  addXP(40);
  const newBadges = refreshBadges();
  persist();
  if (newBadges.length) showBadgeToasts(newBadges);
  toast("Career DNA profile generated!", "🧬");

  runnerEl().classList.add("hidden");
  renderResults();
}

function computeTraitScores(answersArr) {
  const totals = Object.fromEntries(TRAITS.map(t => [t, 0]));
  const maxPossible = Object.fromEntries(TRAITS.map(t => [t, 0]));

  ASSESSMENT_QUESTIONS.forEach((q, i) => {
    const val = answersArr[i] ?? 3;
    Object.entries(q.weights).forEach(([trait, weight]) => {
      totals[trait] += val * weight;
      maxPossible[trait] += 5 * weight;
    });
  });

  const scores = {};
  TRAITS.forEach(t => {
    scores[t] = maxPossible[t] > 0 ? Math.round((totals[t] / maxPossible[t]) * 100) : 50;
  });
  return scores;
}

function computeMatches(traitScores) {
  const scored = CAREERS.map(career => {
    let weightedSum = 0;
    let weightTotal = 0;
    TRAITS.forEach(t => {
      const careerWeight = career.traits[t] ?? 0;
      weightedSum += careerWeight * traitScores[t];
      weightTotal += careerWeight * 100;
    });
    const pct = weightTotal > 0 ? Math.round((weightedSum / weightTotal) * 100) : 0;
    return { ...career, matchPct: pct };
  });
  scored.sort((a, b) => b.matchPct - a.matchPct);
  return scored.slice(0, 6);
}

function topTraitsForCareer(career) {
  return [...TRAITS].sort((a, b) => career.traits[b] - career.traits[a]).slice(0, 2);
}

function renderResults() {
  introEl().classList.add("hidden");
  runnerEl().classList.add("hidden");
  resultsEl().classList.remove("hidden");

  const traitScores = state.assessment.traitScores;
  const matches = state.assessment.topMatches.map(id => CAREERS.find(c => c.id === id)).filter(Boolean)
    .map(c => ({ ...c, matchPct: recomputeMatchPct(c, traitScores) }));

  resultsEl().innerHTML = `
    <div class="results-header">
      <p class="section-eyebrow">Your Career DNA</p>
      <h2 class="section-title">Here's what your answers reveal.</h2>
    </div>
    <div class="glass panel">
      <h3 style="margin-bottom:18px;">Trait Profile</h3>
      <div class="trait-bars">
        ${TRAITS.map(t => `
          <div class="trait-bar-row">
            <span class="trait-bar-label">${TRAIT_LABELS[t]}</span>
            <div class="trait-bar-track"><div class="trait-bar-fill" data-w="${traitScores[t]}"></div></div>
            <span class="trait-bar-pct">${traitScores[t]}%</span>
          </div>
        `).join("")}
      </div>
    </div>
    <div class="glass panel">
      <h3 style="margin-bottom:18px;">Top Career Matches</h3>
      <div class="match-grid" id="matchGrid"></div>
    </div>
    <div style="text-align:center; margin-top: 8px;">
      <button class="btn btn-outline" id="retakeBtn">Retake Assessment</button>
    </div>
  `;

  requestAnimationFrame(() => {
    document.querySelectorAll(".trait-bar-fill").forEach(f => { f.style.width = f.dataset.w + "%"; });
  });

  const grid = document.getElementById("matchGrid");
  matches.forEach(c => {
    const top2 = topTraitsForCareer(c);
    const card = document.createElement("div");
    card.className = "glass match-card";
    card.innerHTML = `
      <div class="match-card-top">
        <span class="match-icon">${c.icon}</span>
        <span class="match-pct">${c.matchPct}%</span>
      </div>
      <h4>${c.name}</h4>
      <p class="match-reason">Strong fit because your <b>${TRAIT_LABELS[top2[0]]}</b> and <b>${TRAIT_LABELS[top2[1]]}</b> scores align closely with what this career demands.</p>
      <div class="match-actions">
        <button class="btn btn-ghost btn-sm" data-act="view">View Details</button>
        <button class="btn btn-ghost btn-sm" data-act="save">Save</button>
        <button class="btn btn-primary btn-sm" data-act="roadmap">Build Roadmap</button>
      </div>
    `;
    card.querySelector('[data-act="view"]').addEventListener("click", () => openCareerModal(c.id));
    card.querySelector('[data-act="save"]').addEventListener("click", () => saveCareer(c.id));
    card.querySelector('[data-act="roadmap"]').addEventListener("click", () => {
      goTo("roadmap");
      setTimeout(() => {
        const sel = document.getElementById("roadmapCareerSelect");
        if (sel) sel.value = c.id;
      }, 60);
    });
    grid.appendChild(card);
  });

  document.getElementById("retakeBtn").addEventListener("click", () => {
    introEl().classList.remove("hidden");
    resultsEl().classList.add("hidden");
  });
}

function recomputeMatchPct(career, traitScores) {
  let weightedSum = 0, weightTotal = 0;
  TRAITS.forEach(t => {
    weightedSum += (career.traits[t] ?? 0) * traitScores[t];
    weightTotal += (career.traits[t] ?? 0) * 100;
  });
  return weightTotal > 0 ? Math.round((weightedSum / weightTotal) * 100) : 0;
}

export function getTopMatchesForDashboard(limit = 3) {
  if (!state.assessment.completed) return [];
  return state.assessment.topMatches.slice(0, limit).map(id => CAREERS.find(c => c.id === id)).filter(Boolean);
}
