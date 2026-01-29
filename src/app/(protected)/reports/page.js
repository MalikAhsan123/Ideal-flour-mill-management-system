// Reports page (server). Auth handled by client ProtectedPageWrapper.
import ProtectedPageWrapper from "@/components/providers/ProtectedPageWrapper";
import Reports from "@/components/features/reports/Reports";

export default function ReportsPage() {
  return (
    <main>
      <ProtectedPageWrapper>
        <Reports />
      </ProtectedPageWrapper>
    </main>
  );
}
