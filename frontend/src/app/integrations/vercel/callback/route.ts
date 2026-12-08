import { type NextRequest, NextResponse } from "next/server";
import { api } from "@/lib/api";
import { getSessionToken } from "@/lib/session";

type CallbackResponse = { data?: { connected?: boolean } };

function redirectWithNoCache(location: string) {
  return new NextResponse(null, {
    status: 303,
    headers: {
      Location: location,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}

export async function GET(request: NextRequest) {
  const token = await getSessionToken();
  if (!token) return redirectWithNoCache("/sign-in");

  const params = request.nextUrl.searchParams;
  const [code, ...extraCodes] = params.getAll("code");
  const [state, ...extraStates] = params.getAll("state");
  const failed = "/connect/vercel?result=failed";

  if (
    params.has("error") ||
    !code?.trim() ||
    code.length > 1024 ||
    !state ||
    !/^[a-f0-9]{64}$/.test(state) ||
    extraCodes.length ||
    extraStates.length
  ) {
    return redirectWithNoCache(failed);
  }

  try {
    const response = await api.post<CallbackResponse>(
      "/integrations/vercel/callback",
      { code, state },
      { headers: { Authorization: token } },
    );

    if (response.status === 401 || response.status === 403) {
      return redirectWithNoCache("/sign-in");
    }

    const connected = response.status >= 200 &&
      response.status < 300 &&
      response.data?.data?.connected === true;

    return redirectWithNoCache(connected ? "/connect/vercel?result=connected" : failed);
  } catch {
    return redirectWithNoCache(failed);
  }
}
