// Wheat management page (server). Auth handled by client ProtectedPageWrapper.
import ProtectedPageWrapper from "@/components/providers/ProtectedPageWrapper";
import Wheat from "@/components/features/wheat/Wheat";

export default function WheatPage() {
  return (
    <main>
      <ProtectedPageWrapper>
        <Wheat />
      </ProtectedPageWrapper>
    </main>
  );
}
