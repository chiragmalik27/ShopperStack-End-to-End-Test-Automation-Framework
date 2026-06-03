import { test, expect } from "@playwright/test";
import { baseURL, getItemsList } from "./apiClient";

test("Products alpha list", async ({ request }) => {
  const response = await request.get(`${baseURL}/products/alpha`, {
    ignoreHTTPSErrors: true,
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  const items = getItemsList(body);
  expect(items.length).toBeGreaterThan(0);
});

test("Product details by id", async ({ request }) => {
  const listResponse = await request.get(`${baseURL}/products/alpha`, {
    ignoreHTTPSErrors: true,
  });
  expect(listResponse.status()).toBe(200);
  const listBody = await listResponse.json();
  const items = getItemsList(listBody);
  const productId = items?.[0]?.productId ?? items?.[0]?.id;
  expect(productId, "Missing productId from list").toBeTruthy();

  const detailResponse = await request.get(
    `${baseURL}/products/${productId}`,
    { ignoreHTTPSErrors: true }
  );

  expect(detailResponse.status()).toBe(200);
  const detailBody = await detailResponse.json();
  expect(detailBody).toBeTruthy();
});