import { ApiError } from "../../utils/apiError.js";

const clicks = [
  {
    id: "click_001",
    linkId: "link_001",
    userId: "demo-user",
    clickedAt: new Date().toISOString()
  }
];

export async function listClicks(userId) {
  return clicks.filter((click) => click.userId === userId);
}

export async function trackClick(payload) {
  if (!payload?.linkId) {
    throw new ApiError(400, "linkId is required");
  }

  return {
    id: `click_${Date.now()}`,
    linkId: payload.linkId,
    userId: payload.userId || "anonymous",
    clickedAt: new Date().toISOString()
  };
}
