const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
let csrfToken: string | null = null;
export type AuthUser = {
  id: string;
  email: string;
  name?: string | null;
  username?: string | null;
  avatarUrl?: string | null;
  authProvider?: string;
  role?: string;
  referralCode?: string;
};

export type Profile = {
  id: string | null;
  userId: string;
  gmail: string;
  fullName: string | null;
  displayName: string | null;
  avatar: string | null;
  phone: string | null;
  dob: string | null;
  gender: string;
  bio: string | null;
  address: string | null;
  referralCode: string;
};

export type Wallet = {
  id: string;
  userId: string;
  currentBalance: number;
  totalReceived: number;
  totalWithdrawn: number;
};

export type Bank = {
  id: number;
  name: string;
  code: string;
  bin: string;
  shortName: string;
  logo?: string;
};

export type BankAccount = {
  id: string;
  userId: string;
  bankCode: string;
  bankBin?: string | null;
  bankName: string;
  bankShortName?: string | null;
  accountNumber: string;
  accountName: string;
  isDefault: boolean;
};

export type AffiliateLinkResult = {
  provider: string;
  originUrl: string;
  affiliateUrl: string;
  subIds: string[];
  commission?: {
    sharePercent: number;
    displayed: {
      rate: number | null;
      amount: number | null;
    };
  };
};

export type ProductOffer = {
  itemId?: string;
  shopId?: string;
  productName?: string;
  shopName?: string;
  imageUrl?: string;
  productLink?: string;
  offerLink?: string;
  commission?: {
    sharePercent: number;
    displayed: {
      rate: number | null;
      amount: number | null;
    };
  };
};

export type AuthResponse = {
  user: AuthUser;
};

export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

// export function getToken() {
//   if (typeof window === "undefined") {
//     return null;
//   }

//   return window.localStorage.getItem("auth_token");
// }

// export function setToken(token: string) {
//   window.localStorage.setItem("auth_token", token);
// }

// export function clearToken() {
//   window.localStorage.removeItem("auth_token");
// }
async function getCsrfToken() {
  if (csrfToken) {
    return csrfToken;
  }

  const response = await fetch(`${API_URL}/api/csrf-token`, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok || !data?.csrfToken) {
    throw new Error(data?.message || "Could not get CSRF token");
  }

  csrfToken = data.csrfToken;
  return csrfToken;
}
function needsCsrf(method?: string) {
  const normalizedMethod = (method || "GET").toUpperCase();
  return !["GET", "HEAD", "OPTIONS"].includes(normalizedMethod);
}
export async function login(email: string, password: string) {
  return request<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}
export async function logout() {
  return request<{ message: string }>("/api/auth/logout", {
    method: "POST",
  });
}
export async function register(email: string, password: string, name: string) {
  return request<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password, name }),
  });
}

export async function getCurrentProfile() {
  return request<{ data: Profile }>("/api/users/me", {
    // headers: authHeaders(),
  });
}

export async function getCurrentAuthUser() {
  return request<AuthUser>("/api/auth/me", {
    // headers: authHeaders(),
  });
}

export async function updateProfile(data: Partial<Profile>) {
  return request<{ data: Profile }>("/api/users/me", {
    method: "PATCH",
    // headers: authHeaders(),
    body: JSON.stringify(data),
  });
}

export async function updateProfileFormData(data: FormData) {
  return request<{ data: Profile }>("/api/users/me", {
    method: "PATCH",
    body: data,
  });
}

export async function changePassword(data: ChangePasswordPayload) {
  return request<{ message: string }>("/api/users/me/password", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function getAssetUrl(path?: string | null) {
  if (!path) {
    return null;
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${API_URL}${path}`;
}

export async function getWallet() {
  return request<{ data: Wallet }>("/api/wallet", {
    // headers: authHeaders(),
  });
}

export async function getBanks() {
  return request<{ data: Bank[] }>("/api/wallet/banks", {
    // headers: authHeaders(),
  });
}

export async function getBankAccounts() {
  return request<{ data: BankAccount[] }>("/api/wallet/bank-accounts", {
    // headers: authHeaders(),
  });
}

export async function createBankAccount(data: {
  bankCode: string;
  accountNumber: string;
  accountName: string;
  isDefault?: boolean;
}) {
  return request<{ data: BankAccount }>("/api/wallet/bank-accounts", {
    method: "POST",
    // headers: authHeaders(),
    body: JSON.stringify(data),
  });
}

export async function deleteBankAccount(id: string) {
  return request<void>(`/api/wallet/bank-accounts/${id}`, {
    method: "DELETE",
    // headers: authHeaders(),
  });
}

export async function createAffiliateLink(originUrl: string) {
  return request<{ data: AffiliateLinkResult }>("/api/affiliate/links", {
    method: "POST",
    // headers: authHeaders(),
    body: JSON.stringify({ originUrl }),
  });
}

export async function getShopeeOffers(keyword: string) {
  const params = new URLSearchParams({
    keyword,
    page: "1",
    limit: "10",
  });

  return request<{ data: { nodes: ProductOffer[] } }>(
    `/api/shopee/product-offers?${params}`,
    {
      // headers: authHeaders(),
    },
  );
}

// function authHeaders(): Record<string, string> {
//   const token = getToken();

//   return token ? { Authorization: `Bearer ${token}` } : {};
// }

async function request<T>(path: string, init: RequestInit = {}) {
  const isFormData = init.body instanceof FormData;
  const csrfHeader = needsCsrf(init.method)
    ? { "X-CSRF-Token": await getCsrfToken() }
    : {};
  const headers = new Headers(init.headers);

  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  Object.entries(csrfHeader).forEach(([key, value]) => {
    headers.set(key, value);
  });

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data as T;
}
