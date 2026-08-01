// src/api/adminApi.js
import api from "./axiosInstance";
export const adminApi = {
  // ✅ CORRECT
  register: (data) => api.post("/admins", data),
  getByClerkId: (clerkId) => api.get(`/admin/clerk/${clerkId}`),
  getAllStudents: () => api.get("/students"),
  getAllEmployers: () => api.get("/employers"),
  getPendingEmployers: () => api.get("/employers/pending"),
  verifyEmployer: (id) => api.patch(`/employers/${id}/verify`),
  deleteStudent: (id) => api.delete(`/students/${id}`),
  getSkills: () => api.get("/skills"),
  createSkill: (data) => api.post("/skills", data),
  updateSkill: (id, data) => api.put(`/skills/${id}`, data),
  deleteSkill: (id) => api.delete(`/skills/${id}`),
  getJobRoles: () => api.get("/jobroles"),
  createJobRole: (data) => api.post("/jobroles", data),
  updateJobRole: (id, data) => api.put(`/jobroles/${id}`, data),
  deleteJobRole: (id) => api.delete(`/jobroles/${id}`),
  getPayments: () => api.get("/payments"),
  paymentStats: () => api.get("/payments/stats"),
  studentStats: () => api.get("/students/stats"),
};

// src/api/employerApi.js
import api2 from "./axiosInstance";
export const employerApi = {
  register: (data) => api2.post("/employers/register", data),
  getByClerkId: (clerkId) => api2.get(`/employers/clerk/${clerkId}`),
  update: (id, data) => api2.put(`/employers/${id}`, data),
  getJobs: (employerId) => api2.get(`/jobs/employer/${employerId}`),
  createJob: (data) => api2.post("/jobs", data),
  updateJob: (id, data) => api2.put(`/jobs/${id}`, data),
  toggleJob: (id) => api2.patch(`/jobs/${id}/toggle`),
  deleteJob: (id) => api2.delete(`/jobs/${id}`),
  getTalentPool: (role) => api2.get(`/students/public?role=${role}`),
  shortlist: (data) => api2.post("/shortlists", data),
  getShortlists: (employerId) => api2.get(`/shortlists/employer/${employerId}`),
  updateStatus: (id, status) =>
    api2.patch(`/shortlists/${id}/status`, { status }),
  getTopMatches: (jobId, min) =>
    api2.get(`/shortlists/job/${jobId}/top?min=${min}`),
};

// src/api/paymentApi.js
import api3 from "./axiosInstance";
export const paymentApi = {
  createOrder: (data) => api3.post("/payments/create-order", data),
  verifyPayment: (data) => api3.post("/payments/verify", data),
  getByStudent: (id) => api3.get(`/payments/student/${id}`),
};

// src/api/assessmentApi.js
import api4 from "./axiosInstance";
export const assessmentApi = {
  submit: (data) => api4.post("/assessments", data),
  getLatest: (studentId) =>
    api4.get(`/assessments/student/${studentId}/latest`),
  getAll: (studentId) => api4.get(`/assessments/student/${studentId}`),
  getGaps: (studentId) => api4.get(`/assessments/student/${studentId}/gaps`),
};

// src/api/jobApi.js
import api5 from "./axiosInstance";
export const jobApi = {
  getActive: () => api5.get("/jobs/active"),
  getById: (id) => api5.get(`/jobs/${id}`),
  getByType: (type) => api5.get(`/jobs/type/${type}`),
  getMatching: (skills) => api5.post("/jobs/match", skills),
};
