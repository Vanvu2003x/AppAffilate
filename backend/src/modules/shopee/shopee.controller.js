import { asyncHandler } from "../../utils/asyncHandler.js";
import * as shopeeService from "./shopee.service.js";

export const generateShortLink = asyncHandler(async (req, res) => {
  const result = await shopeeService.generateShortLink(req.user, req.body);
  res.status(201).json({ data: result });
});

export const getProductOffers = asyncHandler(async (req, res) => {
  const result = await shopeeService.getProductOffers(req.query);
  res.json({ data: result });
});
