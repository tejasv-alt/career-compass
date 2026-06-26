// ============================================================
// CareerCompass AI — Router
// Simple single-page view switcher driven by [data-nav] attributes.
// ============================================================

const VIEWS = ["home", "assessment", "mentor", "explorer", "skillgap", "roadmap", "examhub", "planner", "lost", "dashboard"];
const listeners = [];

export function onViewChange(fn) { listeners.push(fn); }

export function goTo(viewName) {
  if (!VIEWS.includes(viewName)) return;
  VIEWS.forEach(v => {
    const section = document.getElementById(`view-${v}`);
    if (section) section.classList.toggle("active", v === viewName);
  });
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.nav === viewName);
  });
  document.getElementById("mobileMenu")?.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  listeners.forEach(fn => fn(viewName));
}

export function initRouter() {
  document.body.addEventListener("click", e => {
    const target = e.target.closest("[data-nav]");
    if (target) {
      e.preventDefault();
      goTo(target.dataset.nav);
    }
  });

  // Build mobile menu mirroring desktop nav + dashboard link
  const mobileMenu = document.getElementById("mobileMenu");
  const items = [
    ["assessment", "Career DNA"], ["mentor", "AI Mentor"], ["explorer", "Explorer"],
    ["skillgap", "Skill Gap"], ["roadmap", "Roadmap"], ["examhub", "Exams & Scholarships"],
    ["planner", "Study Planner"], ["lost", "I Am Lost"], ["dashboard", "Dashboard"]
  ];
  items.forEach(([id, label]) => {
    const btn = document.createElement("button");
    btn.className = "nav-link";
    btn.dataset.nav = id;
    btn.textContent = label;
    mobileMenu.appendChild(btn);
  });

  document.getElementById("hamburgerBtn").addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    document.getElementById("hamburgerBtn").setAttribute("aria-expanded", String(open));
  });

  goTo("home");
}
