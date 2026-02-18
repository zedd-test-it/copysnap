import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CopySnap — 스냅 한 번에, 팔리는 카피",
    template: "%s | CopySnap",
  },
  description:
    "AI가 만드는 플랫폼별 최적화 마케팅 카피. 블로그, 인스타그램, 유튜브, 이메일 뉴스레터까지 한 번에.",
  keywords: ["마케팅", "카피라이팅", "AI", "CopySnap", "SNS", "블로그", "GPT", "마케팅 자동화", "콘텐츠 생성"],
  authors: [{ name: "CopySnap" }],
  creator: "CopySnap",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "https://copysnap.vercel.app"),
  openGraph: {
    title: "CopySnap — 스냅 한 번에, 팔리는 카피",
    description: "AI가 만드는 플랫폼별 최적화 마케팅 카피. 블로그, 인스타그램, 유튜브, 이메일까지 한 번에.",
    type: "website",
    locale: "ko_KR",
    siteName: "CopySnap",
  },
  twitter: {
    card: "summary_large_image",
    title: "CopySnap — 스냅 한 번에, 팔리는 카피",
    description: "AI가 만드는 플랫폼별 최적화 마케팅 카피",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="fixed left-2 top-2 z-[100] -translate-y-16 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform focus:translate-y-0"
        >
          본문으로 건너뛰기
        </a>
        <TooltipProvider delayDuration={300}>
          {children}
        </TooltipProvider>
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
