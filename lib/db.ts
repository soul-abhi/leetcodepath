import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let _sql: NeonQueryFunction<any, any> | null = null;

/**
 * Lazily create the Neon serverless client. Laziness keeps module import safe
 * during `next build` even when DATABASE_URL is absent; the env is read on first
 * use at request time.
 */
export function getSql(): NeonQueryFunction<any, any> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  if (!_sql) {
    _sql = neon(url);
  }
  return _sql;
}

/**
 * Typed wrapper around the Neon tagged template. All call sites use this so rows
 * come back as `T[]` and queries stay parameterized (no string interpolation).
 */
export async function query<T = Record<string, unknown>>(
  strings: TemplateStringsArray,
  ...values: unknown[]
): Promise<T[]> {
  const sql = getSql();
  const call = sql as unknown as (
    s: TemplateStringsArray,
    ...v: unknown[]
  ) => Promise<unknown>;
  const result = await call(strings, ...values);
  return result as T[];
}
