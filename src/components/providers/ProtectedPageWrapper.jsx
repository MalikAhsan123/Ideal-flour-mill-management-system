"use client";

// Client-only wrapper: enforces auth via useProtectedRoute and renders children.
// Use inside server-rendered pages so only this boundary is client-side.
import { useProtectedRoute } from "@/hooks/useProtectedRoute";

export default function ProtectedPageWrapper({ children }) {
  const { isAuthenticated } = useProtectedRoute();

  // Avoid rendering protected content before redirect when unauthenticated.
  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
