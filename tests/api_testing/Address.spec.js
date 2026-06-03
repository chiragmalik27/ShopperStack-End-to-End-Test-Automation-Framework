import { test, expect } from "@playwright/test";
import {
    authHeaders,
    baseURL,
    buildAddressPayload,
    extractAddressId,
    getItemsList,
    loginAndGetAuth,
} from "./apiClient";

test("Address CRUD", async ({ request }) => {
    const { token, shopperId } = await loginAndGetAuth(request);

    const addPayload = buildAddressPayload();
    const addResponse = await request.post(
        `${baseURL}/shoppers/${shopperId}/address`,
        {
            data: addPayload,
            headers: authHeaders(token),
            ignoreHTTPSErrors: true,
        }
    );

    expect([200, 201]).toContain(addResponse.status());
    const addBody = await addResponse.json();
    const addressId = extractAddressId(addBody);
    expect(addressId, "Missing addressId after create").toBeTruthy();

    const listResponse = await request.get(
        `${baseURL}/shoppers/${shopperId}/address`,
        {
            headers: authHeaders(token),
            ignoreHTTPSErrors: true,
        }
    );

    expect(listResponse.status()).toBe(200);
    const listBody = await listResponse.json();
    const addresses = getItemsList(listBody);
    const createdAddress = addresses.find(
        (item) => `${item?.addressId ?? item?.id}` === `${addressId}`
    );
    expect(createdAddress, "Created address not found in list").toBeTruthy();

    const updatePayload = buildAddressPayload({
        city: "Hyderabad",
        name: "Api Updated",
    });
    const updateResponse = await request.put(
        `${baseURL}/shoppers/${shopperId}/address/${addressId}`,
        {
            data: updatePayload,
            headers: authHeaders(token),
            ignoreHTTPSErrors: true,
        }
    );

    expect([200, 204]).toContain(updateResponse.status());

    const updatedListResponse = await request.get(
        `${baseURL}/shoppers/${shopperId}/address`,
        {
            headers: authHeaders(token),
            ignoreHTTPSErrors: true,
        }
    );
    expect(updatedListResponse.status()).toBe(200);
    const updatedListBody = await updatedListResponse.json();
    const updatedAddresses = getItemsList(updatedListBody);
    const updatedAddress = updatedAddresses.find(
        (item) => `${item?.addressId ?? item?.id}` === `${addressId}`
    );
    expect(updatedAddress?.city).toBe("Hyderabad");

    const deleteResponse = await request.delete(
        `${baseURL}/shoppers/${shopperId}/address/${addressId}`,
        {
            headers: authHeaders(token),
            ignoreHTTPSErrors: true,
        }
    );

    expect([200, 204]).toContain(deleteResponse.status());
});