import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://evergreen-hope-ngo.vercel.app";
const title = "Evergreen Hope — Together, We Can Change Lives";
const description =
  "Evergreen Hope Foundation brings clean water, food security and quality education to communities. Donate, volunteer or join a campaign today.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Evergreen Hope" },
  description,
  applicationName: "Evergreen Hope",
  keywords: ["NGO", "charity", "donate", "volunteer", "clean water", "food security", "education", "nonprofit", "Nigeria"],
  authors: [{ name: "Imegu Favour — Dev Boyz", url: "https://imegu.world" }],
  creator: "Imegu Favour — Dev Boyz",
  category: "nonprofit",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Evergreen Hope",
    title,
    description,
    locale: "en_NG",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Evergreen Hope — Together, We Can Change Lives" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#064C39" },
    { media: "(prefers-color-scheme: dark)", color: "#04271E" },
  ],
};

/** Structured data so search engines understand the organisation. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Evergreen Hope Foundation",
  url: siteUrl,
  logo: `${siteUrl}/icon-512.png`,
  description,
  sameAs: ["https://facebook.com", "https://instagram.com", "https://x.com", "https://linkedin.com"],
};

/** Runs before paint: applies the saved theme (or the OS preference) so there's no flash. */
const themeScript = `(function(){try{var t=localStorage.getItem('eh-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Manrope:wght@400..800&family=Playfair+Display:ital,wght@0,400..600;1,400..600&display=swap"
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sun focus:px-5 focus:py-3 focus:font-bold focus:text-onsun">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
