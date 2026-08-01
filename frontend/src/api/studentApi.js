import api from "./axiosInstance";

export const studentApi = {
  // 🔥 AUTH SYNC (FINAL + SAFE)
  syncUser: (clerkId, params = {}) => {
    // ❌ Prevent undefined clerkId
    if (!clerkId || clerkId === "undefined") {
      console.error("❌ Invalid clerkId:", clerkId);
      return Promise.reject("Invalid clerkId");
    }

    // ❌ Ensure email is always sent
    if (!params.email) {
      console.error("❌ Email missing in params:", params);
      return Promise.reject("Email is required");
    }

    console.log("📡 API CALL → /students/clerk/", clerkId, params);

    return api.get(`/students/clerk/${clerkId}`, {
      params: {
        email: params.email,
        name: params.name || "User",
      },
    });
  },

  // ✅ CRUD
  register: (data) => api.post("/students", data),
  getById: (id) => api.get(`/students/${id}`),
  update: (id, data) => api.put(`/students/${id}`, data),

  // ✅ PROFILE
  updatePhoto: (id, url) =>
    api.patch(`/students/${id}/photo?url=${encodeURIComponent(url)}`),

  updateResume: (id, url) =>
    api.patch(`/students/${id}/resume?url=${encodeURIComponent(url)}`),

  updateStreak: (id) => api.patch(`/students/${id}/streak`),

  // ✅ FETCH
  getAll: () => api.get("/students"),
  getPublicByRole: (role) => api.get(`/students/public?role=${role}`),
  getOpenToWork: () => api.get("/students/open-to-work"),
  stats: () => api.get("/students/stats"),

  // ✅ DELETE
  delete: (id) => api.delete(`/students/${id}`),
};
