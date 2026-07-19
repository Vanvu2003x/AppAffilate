export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 4000,
  corsOrigin: process.env.CORS_ORIGIN || "*",
  jwtSecret: process.env.JWT_SECRET || "change-this-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  googleClientId: process.env.GOOGLE_CLIENT_ID || "",
  shopeeAffiliateEndpoint:
    process.env.SHOPEE_AFFILIATE_ENDPOINT ||
    "https://open-api.affiliate.shopee.vn/graphql",
  shopeeAffiliateAppId: process.env.SHOPEE_AFFILIATE_APP_ID || "",
  shopeeAffiliateSecret: process.env.SHOPEE_AFFILIATE_SECRET || "",
  publicCommissionSharePercent:
    Number(process.env.PUBLIC_COMMISSION_SHARE_PERCENT) || 50,
  vietQrBanksEndpoint:
    process.env.VIETQR_BANKS_ENDPOINT || "https://api.vietqr.io/v2/banks",
  cookieSecure: process.env.COOKIE_SECURE === "true",
  cookieSameSite: process.env.COOKIE_SAME_SITE || "lax",
};
