import { describe, expect, it } from "vitest";
import { ApiError, apiClient } from "./client";

describe("apiClient", () => {
  it("fails loudly when no API is configured", async () => {
    await expect(apiClient("/jobs")).rejects.toThrow(ApiError);
  });
});
