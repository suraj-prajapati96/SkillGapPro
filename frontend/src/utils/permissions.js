// utils/permissions.js

export const isProUser = (user) => {
  return user?.isPro === true;
};

export const canAccess = (user, feature) => {
  if (!user) return false;

  const PRO_FEATURES = [
    "UNLIMITED_ASSESSMENTS",
    "ROADMAP",
    "ADVANCED_ANALYTICS",
    "DOWNLOAD_REPORT",
  ];

  if (PRO_FEATURES.includes(feature)) {
    return isProUser(user);
  }

  return true;
};
