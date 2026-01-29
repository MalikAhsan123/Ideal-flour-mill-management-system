// Expenses page (server). Auth handled by client ProtectedPageWrapper.
import ProtectedPageWrapper from "@/components/providers/ProtectedPageWrapper";
import Expenses from "@/components/features/expenses/Expenses";

export default function ExpensesPage() {
  return (
    <main>
      <ProtectedPageWrapper>
        <Expenses />
      </ProtectedPageWrapper>
    </main>
  );
}
