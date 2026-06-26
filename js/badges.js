// ============================================================
// CareerCompass AI — Achievements Module
// ============================================================
import { state, persist } from "./storage.js";

export const BADGES = [
  { id: "first-steps", label: "First Steps", icon: "🧭", desc: "Started your CareerCompass journey.", check: s => Object.values(s.visited).some(Boolean) },
  { id: "dna-mapped", label: "DNA Mapped", icon: "🧬", desc: "Completed the Career DNA Assessment.", check: s => s.assessment.completed },
  { id: "explorer", label: "Career Explorer", icon: "🗺️", desc: "Browsed the Career Explorer.", check: s => s.visited.explorer },
  { id: "curator", label: "Career Curator", icon: "⭐", desc: "Saved 3 or more careers.", check: s => s.savedCareers.length >= 3 },
  { id: "gap-finder", label: "Gap Finder", icon: "🔍", desc: "Ran your first Skill Gap Analysis.", check: s => Object.keys(s.skillGaps).length > 0 },
  { id: "route-planner", label: "Route Planner", icon: "🛣️", desc: "Generated a Career Roadmap.", check: s => Object.keys(s.roadmaps).length > 0 },
  { id: "scholar", label: "Scholar Search", icon: "🎓", desc: "Visited the Exam & Scholarship Hub.", check: s => s.visited.examhub },
  { id: "scheduler", label: "Time Architect", icon: "🗓️", desc: "Built a Study Plan.", check: s => s.studyPlans.length > 0 },
  { id: "found-direction", label: "Found Direction", icon: "🔦", desc: "Completed I Am Lost mode.", check: s => !!s.lostMode.result },
  { id: "goal-getter", label: "Goal Getter", icon: "🏁", desc: "Completed a goal on your dashboard.", check: s => s.goals.some(g => g.done) },
  { id: "committed", label: "Committed", icon: "🔥", desc: "Reached 100 XP of career-building progress.", check: s => s.xp >= 100 },
  { id: "all-rounder", label: "All-Rounder", icon: "🏆", desc: "Used every core feature at least once.", check: s => Object.values(s.visited).every(Boolean) }
];

export function addXP(amount) {
  state.xp = (state.xp || 0) + amount;
  refreshBadges();
  persist();
  document.dispatchEvent(new CustomEvent("ccXpChanged"));
}

export function refreshBadges() {
  const earnedNow = [];
  BADGES.forEach(b => {
    const has = state.badges.includes(b.id);
    const qualifies = b.check(state);
    if (qualifies && !has) {
      state.badges.push(b.id);
      earnedNow.push(b);
    }
  });
  if (earnedNow.length) persist();
  return earnedNow;
}

export function levelFromXP(xp) {
  // Simple curve: every 60 XP = one level, capped label at "Pathfinder Pro"
  const level = Math.floor(xp / 60) + 1;
  const titles = ["Wanderer", "Seeker", "Navigator", "Pathfinder", "Strategist", "Pathfinder Pro"];
  const title = titles[Math.min(level - 1, titles.length - 1)];
  const xpIntoLevel = xp % 60;
  return { level, title, xpIntoLevel, xpForNext: 60 };
}
