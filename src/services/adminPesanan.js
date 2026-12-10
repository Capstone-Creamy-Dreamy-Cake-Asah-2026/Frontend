import api from "./api";

export async function getAdminOrders(params = {}) {
  const res = await api.get("/admin/orders", { params });
  return res.data?.data;
}

export async function getOrderStatusCounts() {
  const res = await api.get("/admin/orders/status/counts");
  return res.data?.data;
}
