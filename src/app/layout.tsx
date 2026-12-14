import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Evergreen Hope — Together, We Can Change Lives";
const description =
  "Evergreen Hope Foundation brings clean water, food security and quality education to communities. Donate, volunteer or join a campaign.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Evergreen Hope",
  authors: [{ name: "Imegu Favour — Dev Boyz", url: "https://imegu.world" }],
  icons: { icon: "/favicon.svg" },
  openGraph: { title, description, type: "website", siteName: "Evergreen Hope" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#064E3B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sun focus:px-5 focus:py-3 focus:font-bold focus:text-ink">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
