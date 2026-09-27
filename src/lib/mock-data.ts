export interface ChannelProfile {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  subscribers: string;
  totalVideos: number;
}

export interface ChannelStats {
  totalScannedVideos: number;
  totalCommentsScanned: number;
  totalSpamDetected: number;
  cleanRatePct: number;
  lastScanAt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  publishedAt: string;
  totalComments: number;
  flaggedSpamCount: number;
  status: "needs_review" | "clean";
  viewCount: string;
  duration: string;
}

export const MOCK_CHANNEL: ChannelProfile = {
  id: "UC_devstory_sample",
  name: "DevStory Indonesia",
  handle: "@devstory.id",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  subscribers: "142K subscribers",
  totalVideos: 38,
};

export const MOCK_STATS: ChannelStats = {
  totalScannedVideos: 18,
  totalCommentsScanned: 3416,
  totalSpamDetected: 642,
  cleanRatePct: 94.8,
  lastScanAt: "12 menit lalu",
};

export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: "v1_nextjs_tutorial",
    title: "Tutorial Lengkap Next.js 16 App Router untuk Pemula Sampai Mahir",
    thumbnailUrl: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=640&auto=format&fit=crop&q=80",
    publishedAt: "2 hari lalu",
    totalComments: 342,
    flaggedSpamCount: 48,
    status: "needs_review",
    viewCount: "14.2K views",
    duration: "24:18",
  },
  {
    id: "v2_fastapi_guide",
    title: "Membangun REST API Cepat dengan FastAPI dan PyTorch Inference",
    thumbnailUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=640&auto=format&fit=crop&q=80",
    publishedAt: "5 hari lalu",
    totalComments: 189,
    flaggedSpamCount: 19,
    status: "needs_review",
    viewCount: "8.9K views",
    duration: "18:45",
  },
  {
    id: "v3_cursor_workflow",
    title: "Setup Workflow Coding Cepat dengan Cursor IDE dan Terminal Modern",
    thumbnailUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=640&auto=format&fit=crop&q=80",
    publishedAt: "1 minggu lalu",
    totalComments: 412,
    flaggedSpamCount: 0,
    status: "clean",
    viewCount: "22.1K views",
    duration: "15:10",
  },
  {
    id: "v4_database_indexing",
    title: "Optimasi Query Database PostgreSQL dari Lambat Jadi Sub-Milidetik",
    thumbnailUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=640&auto=format&fit=crop&q=80",
    publishedAt: "2 minggu lalu",
    totalComments: 278,
    flaggedSpamCount: 14,
    status: "needs_review",
    viewCount: "11.4K views",
    duration: "21:30",
  },
  {
    id: "v5_docker_production",
    title: "Deploy Aplikasi Fullstack ke Server Linux Menggunakan Docker Compose",
    thumbnailUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=640&auto=format&fit=crop&q=80",
    publishedAt: "3 minggu lalu",
    totalComments: 165,
    flaggedSpamCount: 0,
    status: "clean",
    viewCount: "9.8K views",
    duration: "30:05",
  },
  {
    id: "v6_auth_security",
    title: "Implementasi OAuth 2.0 Google dan Session Token Tanpa Celah Keamanan",
    thumbnailUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=640&auto=format&fit=crop&q=80",
    publishedAt: "1 bulan lalu",
    totalComments: 512,
    flaggedSpamCount: 61,
    status: "needs_review",
    viewCount: "27.5K views",
    duration: "28:12",
  },
];

export interface CommentRecord {
  id: string;
  authorName: string;
  authorAvatar: string;
  publishedAt: string;
  rawText: string;
  normalizedText: string;
  isGambling: boolean;
  confidence: number;
}

