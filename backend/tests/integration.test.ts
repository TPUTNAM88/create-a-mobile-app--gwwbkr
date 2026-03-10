import { describe, test, expect } from "bun:test";
import { api, authenticatedApi, signUpTestUser, expectStatus, connectWebSocket, connectAuthenticatedWebSocket, waitForMessage } from "./helpers";

describe("API Integration Tests", () => {
  test("Generate icon with valid prompt and size", async () => {
    const res = await api("/api/generate-icon?test=true", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: "A blue owl icon",
        size: "1024x1024"
      }),
    });
    await expectStatus(res, 200);
    const data = await res.json();
    expect(data.url).toBeDefined();
    expect(data.filename).toBeDefined();
  });

  test("Generate icon missing prompt field", async () => {
    const res = await api("/api/generate-icon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        size: "1024x1024"
      }),
    });
    await expectStatus(res, 400);
  });

  test("Generate icon missing size field", async () => {
    const res = await api("/api/generate-icon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: "A blue owl icon"
      }),
    });
    await expectStatus(res, 400);
  });
});
