const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

function findTokenInStorage(storage) {
  if (!storage) return "";
  const directKeys = [
    "adminToken",
    "accessToken",
    "access_token",
    "token",
    "jwt",
  ];
  for (const key of directKeys) {
    const val = storage.getItem(key);
    if (val && val !== "undefined" && val !== "null") {
      return val.replace(/^"|"$/g, "");
    }
  }

  // Cek jika token disimpan di dalam objek JSON (misal auth / admin / user)
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    const raw = storage.getItem(key);
    if (!raw || !raw.startsWith("{")) continue;
    try {
      const parsed = JSON.parse(raw);
      const nested =
        parsed?.accessToken ||
        parsed?.access_token ||
        parsed?.token ||
        parsed?.data?.accessToken ||
        parsed?.data?.token;
      if (typeof nested === "string" && nested.length > 10) {
        return nested;
      }
    } catch {
      // Abaikan non-JSON
    }
  }
  return "";
}

function getAuthHeaders() {
  const token =
    findTokenInStorage(localStorage) || findTokenInStorage(sessionStorage);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function parseImageUrls(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    // Format JSON array: ["https://..."]
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed.filter(Boolean) : [trimmed];
      } catch {
        return [trimmed];
      }
    }
    // Format PostgreSQL text[] literal: {"https://...","https://..."}
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      return trimmed
        .slice(1, -1)
        .split(",")
        .map((s) => s.replace(/^"|"$/g, "").trim())
        .filter(Boolean);
    }
    return [trimmed];
  }
  return [];
}

function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function mapPortfolioFromApi(item) {
  const images = parseImageUrls(item.image_url);
  const displayDate = formatDisplayDate(item.completion_date);
  const detailParts = [
    item.cake_type_spec || item.base_cake,
    displayDate,
  ].filter(Boolean);

  return {
    id: item.id,
    title: item.name || "",
    category: item.cake_type_spec || "",
    categoryId: item.category_id || "",
    baseCake: item.base_cake || "",
    flavor: item.flavor || "",
    finishedDate: item.completion_date
      ? String(item.completion_date).slice(0, 10)
      : "",
    detail: detailParts.join(" · "),
    price: item.realized_price != null ? Number(item.realized_price) : null,
    image: images[0] || "/img/harga-cake.webp",
    images,
  };
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/catalog/categories`, {
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || "Gagal memuat kategori kue");
  }
  return Array.isArray(json?.data)
    ? json.data
    : Array.isArray(json)
      ? json
      : [];
}

export async function fetchPortfolios() {
  const res = await fetch(`${API_BASE}/catalog/portfolios`, {
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || "Gagal memuat data portofolio");
  }
  const list = Array.isArray(json?.data)
    ? json.data
    : Array.isArray(json)
      ? json
      : [];
  return list.map(mapPortfolioFromApi);
}

function buildPortfolioFormData(payload) {
  const fd = new FormData();
  fd.append("name", (payload.title || "").trim());
  fd.append("categoryId", String(payload.categoryId || ""));
  fd.append(
    "cakeTypeSpec",
    (payload.category || payload.cakeTypeSpec || "").trim(),
  );
  fd.append("baseCake", (payload.baseCake || "").trim());
  fd.append("flavor", (payload.flavor || "").trim());
  fd.append(
    "completionDate",
    payload.finishedDate || new Date().toISOString().slice(0, 10),
  );
  fd.append("realizedPrice", String(Number(payload.price) || 0));
  fd.append("visibilityStatus", "published");

  const files = (payload.photos || [])
    .map((p) => p.file)
    .filter((file) => file instanceof File);

  files.forEach((file) => {
    fd.append("images", file);
  });

  return fd;
}

export async function createPortfolioApi(payload) {
  const fd = buildPortfolioFormData(payload);
  const res = await fetch(`${API_BASE}/admin/portfolios`, {
    method: "POST",
    headers: {
      ...getAuthHeaders(),
    },
    credentials: "include",
    body: fd,
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || "Gagal menambahkan karya portofolio");
  }
  return json?.data || json;
}

export async function updatePortfolioApi(id, payload) {
  const fd = buildPortfolioFormData(payload);
  const res = await fetch(`${API_BASE}/admin/portfolios/${id}`, {
    method: "PUT",
    headers: {
      ...getAuthHeaders(),
    },
    credentials: "include",
    body: fd,
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || "Gagal memperbarui karya portofolio");
  }
  return json?.data || json;
}

export async function deletePortfolioApi(id) {
  const res = await fetch(`${API_BASE}/admin/portfolios/${id}`, {
    method: "DELETE",
    headers: {
      ...getAuthHeaders(),
    },
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || "Gagal menghapus karya portofolio");
  }
  return json;
}

export async function fetchPortfolioOptions() {
  const res = await fetch(`${API_BASE}/catalog/portfolio-options`, {
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || "Gagal memuat opsi dropdown");
  }
  return (
    json?.data || {
      categories: [],
      products: [],
      variants: [],
      customizationOptions: [],
    }
  );
}
