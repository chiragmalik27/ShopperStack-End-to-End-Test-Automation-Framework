import { expect } from "@playwright/test";

export const baseURL = "https://www.shoppersstack.com/shopping";

export const credentials = {
  email: "chiragm@gmail.com",
  password: "Chirag@123",
  role: "SHOPPER",
};

export async function loginAndGetAuth(request) {
  const response = await request.post(`${baseURL}/users/login`, {
    data: credentials,
    ignoreHTTPSErrors: true,
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  const token =
    body?.data?.jwtToken ||
    body?.data?.token ||
    body?.jwtToken ||
    body?.token;
  const shopperId =
    body?.data?.userId ??
    body?.data?.shopperId ??
    body?.data?.id ??
    body?.userId ??
    body?.shopperId ??
    body?.id;

  expect(token, "Missing auth token from login").toBeTruthy();
  expect(shopperId, "Missing shopperId from login").toBeTruthy();

  return { token, shopperId, loginBody: body };
}

export function authHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

export function buildAddressPayload(overrides = {}) {
  const unique = Date.now();
  return {
    buildingInfo: `Block-${unique}`,
    city: "Bengaluru",
    country: "India",
    landmark: "Near Park",
    name: "Api Test",
    phone: "9876543210",
    pincode: "560001",
    state: "Karnataka",
    type: "HOME",
    ...overrides,
  };
}

export function extractAddressId(body) {
  return (
    body?.data?.addressId ||
    body?.data?.id ||
    body?.data?.address?.addressId ||
    body?.data?.address?.id ||
    body?.addressId ||
    body?.id
  );
}

export function extractWishlistId(body) {
  return (
    body?.data?.wishlistId ||
    body?.data?.id ||
    body?.data?.wishlist?.wishlistId ||
    body?.data?.wishlist?.id ||
    body?.wishlistId ||
    body?.id
  );
}

export function getItemsList(body) {
  return (
    body?.data?.items ||
    body?.data?.data ||
    body?.data ||
    body?.items ||
    []
  );
}
