import type { RouterStep } from "./providers.ts";

type KeyMaterial = { encrypted_key: string; iv: string; salt: string };
type Result<T> = { data: T | null; error: unknown };
interface OwnerQuery<T> {
  select(columns: string): OwnerQuery<T>;
  eq(column: string, value: string): OwnerQuery<T>;
  order(column: string): PromiseLike<Result<T[]>>;
  maybeSingle(): PromiseLike<Result<T>>;
}
interface OwnershipClient {
  from(table: "redactor_router_steps"): OwnerQuery<RouterStep>;
  from(table: "redactor_provider_keys"): OwnerQuery<KeyMaterial>;
}

// Privileged queries must scope every referenced record to the authenticated owner.
export async function loadOwnedRouterSteps(client: OwnershipClient, userId: string, routerId: string): Promise<RouterStep[]> {
  const { data, error } = await client.from("redactor_router_steps")
    .select("id, provider_key_id, base_url, encrypted_key, iv, salt, model, api_shape, enabled")
    .eq("user_id", userId).eq("router_id", routerId).order("step_order");
  if (error) throw new Error("Unable to load router steps");
  return (data ?? []).filter((step) => step.enabled);
}

export async function loadOwnedProviderKey(client: OwnershipClient, userId: string, keyId: string) {
  const { data, error } = await client.from("redactor_provider_keys")
    .select("encrypted_key, iv, salt")
    .eq("user_id", userId).eq("id", keyId).maybeSingle();
  // Never decrypt or dispatch a request if ownership cannot be established.
  if (error || !data) return null;
  return data;
}