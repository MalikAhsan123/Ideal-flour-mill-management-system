// Grinding page (server). Auth handled by client ProtectedPageWrapper.
import ProtectedPageWrapper from "@/components/providers/ProtectedPageWrapper";
import Grinding from "@/components/features/grinding/Grinding";

export default function GrindingPage() {
  return (
    <main>
      <ProtectedPageWrapper>
        <Grinding />
      </ProtectedPageWrapper>
    </main>
  );
}