export const BASE_COMMENTS: CommentRecord[] = [
  {
    id: "c_spam_1",
    authorName: "Ani Lovers",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80",
    publishedAt: "10 menit lalu",
    rawText: "Gue kira Ani bakal biasa aja, eh 𝐊𝐨𝐢𝐒𝐋𝐎𝐓🌈 kasih yang spesial!",
    normalizedText: "saya kira ani akan biasa aja, eh koislot kasih yang spesial!",
    isGambling: true,
    confidence: 0.999,
  },
  {
    id: "c_norm_1",
    authorName: "Rian Pratama",
    authorAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&auto=format&fit=crop&q=80",
    publishedAt: "25 menit lalu",
    rawText: "Woww, jadi tahu banyak hal setelah nonton ini. Bener2 seruu bangett",
    normalizedText: "wow, jadi tahu banyak hal setelah nonton ini. bener2 seru banget",
    isGambling: false,
    confidence: 0.998,
  },
  {
    id: "c_spam_2",
    authorName: "Arjuna Slotter",
    authorAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&auto=format&fit=crop&q=80",
    publishedAt: "45 menit lalu",
    rawText: "Penjelasannya sederhana tapi mudah dimengerti. Semoga channel ini terus berkembang pesat. 𝗛 0 𝗞 I 𝟳 𝟳 𝟳",
    normalizedText: "penjelasannya sederhana tapi mudah dimengerti. semoga channel ini terus berkembang pesat. h 0 k i 7 7 7",
    isGambling: true,
    confidence: 0.999,
  },
  {
    id: "c_norm_2",
    authorName: "Ahmad Fauzi",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80",
    publishedAt: "1 jam lalu",
    rawText: "bikin mikir ulang, makasih insightnya",
    normalizedText: "bikin mikir ulang, terima kasih insightnya",
    isGambling: false,
    confidence: 0.998,
  },
  {
    id: "c_spam_3",
    authorName: "Rezeki Berlimpah",
    authorAvatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=80&auto=format&fit=crop&q=80",
    publishedAt: "2 jam lalu",
    rawText: "Baru seminggu main ALEXIS⭐17⭐, gue udah bisa bayar SPP anak setahun!",
    normalizedText: "baru seminggu main alexis 17, saya sudah bisa bayar spp anak setahun!",
    isGambling: true,
    confidence: 0.998,
  },
  {
    id: "c_norm_3",
    authorName: "Siti Rahmawati",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80",
    publishedAt: "3 jam lalu",
    rawText: "Noted: setiap statement penting banget didukung data agar dapat dipertanggungjawabkan dan benar bisa dipercaya",
    normalizedText: "noted: setiap statement penting banget didukung data agar dapat dipertanggungjawabkan dan benar bisa dipercaya",
    isGambling: false,
    confidence: 0.996,
  },
  {
    id: "c_spam_4",
    authorName: "Sultan Cuan",
    authorAvatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=80&auto=format&fit=crop&q=80",
    publishedAt: "4 jam lalu",
    rawText: "🔥 Kesempatan besar menanti di 𝗠𝗔𝗡𝗝𝗨𝗥𝗕𝗘𝗧! 🤑",
    normalizedText: "kesempatan besar menanti di manjurbet!",
    isGambling: true,
    confidence: 0.999,
  },
  {
    id: "c_norm_4",
    authorName: "Budi Santoso",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80",
    publishedAt: "5 jam lalu",
    rawText: "Banyak Bangunan Kopdes tdk strategis alias jauh dr masyarakat.. coba lihat di daerah menuju Dieng.. Kopdesnya di lereng jauh dr penghuni..",
    normalizedText: "banyak bangunan kopdes tidak strategis alias jauh dari masyarakat.. coba lihat di daerah menuju dieng.. kopdesnya di lereng jauh dari penghuni..",
    isGambling: false,
    confidence: 0.995,
  },
];

export function getVideoComments(videoId: string): { video: VideoItem; comments: CommentRecord[] } {
  const video = MOCK_VIDEOS.find((v) => v.id === videoId) || MOCK_VIDEOS[0];
  // If video is marked clean, return clean comments only
  if (video.status === "clean") {
    return {
      video,
      comments: BASE_COMMENTS.filter((c) => !c.isGambling),
    };
  }
  return {
    video,
    comments: BASE_COMMENTS,
  };
}
