import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

function buildPostLogoutRedirectUri(request: Request) {
  const url = new URL(request.url);
  return `${url.origin}/`;
}

export async function GET(request: Request) {
  const token = await getToken({
    req: request as Parameters<typeof getToken>[0]["req"]
  });

  const issuer = process.env.KEYCLOAK_ISSUER;
  const clientId = process.env.KEYCLOAK_CLIENT_ID;

  if (!issuer) {
    return NextResponse.json({ url: buildPostLogoutRedirectUri(request) });
  }

  const logoutUrl = new URL(`${issuer}/protocol/openid-connect/logout`);
  const postLogoutRedirectUri = buildPostLogoutRedirectUri(request);

  if (typeof token?.idToken === "string" && token.idToken.length > 0) {
    logoutUrl.searchParams.set("id_token_hint", token.idToken);
  }

  if (clientId) {
    logoutUrl.searchParams.set("client_id", clientId);
  }

  logoutUrl.searchParams.set("post_logout_redirect_uri", postLogoutRedirectUri);

  return NextResponse.json({ url: logoutUrl.toString() });
}
