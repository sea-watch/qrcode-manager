const ALLOWED_SCHEMES = ["http:", "https:", "tel:", "mailto:", "sms:"] as const;

export const MAX_NAME_LENGTH = 200;
export const MAX_URL_LENGTH = 2048;

// Slugs and codes end up in public URLs and in Netlify Blobs keys, so restrict
// them to a URL-safe charset without path separators.
const IDENTIFIER_PATTERN = /^[A-Za-z0-9_-]+$/;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type ValidationResult = { ok: true } | { ok: false; error: string };

export function validateTargetUrl(value: string): ValidationResult {
  if (!value) {
    return { ok: false, error: "Target URL is required" };
  }

  if (value.length > MAX_URL_LENGTH) {
    return { ok: false, error: `Target URL must be at most ${MAX_URL_LENGTH} characters` };
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { ok: false, error: "Invalid URL" };
  }

  if (!ALLOWED_SCHEMES.includes(url.protocol as (typeof ALLOWED_SCHEMES)[number])) {
    return { ok: false, error: "Unsupported URL scheme" };
  }

  return { ok: true };
}

export function validateName(value: string): ValidationResult {
  if (!value) {
    return { ok: false, error: "Name is required" };
  }

  if (value.length > MAX_NAME_LENGTH) {
    return { ok: false, error: `Name must be at most ${MAX_NAME_LENGTH} characters` };
  }

  return { ok: true };
}

function validateIdentifier(label: string, value: string, min: number, max: number): ValidationResult {
  if (value.length < min || value.length > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max} characters` };
  }

  if (!IDENTIFIER_PATTERN.test(value)) {
    return { ok: false, error: `${label} may only contain letters, numbers, "-" and "_"` };
  }

  return { ok: true };
}

export function validateSlug(value: string) {
  return validateIdentifier("Slug", value, 1, 64);
}

export function validateCode(value: string) {
  return validateIdentifier("Code", value, 4, 64);
}

export function isUuid(value: string) {
  return UUID_PATTERN.test(value);
}
