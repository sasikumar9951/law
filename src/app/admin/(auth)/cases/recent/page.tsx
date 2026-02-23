
import CasesManager from "@/components/admin/cases-manager";

export default function RecentCasesPage() {
  // Set default date range to last 7 days
  const today = new Date();
  const lastWeek = new Date();
  lastWeek.setDate(today.getDate() - 7);

  return (
    <CasesManager
      title="Recent Cases"
      subtitle="Manage and track all customer cases"
      defaultDateRange={{ from: lastWeek, to: today }}
      statusColorMap={{
        PENDING: "bg-yellow-100 text-yellow-800",
        IN_PROGRESS: "bg-blue-100 text-blue-800",
        COMPLETED: "bg-green-100 text-green-800",
        CANCELLED: "bg-red-100 text-red-800",
      }}
    />
  );
}
