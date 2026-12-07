import { describe, expect, it } from "vitest";
import { loadOwnedProviderKey, loadOwnedRouterSteps } from "../../supabase/functions/redactor-proxy/ownership";

type Row = Record<string, unknown>;
function clientFor(rows: Row[], error: object | null = null) {
  const filters: Array<[string, string]> = [];
  const result = () => ({ data: rows.filter((row) => filters.every(([key, value]) => row[key] === value)), error });
  const query = {
    select() { return query; },
    eq(key: string, value: string) { filters.push([key, value]); return query; },
    order() { return Promise.resolve(result()); },
    maybeSingle() { const response = result(); return Promise.resolve({ ...response, data: response.data[0] ?? null }); },
  };
  return { from: () => query } as unknown as Parameters<typeof loadOwnedProviderKey>[0];
}

describe("Redactor privileged ownership checks", () => {
  const key = { id: "victim-key", user_id: "victim", encrypted_key: "ciphertext", iv: "iv", salt: "salt" };

  it("refuses another user's provider key even when its identifier is known", async () => {
    expect(await loadOwnedProviderKey(clientFor([key]), "attacker", "victim-key")).toBeNull();
  });

  it("continues to allow the owner's provider key", async () => {
    expect(await loadOwnedProviderKey(clientFor([key]), "victim", "victim-key")).toEqual(key);
  });

  it("fails closed when the credential query fails", async () => {
    expect(await loadOwnedProviderKey(clientFor([key], { message: "database unavailable" }), "victim", "victim-key")).toBeNull();
  });

  it("excludes foreign-user steps inserted into an owned router", async () => {
    const own = { id: "own-step", user_id: "victim", router_id: "victim-router", enabled: true };
    const foreign = { ...own, id: "foreign-step", user_id: "attacker" };
    const otherRouter = { ...own, id: "other-router-step", router_id: "other-router" };
    expect(await loadOwnedRouterSteps(clientFor([own, foreign, otherRouter]), "victim", "victim-router")).toEqual([own]);
  });

  it("fails closed when loading router steps fails", async () => {
    await expect(loadOwnedRouterSteps(clientFor([], { message: "database unavailable" }), "victim", "victim-router")).rejects.toThrow("Unable to load router steps");
  });
});