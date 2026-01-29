// Atta production page (server). Auth handled by client ProtectedPageWrapper.
import ProtectedPageWrapper from "@/components/providers/ProtectedPageWrapper";
import AttaProduction from "@/components/features/production/AttaProduction";

export default function ProductionPage() {
  return (
    <main>
      <ProtectedPageWrapper>
        <AttaProduction />
      </ProtectedPageWrapper>
    </main>
  );
}
