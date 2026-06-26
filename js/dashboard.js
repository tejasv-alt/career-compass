// ============================================================
// CareerCompass AI — Personal Dashboard
// ============================================================
import { CAREERS } from "./data.js";
import { state, persist, markVisited } from "./storage.js";
import { BADGES, levelFromXP, refreshBadges } from "./badges.js";
import { toast } from "./ui.js";
import { openCareerModal } from "./explorer.js";
import { saveCareer } from "./savedCareers.js";
import { goTo } from "./router.js";

export function initDashboard() {
  document.getElementById("resetDataBtn").addEventListener("click", () => {
    if (confirm("This clears all saved progress on this device. Continue?")) {
      localStorage.removeItem("careercompass_state_v1");
      location.reload();
    }
  });
  document.addEventListener("savedCareersChanged", () => {
    if (document.getElementById("view-dashboard").classList.contains("active")) renderDashboard();
  });
}

export function renderDashboard() {
  markVisited("dashboard");
  refreshBadges();

  renderLevelCard();
  renderProfileCard();
  renderBadgesCard();
  renderSavedCareers();
  renderSkillGaps();
  renderGoals();
  renderRecommendations();

  const name = state.profile.name?.trim();
  document.getElementById("dashboardGreeting").textContent = name ? `Welcome back, ${name}.` : "Your Career Command Centre";
}

function renderLevelCard() {
  const { level, title, xpIntoLevel, xpForNext } = levelFromXP(state.xp || 0);
  const pct = Math.round((xpIntoLevel / xpForNext) * 100);
  document.getElementById("dashLevelCard").innerHTML = `
    <div class="level-title">Level ${level} · ${title}</div>
    <div class="level-sub">${state.xp || 0} XP total · ${xpForNext - xpIntoLevel} XP to next level</div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
  `;
}

function renderProfileCard() {
  document.getElementById("dashProfileCard").innerHTML = `
    <h4>Profile</h4>
    <label class="field"><span>Your name</span><input type="text" id="profileName" placeholder="Add your name" value="${state.profile.name || ""}" /></label>
    <label class="field"><span>Current grade / stage</span>
      <select id="profileGrade">
        <option value="">Select...</option>
        <option value="class10" ${state.profile.grade === "class10" ? "selected" : ""}>Class 9–10</option>
        <option value="class12" ${state.profile.grade === "class12" ? "selected" : ""}>Class 11–12</option>
        <option value="ug" ${state.profile.grade === "ug" ? "selected" : ""}>Undergraduate</option>
        <option value="grad" ${state.profile.grade === "grad" ? "selected" : ""}>Graduate / Working</option>
      </select>
    </label>
  `;
  document.getElementById("profileName").addEventListener("change", e => { state.profile.name = e.target.value; persist(); renderDashboard(); });
  document.getElementById("profileGrade").addEventListener("change", e => { state.profile.grade = e.target.value; persist(); });
}

function renderBadgesCard() {
  const card = document.getElementById("dashBadgesCard");
  card.innerHTML = `<h4>Achievements (${state.badges.length}/${BADGES.length})</h4><div class="badge-row" id="badgeRow"></div>`;
  const row = document.getElementById("badgeRow");
  BADGES.forEach(b => {
    const earned = state.badges.includes(b.id);
    const pill = document.createElement("div");
    pill.className = "badge-pill" + (earned ? "" : " locked");
    pill.title = b.desc;
    pill.innerHTML = `<span>${b.icon}</span><span>${b.label}</span>`;
    row.appendChild(pill);
  });
}

function renderSavedCareers() {
  const wrap = document.getElementById("dashSavedCareers");
  const careers = state.savedCareers.map(id => CAREERS.find(c => c.id === id)).filter(Boolean);
  wrap.innerHTML = `<h4>Saved Careers (${careers.length})</h4>`;
  if (!careers.length) {
    wrap.innerHTML += `<p class="dash-empty">No careers saved yet. Explore careers and tap the star to save them here.</p>`;
    return;
  }
  careers.forEach(c => {
    const row = document.createElement("div");
    row.className = "dash-list-item";
    row.innerHTML = `<span>${c.icon} ${c.name}</span>`;
    const btnGroup = document.createElement("div");
    btnGroup.style.display = "flex";
    btnGroup.style.gap = "6px";
    const viewBtn = document.createElement("button");
    viewBtn.className = "btn btn-ghost btn-sm";
    viewBtn.textContent = "View";
    viewBtn.addEventListener("click", () => openCareerModal(c.id));
    const removeBtn = document.createElement("button");
    removeBtn.className = "btn btn-ghost btn-sm";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => saveCareer(c.id));
    btnGroup.append(viewBtn, removeBtn);
    row.appendChild(btnGroup);
    wrap.appendChild(row);
  });
}

