import type { Metadata, Viewport } from "next";
import "./globals.css";
import { geistSans, geistMono, instrumentSerif } from "./fonts";
import { Nav } from "./_components/nav/nav";
import { Footer } from "./_components/footer/footer";
import { OrganizationLD } from "./_components/seo/json-ld";
import { ThemeScript } from "./_components/theme/theme-script";

const SITE_URL = "https://hydrogen.technology";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hydrogen Technologies — Engineering Intelligent Systems",
    template: "%s",
  },
  description:
    "An engineering practice for organisations operating at the edges of complexity. Software, AI, infrastructure, and the architecture of intelligent operations.",
  applicationName: "Hydrogen Technologies",
  authors: [{ name: "Hydrogen Technologies", url: SITE_URL }],
  creator: "Hydrogen Technologies",
  publisher: "Hydrogen Technologies",
  keywords: [
    "engineering studio",
    "software architecture",
    "applied AI",
    "enterprise platforms",
    "data systems",
    "intelligent systems",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "Hydrogen Technologies",
    title: "Hydrogen Technologies — Engineering Intelligent Systems",
    description:
      "An engineering practice for organisations operating at the edges of complexity.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hydrogen Technologies",
    description:
      "An engineering practice for organisations operating at the edges of complexity.",
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="system"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a href="#main" className="skip-link">Skip to content</a>
        <OrganizationLD />
        <Nav />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
