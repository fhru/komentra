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
  id: "UC_rakapratama_id",
  name: "Raka Pratama",
  handle: "@rakapratama",
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80",
  subscribers: "84,2 rb subscriber",
  totalVideos: 64,
};

export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: "v1_review_hp_3jutaan",
    title: "Review Jujur HP 3 Jutaan Setelah Dipakai 30 Hari, Worth It Gak?",
    thumbnailUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=640&auto=format&fit=crop&q=80",
    publishedAt: "2 hari lalu",
    totalComments: 318,
    flaggedSpamCount: 27,
    status: "needs_review",
    viewCount: "42,8 rb ditonton",
    duration: "18:24",
  },
  {
    id: "v2_podcast_finansial",
    title: "Ngobrol Santai: Kenapa Banyak Anak Muda Susah Nabung Sekarang?",
    thumbnailUrl: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=640&auto=format&fit=crop&q=80",
    publishedAt: "5 hari lalu",
    totalComments: 645,
    flaggedSpamCount: 54,
    status: "needs_review",
    viewCount: "112 rb ditonton",
    duration: "46:12",
  },
  {
    id: "v3_setup_meja_kos",
    title: "Bongkar Setup Meja Kerja Minimalis Budget Anak Kos",
    thumbnailUrl: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=640&auto=format&fit=crop&q=80",
    publishedAt: "1 minggu lalu",
    totalComments: 184,
    flaggedSpamCount: 0,
    status: "clean",
    viewCount: "29,4 rb ditonton",
    duration: "14:05",
  },
  {
    id: "v4_tes_kamera_malam",
    title: "Ngetes Kamera Malam di Kota Tua Jakarta, Hasilnya Bikin Kaget",
    thumbnailUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=640&auto=format&fit=crop&q=80",
    publishedAt: "2 minggu lalu",
    totalComments: 276,
    flaggedSpamCount: 12,
    status: "needs_review",
    viewCount: "61,3 rb ditonton",
    duration: "16:40",
  },
  {
    id: "v5_kerja_remote_qa",
    title: "Tanya Jawab Kerja Remote dan Cara Atur Waktu Biar Gak Burnout",
    thumbnailUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=640&auto=format&fit=crop&q=80",
    publishedAt: "3 minggu lalu",
    totalComments: 142,
    flaggedSpamCount: 0,
    status: "clean",
    viewCount: "19,7 rb ditonton",
    duration: "22:15",
  },
  {
    id: "v6_banding_tws",
    title: "Bandingin TWS 200 Ribuan vs 1 Jutaan, Bedanya Jauh Banget?",
    thumbnailUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=640&auto=format&fit=crop&q=80",
    publishedAt: "1 bulan lalu",
    totalComments: 410,
    flaggedSpamCount: 31,
    status: "needs_review",
    viewCount: "88,5 rb ditonton",
    duration: "19:50",
  },
];

const totalCommentsScanned = MOCK_VIDEOS.reduce((sum, v) => sum + v.totalComments, 0);
const totalSpamDetected = MOCK_VIDEOS.reduce((sum, v) => sum + v.flaggedSpamCount, 0);

export const MOCK_STATS: ChannelStats = {
  totalScannedVideos: MOCK_VIDEOS.length,
  totalCommentsScanned,
  totalSpamDetected,
  cleanRatePct: Number((((totalCommentsScanned - totalSpamDetected) / totalCommentsScanned) * 100).toFixed(1)),
  lastScanAt: "8 menit lalu",
};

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
