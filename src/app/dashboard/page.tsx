import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { MetricCards } from "@/components/dashboard/metric-cards";
import { VideoList } from "@/components/dashboard/video-list";

export const metadata = {
  title: "Creator Dashboard - Komentra",
  description: "Pusat kendali moderasi komentar channel YouTube.",
};

export default function DashboardPage() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-sans selection:bg-ember/30 selection:text-ink">
      <Navbar />
      <main className="flex-1 max-w-[1300px] w-full mx-auto px-6 py-8 flex flex-col gap-8">
        <DashboardHeader />
        <MetricCards />
        <VideoList />
      </main>
      <Footer />
    </div>
  );
}
