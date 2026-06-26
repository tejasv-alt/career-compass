// ============================================================
// CareerCompass AI — Saved Careers (shared across Explorer, Assessment, Dashboard)
// ============================================================
import { state, persist } from "./storage.js";
import { addXP, refreshBadges } from "./badges.js";
import { toast, showBadgeToasts } from "./ui.js";

export function isSaved(careerId) {
  return state.savedCareers.includes(careerId);
}

export function saveCareer(careerId) {
  if (state.savedCareers.includes(careerId)) {
    state.savedCareers = state.savedCareers.filter(id => id !== careerId);
    persist();
    toast("Removed from saved careers", "🗑️");
  } else {
    state.savedCareers.push(careerId);
    addXP(8);
    persist();
    const newBadges = refreshBadges();
    toast("Saved to your dashboard", "⭐");
    if (newBadges.length) showBadgeToasts(newBadges);
  }
  document.dispatchEvent(new CustomEvent("savedCareersChanged"));
}
