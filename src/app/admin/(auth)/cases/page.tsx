
import CasesManager from "@/components/admin/cases-manager";

export default function AdminCasesPage() {
  return (
    <CasesManager
      title="Cases Management"
      subtitle="Manage and track all customer cases"
      statusColorMap={{
        PENDING: "bg-red-100 text-red-800",
        IN_PROGRESS: "bg-yellow-100 text-yellow-800",
        COMPLETED: "bg-green-100 text-green-800",
        CANCELLED: "bg-gray-100 text-gray-800",
      }}
    />
  );
}
