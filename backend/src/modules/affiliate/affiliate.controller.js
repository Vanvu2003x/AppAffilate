import { asyncHandler } from "../../utils/asyncHandler.js";
import * as affiliateService from "./affiliate.service.js";

export const createShopeeAffiliateLink = asyncHandler(async (req, res) => {
  const link = await affiliateService.createShopeeAffiliateLink(req.user, req.body);
  res.status(201).json({ data: link });
});
