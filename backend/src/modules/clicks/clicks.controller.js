import { asyncHandler } from "../../utils/asyncHandler.js";
import * as clicksService from "./clicks.service.js";

export const listClicks = asyncHandler(async (req, res) => {
  const clicks = await clicksService.listClicks(req.user.id);
  res.json({ data: clicks });
});

export const trackClick = asyncHandler(async (req, res) => {
  const click = await clicksService.trackClick(req.body);
  res.status(201).json({ data: click });
});
