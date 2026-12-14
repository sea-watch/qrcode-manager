import AuthClient from "./AuthClient";

export const dynamic = "force-dynamic";

export default async function AuthRedirectPage({
  searchParams
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
  const { callbackUrl } = await searchParams;
  // Only allow same-origin relative paths; next-auth also checks this, but don't rely on it alone.
  const target =
    typeof callbackUrl === "string" && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/admin";
  return <AuthClient callbackUrl={target} />;
}
