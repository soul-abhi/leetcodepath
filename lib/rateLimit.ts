/**
 * Minimal in-memory sliding-window rate limiter (per key, e.g. per IP).
 * Sufficient for a single-instance deployment. For multi-instance / serverless
 * scale-out, back this with Redis or Neon-backed counters.
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit = 10, windowMs = 60_000): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  bucket.count += 1;
  return bucket.count <= limit;
}
