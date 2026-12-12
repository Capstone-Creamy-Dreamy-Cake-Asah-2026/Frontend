import api from "./api";

export async function getRetentionStats() {
  const res = await api.get("/admin/retention/stats");
  return res.data?.data ?? res.data;
}

export async function getUpcomingReminders(params = {}) {
  const res = await api.get("/admin/retention/reminders", { params });
  return res.data?.data ?? res.data;
}

export async function getRetentionSettings() {
  const res = await api.get("/admin/retention/settings");
  return res.data?.data ?? res.data;
}

export async function updateRetentionSettings(payload) {
  try {
    const res = await api.put("/admin/retention/settings", payload);
    return res.data?.data ?? res.data;
  } catch (error) {
    console.log("Payload:", error.config?.data);
    console.log("Response:", error.response?.data);
  }
}

export async function updateReminderFollowup(id, status) {
  const res = await api.patch(`/admin/retention/reminders/${id}/followup`, {
    adminFollowupStatus: status,
    status,
  });
  return res.data?.data ?? res.data;
}
