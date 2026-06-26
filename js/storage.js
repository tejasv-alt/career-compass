// ============================================================
// CareerCompass AI — Storage Module
// Single source of truth for everything persisted to localStorage.
// ============================================================

const KEY = "careercompass_state_v1";

const DEFAULT_STATE = {
  profile: { name: "", grade: "", stream: "" },
  assessment: { completed: false, traitScores: null, topMatches: [], completedAt: null },
  savedCareers: [],          // array of career ids
  skillGaps: {},             // careerId -> { have: [], missing: [], plan: [] }
  roadmaps: {},              // careerId -> { steps: [{label, done}], createdAt }
  studyPlans: [],            // [{id, goal, hoursPerWeek, weeks, schedule, createdAt}]
  goals: [],                 // [{id, text, done, dueLabel}]
  badges: [],                // array of badge ids earned
  xp: 0,
  lostMode: { history: [], result: null },
  visited: { explorer: false, mentor: false, assessment: false, skillgap: false, roadmap: false, examhub: false, planner: false, lost: false }
};

function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return clone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    // shallow-merge to survive schema additions across versions
    return { ...clone(DEFAULT_STATE), ...parsed };
  } catch (e) {
    console.warn("CareerCompass: failed to load state, resetting.", e);
    return clone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("CareerCompass: failed to save state.", e);
  }
}

export function resetState() {
  localStorage.removeItem(KEY);
  return clone(DEFAULT_STATE);
}

// Global mutable singleton — modules import `state` and call `persist()`.
export let state = loadState();

export function persist() {
  saveState(state);
}

export function markVisited(key) {
  if (state.visited[key] !== true) {
    state.visited[key] = true;
    persist();
  }
}
