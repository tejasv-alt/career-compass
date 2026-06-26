// ============================================================
// CareerCompass AI — Skill Gap Analyzer
// ============================================================
import { CAREERS } from "./data.js";
import { state, persist, markVisited } from "./storage.js";
import { addXP, refreshBadges } from "./badges.js";
import { toast, showBadgeToasts } from "./ui.js";

const LEARNING_HINTS = {
  "Programming (Python/JS)": "Start with freeCodeCamp or CS50, then build 3 small projects.",
  "Data Structures & Algorithms": "Practice daily on LeetCode/HackerRank, 30-45 min sessions.",
  "Git & Version Control": "Learn the core commands, then use it for every project from now on.",
  "System Design": "Read 'Grokking System Design' fundamentals once comfortable with coding basics.",
  "Statistics & Probability": "Revise Class 11-12 statistics, then move to an intro probability course.",
  "Python/R": "Pick one language and complete a structured beginner course end to end.",
  "Machine Learning": "Take an intro ML course (e.g. Andrew Ng's) after Python and stats basics.",
  "SQL": "Practice on a free SQL sandbox — most people learn this in under 4 weeks.",
  "Data Visualisation": "Learn one tool deeply (Power BI, Tableau, or matplotlib) rather than all three.",
  "User Research": "Shadow or read case studies of real research sessions before running your own.",
  "Wireframing & Prototyping": "Learn Figma basics — most tutorials take under a week to get functional.",
  "Figma/Sketch": "Follow a structured Figma course, then redesign 2-3 apps you use daily as practice.",
  "Visual Design": "Study typography, colour, and spacing fundamentals — not just trends.",
  "Usability Testing": "Run a 5-person usability test on any app to learn the method hands-on.",
  "Biology & Physiology": "Build a strong NCERT foundation before moving to higher-level texts.",
  "Clinical Reasoning": "This develops mainly through supervised clinical exposure during MBBS.",
  "Empathy & Communication": "Practice active listening deliberately in everyday conversations.",
  "Stress Resilience": "Build routines (sleep, exercise) now — this compounds over a medical career.",
  "Lab Techniques": "Get hands-on lab time through school/college practicals as early as possible.",
  "Molecular Biology": "Strengthen NCERT Biology, then explore an intro molecular biology MOOC.",
  "Research Methodology": "Take a short course on research design — useful far beyond one field.",
  "Scientific Writing": "Practice summarising papers in your own words weekly.",
  "Accounting Standards": "Work through CA Foundation accounting modules systematically.",
  "Taxation": "Build this gradually through the CA curriculum — don't rush it standalone.",
  "Financial Analysis": "Learn to read a company's balance sheet and P&L statement first.",
  "Auditing": "This is best learned through structured CA articleship training.",
  "Financial Modelling": "Practice building a 3-statement model in Excel from scratch.",
  "Valuation": "Learn DCF and comparables analysis through a structured finance course.",
  "Excel/PowerPoint": "Most people underrate this — get genuinely fast and accurate first.",
  "Market Awareness": "Read financial news daily; consistency matters more than intensity.",
  "Negotiation": "Practice through small real negotiations — prices, deadlines, plans.",
  "Legal Research": "Practice finding and summarising case law on free legal databases.",
  "Argumentation & Debate": "Join a debate club — this skill compounds faster with practice partners.",
  "Drafting & Writing": "Rewrite sample contracts/briefs in your own words for practice.",
  "Reading Comprehension": "Read dense, unfamiliar material daily and summarise it in 3 lines.",
  "General Awareness": "Build a daily newspaper + current affairs notes habit now.",
  "Policy Analysis": "Pick one real policy and analyse its intended vs actual impact.",
  "Decision-Making": "Practice through case studies and reflecting on your own past decisions.",
  "Public Communication": "Practice explaining complex ideas simply to a non-expert friend.",
  "Ethical Judgement": "Discuss real ethical dilemmas in groups — this sharpens through exposure.",
  "Physical Fitness": "Build a consistent fitness routine well ahead of selection tests.",
  "Tactical Thinking": "Strategy games and structured scenario exercises build this early.",
  "Leadership Under Pressure": "Take on small leadership roles now — clubs, teams, projects.",
  "Discipline": "Build through consistent daily routines, not occasional bursts of effort.",
  "Teamwork": "Team sports or group projects are the fastest practical way to build this.",
  "Problem Identification": "Practice noticing friction in everyday products and writing it down.",
  "Resourcefulness": "Try solving a real problem with zero budget — it teaches this fast.",
  "Sales & Persuasion": "Practice pitching ideas to friends/family and ask for honest feedback.",
  "Basic Finance": "Learn to read a simple P&L and cash flow statement.",
  "Team Leadership": "Lead a small project end-to-end, even an unpaid one, to build real reps.",
  "SEO/SEM": "Google's free Skillshop courses are a strong, structured starting point.",
  "Content Strategy": "Study 5 brands you admire and reverse-engineer their content plan.",
  "Analytics (GA4)": "Set up GA4 on a personal project and learn by exploring real data.",
  "Social Media Management": "Run one real account for 90 days — theory alone won't build this.",
  "Copywriting": "Rewrite 10 ads/headlines you see daily to sharpen instinct fast.",
  "Spatial Design": "Sketch real spaces you visit — observation builds this faster than theory.",
  "CAD/BIM Software": "Pick one tool (AutoCAD/Revit) and complete a structured beginner course.",
  "Structural Awareness": "Pair with physics fundamentals before deep specialisation.",
  "Sketching": "Daily 15-minute sketching practice compounds significantly over months.",
  "Project Management": "Learn the basics of timelines and dependencies via a short PM course.",
  "Active Listening": "Practice deliberately in conversations — resist the urge to respond, just listen.",
  "Psychological Assessment": "This is taught formally during a Psychology degree — no shortcut.",
  "Research Methods": "Take an intro research methods course — useful across many fields.",
  "Report Writing": "Practice summarising findings clearly and concisely, then simplify further.",
  "Structural Analysis": "Strengthen physics + maths fundamentals before specialised coursework.",
  "AutoCAD": "Complete a structured beginner AutoCAD course — most are under 30 hours.",
  "Site Management": "Best learned through internships/site visits alongside theory.",
  "Surveying": "Hands-on practice with instruments during practicals is essential here.",
  "Material Science": "Build this through your engineering coursework systematically.",
  "Research & Data Analysis": "Practice analysing a public dataset relevant to a real policy question.",
  "Policy Writing": "Study real policy briefs and try writing a one-page version of your own.",
  "Economics": "Build strong fundamentals through NCERT, then a structured intro course.",
  "Stakeholder Communication": "Practice explaining the same idea differently to 3 audiences.",
  "Critical Thinking": "Practice questioning assumptions in articles you read daily.",
  "2D/3D Animation Software": "Pick one tool (Blender is free) and follow a structured beginner course.",
  "Storyboarding": "Practice storyboarding short scenes from films you like, shot by shot.",
  "Visual Storytelling": "Study how your favourite films/ads build a story in just a few frames.",
  "Rendering & Lighting": "This builds through repeated project practice more than theory.",
  "Patience & Iteration": "Expect early work to look rough — the skill is in repeated revision."
};

