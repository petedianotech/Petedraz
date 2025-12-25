import { FileText, Users, Activity, CheckCircle } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold md:text-3xl">Dashboard</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatsCard
          title="Total Documents"
          value="1,254"
          description="+20.1% from last month"
          Icon={FileText}
        />
        <StatsCard
          title="Collaborators"
          value="23"
          description="+180.1% from last month"
          Icon={Users}
        />
        <StatsCard
          title="Documents in Review"
          value="12"
          description="+19% from last month"
          Icon={Activity}
        />
        <StatsCard
          title="Compliance Rate"
          value="98.2%"
          description="+2.5% from last month"
          Icon={CheckCircle}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
        <OverviewChart />
        <RecentActivity />
      </div>
    </div>
  );
}