function renderSkillGaps() {
  const wrap = document.getElementById("dashSkillGaps");
  const entries = Object.entries(state.skillGaps);
  wrap.innerHTML = `<h4>Skill Development Status</h4>`;
  if (!entries.length) {
    wrap.innerHTML += `<p class="dash-empty">Run a Skill Gap Analysis to see your progress tracked here.</p>`;
    return;
  }
  entries.forEach(([careerId, gap]) => {
    const career = CAREERS.find(c => c.id === careerId);
    if (!career) return;
    const total = gap.have.length + gap.missing.length;
    const pct = total ? Math.round((gap.have.length / total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "dash-list-item";
    row.style.flexDirection = "column";
    row.style.alignItems = "stretch";
    row.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:6px;"><span>${career.icon} ${career.name}</span><span style="font-family:var(--font-mono); color:var(--emerald-soft);">${pct}%</span></div>
      <div class="progress-track" style="margin:0;"><div class="progress-fill" style="width:${pct}%;"></div></div>
    `;
    wrap.appendChild(row);
  });
}

function renderGoals() {
  const wrap = document.getElementById("dashGoals");
  wrap.innerHTML = `<h4>Upcoming Goals</h4><div id="goalListInner"></div>
    <div class="add-goal-row">
      <input type="text" id="newGoalInput" placeholder="Add a goal, e.g. Finish NEET Biology revision" />
      <button class="btn btn-primary btn-sm" id="addGoalBtn">Add</button>
    </div>`;

  const list = document.getElementById("goalListInner");
  if (!state.goals.length) {
    list.innerHTML = `<p class="dash-empty">No goals yet — add your first one below.</p>`;
  } else {
    state.goals.forEach(g => {
      const row = document.createElement("div");
      row.className = "goal-row" + (g.done ? " done" : "");
      row.innerHTML = `<input type="checkbox" ${g.done ? "checked" : ""} /><span>${g.text}</span>`;
      row.querySelector("input").addEventListener("change", e => {
        g.done = e.target.checked;
        persist();
        refreshBadges();
        renderGoals();
        renderBadgesCard();
        if (g.done) toast("Goal completed! 🎉", "🏁");
      });
      list.appendChild(row);
    });
  }

  document.getElementById("addGoalBtn").addEventListener("click", addGoal);
  document.getElementById("newGoalInput").addEventListener("keydown", e => { if (e.key === "Enter") addGoal(); });
}

function addGoal() {
  const input = document.getElementById("newGoalInput");
  const text = input.value.trim();
  if (!text) return;
  state.goals.push({ id: `goal_${Date.now()}`, text, done: false });
  persist();
  renderGoals();
}

function renderRecommendations() {
  const wrap = document.getElementById("dashRecommendations");
  wrap.innerHTML = `<h4>AI Recommendations</h4>`;
  const recs = [];

  if (!state.assessment.completed) {
    recs.push({ text: "Take the Career DNA Assessment to unlock personalised matches.", action: () => goTo("assessment"), label: "Start" });
  } else {
    const topId = state.assessment.topMatches[0];
    const top = CAREERS.find(c => c.id === topId);
    if (top) recs.push({ text: `Your top match is ${top.name} — explore its full roadmap.`, action: () => { goTo("roadmap"); setTimeout(() => { const sel = document.getElementById("roadmapCareerSelect"); if (sel) sel.value = top.id; }, 60); }, label: "Build Roadmap" });
  }

  if (!Object.keys(state.skillGaps).length) {
    recs.push({ text: "Run a Skill Gap Analysis on a career you're curious about.", action: () => goTo("skillgap"), label: "Analyze" });
  }
  if (!state.studyPlans.length) {
    recs.push({ text: "Build a study plan for an upcoming exam.", action: () => goTo("planner"), label: "Plan" });
  }
  if (state.savedCareers.length < 2) {
    recs.push({ text: "Save a few more careers to compare your options side by side.", action: () => goTo("explorer"), label: "Explore" });
  }
  if (!recs.length) recs.push({ text: "You're using the platform well — keep tracking progress on your roadmap and goals.", action: () => goTo("roadmap"), label: "View Roadmap" });

  recs.slice(0, 4).forEach(r => {
    const row = document.createElement("div");
    row.className = "dash-list-item";
    row.innerHTML = `<span>${r.text}</span>`;
    const btn = document.createElement("button");
    btn.className = "btn btn-ghost btn-sm";
    btn.textContent = r.label;
    btn.addEventListener("click", r.action);
    row.appendChild(btn);
    wrap.appendChild(row);
  });
}
