// Dashboard page (server). Auth handled by client ProtectedPageWrapper.
import ProtectedPageWrapper from "@/components/providers/ProtectedPageWrapper";

export default function DashboardPage() {
  return (
    <main>
      <ProtectedPageWrapper>
        <h1 className="text-3xl font-bold underline">Dashboard</h1>
      </ProtectedPageWrapper>
    </main>
  );
}
