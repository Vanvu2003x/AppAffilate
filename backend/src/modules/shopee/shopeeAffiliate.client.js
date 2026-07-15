import crypto from "node:crypto";

import { env } from "../../config/env.js";
import { ApiError } from "../../utils/apiError.js";

export async function requestShopeeAffiliateGraphQL(payload) {
  assertShopeeCredentials();

  const timestamp = Math.floor(Date.now() / 1000);
  const body = JSON.stringify(payload);
  const authorization = buildAffiliateAuthorizationHeader({
    body,
    timestamp
  });

  const response = await fetch(env.shopeeAffiliateEndpoint, {
    method: "POST",
    headers: {
      Authorization: authorization,
      "Content-Type": "application/json"
    },
    body
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(response.status, "Shopee Affiliate API request failed");
  }

  if (result?.errors?.length) {
    throw new ApiError(502, result.errors[0].message || "Shopee Affiliate API returned errors");
  }

  return result.data;
}

function buildAffiliateAuthorizationHeader({ body, timestamp }) {
  const signatureBase = `${env.shopeeAffiliateAppId}${timestamp}${body}${env.shopeeAffiliateSecret}`;
  const signature = crypto.createHash("sha256").update(signatureBase).digest("hex");

  return [
    `SHA256 Credential=${env.shopeeAffiliateAppId}`,
    `Signature=${signature}`,
    `Timestamp=${timestamp}`
  ].join(", ");
}

function assertShopeeCredentials() {
  if (!env.shopeeAffiliateAppId || !env.shopeeAffiliateSecret) {
    throw new ApiError(500, "Shopee Affiliate credentials are not configured");
  }
}
