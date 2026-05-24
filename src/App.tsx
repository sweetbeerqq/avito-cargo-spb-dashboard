import { AdvantageInfographics } from "@/components/AdvantageInfographics";
import { DashboardHeader } from "@/components/DashboardHeader";
import { IdealListingCard } from "@/components/IdealListingCard";
import { KpiCards } from "@/components/KpiCards";
import { MarketMap } from "@/components/MarketMap";
import { PerformerCards } from "@/components/PerformerCards";
import { PricingCharts } from "@/components/PricingCharts";
import { RecommendationsPanel } from "@/components/RecommendationsPanel";
import { TopListingsTable } from "@/components/TopListingsTable";

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <DashboardHeader />
      <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <KpiCards />
        <TopListingsTable />
        <PerformerCards />
        <PricingCharts />
        <MarketMap />
        <AdvantageInfographics />
        <RecommendationsPanel />
        <IdealListingCard />
      </div>
    </main>
  );
}
