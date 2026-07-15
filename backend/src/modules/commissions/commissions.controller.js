import { asyncHandler } from "../../utils/asyncHandler.js";
import * as commissionsService from "./commissions.service.js";

export const listCommissions = asyncHandler(async (req, res) => {
  const commissions = await commissionsService.listCommissions(req.user.id);
  res.json({ data: commissions });
});
