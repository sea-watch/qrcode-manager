import { createHmac, randomBytes } from "crypto";

export function generateCode(length = 10) {
  const bytes = randomBytes(Math.ceil(length / 2));
  return bytes.toString("hex").slice(0, length);
}

// A plain SHA-256 of an IP address can be reversed by hashing the whole IPv4
// space, so it is still personal data. Key the hash with a server-side secret.
export function hashIp(ip?: string | null) {
  if (!ip) return null;

  const secret = process.env.IP_HASH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) return null;

  return createHmac("sha256", secret).update(ip).digest("hex");
}
