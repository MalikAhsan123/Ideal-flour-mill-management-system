// Sales page (server). Auth handled by client ProtectedPageWrapper.
import ProtectedPageWrapper from "@/components/providers/ProtectedPageWrapper";
import Sales from "@/components/features/sales/Sales";

export default function SalesPage() {
  return (
    <main>
      <ProtectedPageWrapper>
        <Sales />
      </ProtectedPageWrapper>
    </main>
  );
}
