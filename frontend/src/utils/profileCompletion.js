export const getProfileCompletion = (user, profile) => {
  if (!user) return 0;

  let score = 0;

  if (user.role) score += 30;
  if (user.profileCompleted) score += 40;

  if (profile) {
    if (profile.skills) score += 10;
    if (profile.targetRole) score += 10;
    if (profile.cgpa) score += 10;
  }

  return score;
};
