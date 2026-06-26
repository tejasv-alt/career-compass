// ============================================================
// CareerCompass AI — AI Career Mentor
// A transparent, rule-based "AI" recommendation engine:
// it scores every career against the user's free-text inputs
// and explains its reasoning instead of being a black box.
// ============================================================
import { CAREERS, TRAITS, EXAMS } from "./data.js";
import { state, persist, markVisited } from "./storage.js";
import { addXP, refreshBadges } from "./badges.js";
import { toast, showBadgeToasts } from "./ui.js";
import { openCareerModal } from "./explorer.js";
import { saveCareer } from "./savedCareers.js";
import { goTo } from "./router.js";

const TRAIT_KEYWORDS = {
  technical: ["code", "coding", "program", "app", "software", "computer", "tech", "robot", "gadget", "build", "engineer", "machine", "data", "algorithm"],
  creative: ["draw", "design", "art", "music", "write", "writing", "paint", "film", "story", "create", "creative", "act", "perform", "craft"],
  social: ["talk", "people", "debate", "help", "teach", "counsel", "team", "communicate", "speak", "volunteer", "mentor", "psychology"],
  leadership: ["lead", "organize", "organise", "manage", "captain", "startup", "business", "run", "decide", "responsibility", "entrepreneur"],
  analytical: ["solve", "puzzle", "logic", "number", "maths", "math", "analy", "research", "strategy", "chess", "science", "investigate"],
  detail: ["detail", "plan", "careful", "precise", "organised", "organized", "structure", "accuracy", "perfect"]
};

const WORKSTYLE_BONUS = {
  independent: { technical: 2, analytical: 2 },
  team: { social: 3 },
  leadership: { leadership: 3 },
  creative: { creative: 3 }
};

export function initMentor() {
  markVisited("mentor");
  document.getElementById("mentorForm").addEventListener("submit", e => {
    e.preventDefault();
    runMentor();
  });
}

function inferTraitsFromText(text) {
  const scores = Object.fromEntries(TRAITS.map(t => [t, 0]));
  const lower = text.toLowerCase();
  TRAITS.forEach(trait => {
    TRAIT_KEYWORDS[trait].forEach(kw => {
      if (lower.includes(kw)) scores[trait] += 2;
    });
  });
  return scores;
}

function runMentor() {
  const subjects = document.getElementById("mentorSubjects").value;
  const interests = document.getElementById("mentorInterests").value;
  const strengths = document.getElementById("mentorStrengths").value;
  const goals = document.getElementById("mentorGoals").value;
  const stage = document.getElementById("mentorStage").value;
  const workstyle = document.getElementById("mentorWorkstyle").value;

  if (!subjects.trim() && !interests.trim() && !strengths.trim()) {
    toast("Add at least your subjects or interests for better results.", "⚠️");
    return;
  }

  const subjectList = subjects.split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
  const combinedText = [interests, strengths, goals].join(" ");
  const inferredTraits = inferTraitsFromText(combinedText);

  // workstyle bonus
  const bonus = WORKSTYLE_BONUS[workstyle] || {};
  Object.entries(bonus).forEach(([t, v]) => { inferredTraits[t] += v; });

  const scored = CAREERS.map(career => {
    let score = 0;
    const matchedSubjects = [];
    career.subjects.forEach(s => {
      if (subjectList.some(input => s.toLowerCase().includes(input) || input.includes(s.toLowerCase()))) {
        score += 6;
        matchedSubjects.push(s);
      }
    });
    let traitScore = 0;
    TRAITS.forEach(t => { traitScore += (career.traits[t] / 10) * inferredTraits[t]; });
    score += traitScore;

    const topCareerTraits = [...TRAITS].sort((a, b) => career.traits[b] - career.traits[a]).slice(0, 2);
    return { career, score, matchedSubjects, topCareerTraits };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter(s => s.score > 0).slice(0, 5);
  const finalList = top.length ? top : scored.slice(0, 5);

  renderMentorResults(finalList, stage);

  addXP(15);
  const newBadges = refreshBadges();
  persist();
  if (newBadges.length) showBadgeToasts(newBadges);
  toast("Your personalised shortlist is ready.", "🤖");
}

const TRAIT_LABEL_SHORT = {
  analytical: "analytical thinking", creative: "creativity", social: "people skills",
  leadership: "leadership drive", technical: "technical aptitude", detail: "attention to detail"
};

function renderMentorResults(scoredList, stage) {
  const wrap = document.getElementById("mentorResults");
  wrap.innerHTML = `<p class="section-eyebrow" style="margin-bottom:14px;">AI-Generated Shortlist</p>`;

  scoredList.forEach(({ career, matchedSubjects, topCareerTraits }, idx) => {
    const reasonParts = [];
    if (matchedSubjects.length) {
      reasonParts.push(`your interest in <b>${matchedSubjects.join(", ")}</b> lines up directly with this field`);
    }
    reasonParts.push(`it leans heavily on <b>${TRAIT_LABEL_SHORT[topCareerTraits[0]]}</b> and <b>${TRAIT_LABEL_SHORT[topCareerTraits[1]]}</b>, which came through in what you shared`);

    const relevantExams = EXAMS.filter(e => career.examIds.includes(e.id)).map(e => e.name);
    const nextSkills = career.skills.slice(0, 3);

    const card = document.createElement("div");
    card.className = "glass mentor-result-card";
    card.innerHTML = `
      <h4><span>${career.icon}</span> ${idx + 1}. ${career.name} <span class="mentor-match-badge">${career.category}</span></h4>
      <p class="mentor-reason">This fits because ${reasonParts.join(", and ")}.</p>
      <div class="modal-section" style="margin-top:10px;">
        <h5 style="font-size:0.7rem;">Build these skills first</h5>
        <div class="tag-row">${nextSkills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      </div>
      ${relevantExams.length ? `<div class="modal-section">
        <h5 style="font-size:0.7rem;">Relevant exams</h5>
        <div class="tag-row">${relevantExams.map(e => `<span class="tag">${e}</span>`).join("")}</div>
      </div>` : ""}
      <div class="match-actions" style="margin-top:14px;">
        <button class="btn btn-ghost btn-sm" data-act="view">Full Details</button>
        <button class="btn btn-ghost btn-sm" data-act="save">Save</button>
        <button class="btn btn-primary btn-sm" data-act="roadmap">Build Roadmap</button>
      </div>
    `;
    card.querySelector('[data-act="view"]').addEventListener("click", () => openCareerModal(career.id));
    card.querySelector('[data-act="save"]').addEventListener("click", () => saveCareer(career.id));
    card.querySelector('[data-act="roadmap"]').addEventListener("click", () => {
      goTo("roadmap");
      setTimeout(() => {
        const sel = document.getElementById("roadmapCareerSelect");
        const stageSel = document.getElementById("roadmapStageSelect");
        if (sel) sel.value = career.id;
        if (stageSel) stageSel.value = stage;
      }, 60);
    });
    wrap.appendChild(card);
  });
}
