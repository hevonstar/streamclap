import { NextResponse, NextRequest } from "next/server";

export default async function middleware(request: NextRequest) {
  const requestId = crypto.randomUUID();

  const response = NextResponse.next();
  response.headers.set("x-request-id", requestId);

  return response;
}

export const config = {
  matcher: ["/((?!_next/image|_next/static|favicon.ico).*)"],
};