function hintFor(skill) {
  return LEARNING_HINTS[skill] || "Look for a structured beginner course or mentor in this area and practice consistently.";
}

export function initSkillGap() {
  markVisited("skillgap");
  const select = document.getElementById("skillgapCareerSelect");
  select.innerHTML = CAREERS.map(c => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join("");
  select.addEventListener("change", renderSkillPicker);
  renderSkillPicker();

  document.getElementById("skillgapAnalyzeBtn").addEventListener("click", runAnalysis);
}

function renderSkillPicker() {
  const careerId = document.getElementById("skillgapCareerSelect").value;
  const career = CAREERS.find(c => c.id === careerId);
  const wrap = document.getElementById("skillgapSkillPicker");
  if (!career) { wrap.innerHTML = ""; return; }

  wrap.innerHTML = `<label class="field"><span>Check off skills you already feel confident in for ${career.name}:</span></label>
    <div class="skill-picker-grid">
      ${career.skills.map((s, i) => `
        <label class="skill-toggle" data-skill="${i}">
          <input type="checkbox" />
          <span>${s}</span>
        </label>
      `).join("")}
    </div>`;

  wrap.querySelectorAll(".skill-toggle").forEach(t => {
    const input = t.querySelector("input");
    input.addEventListener("change", () => t.classList.toggle("checked", input.checked));
  });
}

function runAnalysis() {
  const careerId = document.getElementById("skillgapCareerSelect").value;
  const career = CAREERS.find(c => c.id === careerId);
  if (!career) return;

  const toggles = [...document.querySelectorAll("#skillgapSkillPicker .skill-toggle")];
  const have = [];
  const missing = [];
  toggles.forEach((t, i) => {
    const checked = t.querySelector("input").checked;
    (checked ? have : missing).push(career.skills[i]);
  });

  state.skillGaps[career.id] = { have, missing, analyzedAt: Date.now() };
  addXP(20);
  persist();
  const newBadges = refreshBadges();
  if (newBadges.length) showBadgeToasts(newBadges);
  toast("Skill gap analysis complete.", "🔍");

  renderResults(career, have, missing);
}

function renderResults(career, have, missing) {
  const out = document.getElementById("skillgapResults");
  out.innerHTML = `
    <div class="gap-columns">
      <div class="glass gap-col">
        <h4>✅ Your Existing Strengths</h4>
        <ul class="gap-list gap-have">
          ${have.length ? have.map(s => `<li>${s}</li>`).join("") : `<li class="dash-empty" style="border:none;">None selected — that's okay, everyone starts somewhere.</li>`}
        </ul>
      </div>
      <div class="glass gap-col">
        <h4>🎯 Missing Skills</h4>
        <ul class="gap-list gap-missing">
          ${missing.length ? missing.map(s => `<li>${s}</li>`).join("") : `<li class="dash-empty" style="border:none;">You're already covering everything we track for this career!</li>`}
        </ul>
      </div>
    </div>
    ${missing.length ? `
    <div class="glass gap-plan">
      <h4 style="margin-bottom:14px;">📈 Recommended Learning Path</h4>
      ${missing.map((s, i) => `
        <div class="gap-plan-step">
          <span class="gap-plan-num">${String(i + 1).padStart(2, "0")}</span>
          <div><b>${s}</b><p style="margin-top:4px;">${hintFor(s)}</p></div>
        </div>
      `).join("")}
    </div>` : ""}
  `;
}
