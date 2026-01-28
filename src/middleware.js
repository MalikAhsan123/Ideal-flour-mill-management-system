// Application middleware shell.
// Implement cross-cutting concerns such as authentication and logging here.

import { NextResponse } from "next/server";

export function middleware(request) {
  // No-op middleware; add auth/redirect logic later.
  return NextResponse.next();
}

