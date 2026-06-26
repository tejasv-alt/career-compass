// ============================================================
// CareerCompass AI — Main Entry Point
// ============================================================
import { initRouter, onViewChange, goTo } from "./router.js";
import { initAssessment } from "./assessment.js";
import { initMentor } from "./mentor.js";
import { initExplorer } from "./explorer.js";
import { initSkillGap } from "./skillgap.js";
import { initRoadmap } from "./roadmap.js";
import { initExamHub } from "./examhub.js";
import { initPlanner } from "./planner.js";
import { initLostMode } from "./lostmode.js";
import { initDashboard, renderDashboard } from "./dashboard.js";
import { state } from "./storage.js";
import { levelFromXP } from "./badges.js";

function updateXpPill() {
  const { level, title } = levelFromXP(state.xp || 0);
  const pill = document.getElementById("navXpPill");
  if (pill) pill.textContent = `Lv ${level} · ${state.xp || 0} XP`;
}

function initHeroCompass() {
  const fogCluster = document.getElementById("fogCluster");
  const needle = document.getElementById("heroNeedle");
  if (!fogCluster || !needle) return;

  const dots = [];
  for (let i = 0; i < 16; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 40 + Math.random() * 90;
    const cx = 160 + Math.cos(angle) * radius;
    const cy = 160 + Math.sin(angle) * radius;
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", cx);
    c.setAttribute("cy", cy);
    c.setAttribute("r", 2 + Math.random() * 2.5);
    c.setAttribute("opacity", "0.55");
    fogCluster.appendChild(c);
    dots.push(c);
  }

  // Needle starts pointing in a "confused" random-ish direction, then resolves to clarity (north).
  needle.style.transform = "rotate(35deg)";
  setTimeout(() => {
    dots.forEach(d => d.setAttribute("opacity", "0"));
    needle.style.transform = "rotate(0deg)";
  }, 1400);

  // Gentle idle drift after resolving, purely decorative.
  setInterval(() => {
    const wobble = (Math.random() * 6 - 3).toFixed(1);
    needle.style.transform = `rotate(${wobble}deg)`;
  }, 5000);
}

function init() {
  initRouter();
  initHeroCompass();

  initAssessment();
  initMentor();
  initExplorer();
  initSkillGap();
  initRoadmap();
  initExamHub();
  initPlanner();
  initLostMode();
  initDashboard();

  onViewChange(view => {
    if (view === "dashboard") renderDashboard();
    if (view === "lost") initLostMode();
  });

  document.addEventListener("ccXpChanged", updateXpPill);
  updateXpPill();
}

document.addEventListener("DOMContentLoaded", init);
