// src/api/templates.js
import api from "./client";

/**
 * Lấy danh sách template từ BE.
 * BE route: GET /api/templates
 * (baseURL trong client.js đã có /api)
 */
export async function getTemplates() {
  try {
    const { data } = await api.get("/templates");
    return data;
  } catch (err) {
    console.error("❌ Lỗi khi tải templates:", err);
    throw err;
  }
}
