import { test, expect } from "@playwright/test";
import {
  authHeaders,
  baseURL,
  extractWishlistId,
  getItemsList,
  loginAndGetAuth,
} from "./apiClient";

test("Wishlist CRUD", async ({ request }) => {
  const { token, shopperId } = await loginAndGetAuth(request);

  const addResponse = await request.post(
    `${baseURL}/shoppers/${shopperId}/wishlist`,
    {
      data: {
        productId: 51,
        quantity: 1,
      },
      headers: authHeaders(token),
      ignoreHTTPSErrors: true,
    }
  );

  expect([200, 201]).toContain(addResponse.status());
  const addBody = await addResponse.json();
  const wishlistId = extractWishlistId(addBody);

  const listResponse = await request.get(
    `${baseURL}/shoppers/${shopperId}/wishlist`,
    {
      headers: authHeaders(token),
      ignoreHTTPSErrors: true,
    }
  );
  expect(listResponse.status()).toBe(200);
  const listBody = await listResponse.json();
  const items = getItemsList(listBody);

  const selectedItem =
    items.find(
      (item) => `${item?.wishlistId ?? item?.id}` === `${wishlistId}`
    ) || items.find((item) => `${item?.productId}` === "51");

  expect(selectedItem, "Wishlist item not found after add").toBeTruthy();

  const itemId =
    wishlistId || selectedItem?.wishlistId || selectedItem?.id || "";
  expect(itemId, "Missing wishlist item id for delete").toBeTruthy();

  const deleteResponse = await request.delete(
    `${baseURL}/shoppers/${shopperId}/wishlist/${itemId}`,
    {
      headers: authHeaders(token),
      ignoreHTTPSErrors: true,
    }
  );

  expect([200, 204]).toContain(deleteResponse.status());
});