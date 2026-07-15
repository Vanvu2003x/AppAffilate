import { ApiError } from "../../utils/apiError.js";
import { buildPublicCommission } from "../../utils/commission.js";
import { requestShopeeAffiliateGraphQL } from "./shopeeAffiliate.client.js";

export async function generateShortLink(user, payload) {
  if (!payload?.originUrl) {
    throw new ApiError(400, "originUrl is required");
  }

  const subIds = buildSubIds(user, payload.subIds);
  const query = `
    mutation GenerateShortLink($input: GenerateShortLinkInput!) {
      generateShortLink(input: $input) {
        shortLink
      }
    }
  `;

  const data = await requestShopeeAffiliateGraphQL({
    query,
    variables: {
      input: {
        originUrl: payload.originUrl,
        subIds
      }
    }
  });

  return {
    provider: "SHOPEE",
    originUrl: payload.originUrl,
    affiliateUrl: data.generateShortLink.shortLink,
    subIds,
    commission: buildPublicCommission({
      rate: data.generateShortLink.commissionRate,
      amount: data.generateShortLink.commission
    })
  };
}

export async function getProductOffers(queryParams) {
  const query = `
    query ProductOffers(
      $keyword: String,
      $page: Int,
      $limit: Int,
      $sortType: Int,
      $listType: Int
    ) {
      productOfferV2(
        keyword: $keyword,
        page: $page,
        limit: $limit,
        sortType: $sortType,
        listType: $listType
      ) {
        nodes {
          itemId
          shopId
          productName
          shopName
          imageUrl
          productLink
          offerLink
          commissionRate
          sellerCommissionRate
          shopeeCommissionRate
          commission
          priceMin
          priceMax
          sales
          ratingStar
        }
      }
    }
  `;

  const data = await requestShopeeAffiliateGraphQL({
    query,
    variables: {
      keyword: queryParams.keyword || null,
      page: toPositiveInt(queryParams.page, 1),
      limit: toPositiveInt(queryParams.limit, 10),
      sortType: toPositiveInt(queryParams.sortType, 1),
      listType: toPositiveInt(queryParams.listType, 0)
    }
  });

  return {
    ...data.productOfferV2,
    nodes: data.productOfferV2.nodes.map((offer) => ({
      ...offer,
      commission: buildPublicCommission({
        rate: offer.commissionRate,
        amount: offer.commission
      })
    }))
  };
}

function buildSubIds(user, subIds = []) {
  const normalizedSubIds = Array.isArray(subIds)
    ? subIds.map((item) => String(item).trim()).filter(Boolean)
    : [];

  return [`user_${user.id}`, ...normalizedSubIds].slice(0, 5);
}

function toPositiveInt(value, fallback) {
  const number = Number(value);
  return Number.isInteger(number) && number >= 0 ? number : fallback;
}
