// src/utils/gapCalculator.js
export function computeGap(studentScore, required) {
  const gap = required - studentScore;
  const priority = gap >= 5 ? "Critical" : gap >= 3 ? "Moderate" : "Good";
  const color = gap >= 5 ? "#f75a5a" : gap >= 3 ? "#f5c842" : "#22d3a0";
  return { gap, priority, color };
}

export function computeReadiness(skillScores) {
  if (!skillScores?.length) return 0;
  const avg =
    skillScores.reduce(
      (sum, s) => sum + (s.studentScore / s.industryRequired) * 100,
      0,
    ) / skillScores.length;
  return Math.min(Math.round(avg * 10) / 10, 100);
}

export function computeMatchPercent(requiredSkills, assessmentScores) {
  if (!requiredSkills?.length) return 100;
  const scoreMap = {};
  assessmentScores?.forEach((s) => {
    scoreMap[s.skillName] = s.studentScore;
  });
  const avg =
    requiredSkills.reduce((sum, r) => {
      const s = scoreMap[r.skillName] || 0;
      return sum + Math.min(s / r.minScore, 1) * 100;
    }, 0) / requiredSkills.length;
  return Math.round(Math.min(avg, 100) * 10) / 10;
}

// src/utils/formatters.js
export const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";
export const fmtAmount = (p) => `₹${(p / 100).toLocaleString("en-IN")}`;
export const fmtPercent = (n) => `${n}%`;
export const capitalize = (s) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
export const truncate = (s, n = 40) =>
  s?.length > n ? s.slice(0, n) + "..." : s;

// src/utils/roleRouter.js
export function getDashboardPath(role) {
  if (role === "student") return "/student";
  if (role === "admin") return "/admin";
  if (role === "employer") return "/employer";
  return "/";
}
