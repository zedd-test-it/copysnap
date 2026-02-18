import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CopySnap — 스냅 한 번에, 팔리는 카피",
    short_name: "CopySnap",
    description: "AI가 만드는 플랫폼별 최적화 마케팅 카피",
    start_url: "/",
    display: "standalone",
    background_color: "#0f0f14",
    theme_color: "#7C3AED",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
