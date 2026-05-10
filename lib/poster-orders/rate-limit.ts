interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateLimitBucket>();

export interface PosterOrderRateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export function checkPosterOrderRateLimit(
  request: Request,
): PosterOrderRateLimitResult {
  const max = readIntegerEnv(process.env.POSTER_ORDER_RATE_LIMIT_MAX, 5);
  const windowMs = readPositiveIntegerEnv(
    process.env.POSTER_ORDER_RATE_LIMIT_WINDOW_MS,
    10 * 60 * 1000,
  );

  if (max <= 0) return { allowed: true, retryAfterSeconds: 0 };

  const now = Date.now();
  const key = getRateLimitKey(request);
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    cleanupExpiredBuckets(now);
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (bucket.count >= max) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

function getRateLimitKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();

  return forwardedFor || realIp || "unknown";
}

function cleanupExpiredBuckets(now: number) {
  if (buckets.size < 500) return;

  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

function readPositiveIntegerEnv(value: string | undefined, fallback: number) {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function readIntegerEnv(value: string | undefined, fallback: number) {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}
