import { env } from "../config/env.js";

export function applyPublicCommissionShare(value) {
  const number = parseNumericValue(value);

  if (number === null) {
    return null;
  }

  return roundMoney(number * getPublicCommissionRatio());
}

export function buildPublicCommission(rawCommission) {
  return {
    sharePercent: env.publicCommissionSharePercent,
    displayed: {
      rate: applyPublicCommissionShare(rawCommission?.rate),
      amount: applyPublicCommissionShare(rawCommission?.amount)
    }
  };
}

function getPublicCommissionRatio() {
  const percent = Number.isFinite(env.publicCommissionSharePercent)
    ? env.publicCommissionSharePercent
    : 50;

  return Math.max(0, Math.min(percent, 100)) / 100;
}

function parseNumericValue(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}
