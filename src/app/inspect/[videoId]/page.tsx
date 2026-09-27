import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getVideoComments, MOCK_VIDEOS } from "@/lib/mock-data";
import { InspectWorkspace } from "./inspect-workspace";

interface PageProps {
  params: Promise<{
    videoId: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { videoId } = await params;
  const video = MOCK_VIDEOS.find((v) => v.id === videoId) || MOCK_VIDEOS[0];
  return {
    title: `Moderasi Komentar: ${video.title} - Komentra`,
    description: `Antrean karantina dan pembersihan spam komentar video YouTube ${video.title}.`,
  };
}

export default async function InspectPage({ params }: PageProps) {
  const { videoId } = await params;
  const data = getVideoComments(videoId);

  if (!data.video) {
    notFound();
  }

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-sans selection:bg-ember/30 selection:text-ink">
      <Navbar />
      <main className="flex-1 max-w-[1300px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
        <InspectWorkspace initialVideo={data.video} initialComments={data.comments} />
      </main>
      <Footer />
    </div>
  );
}
