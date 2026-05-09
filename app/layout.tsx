import type { Metadata } from "next";
import "./globals.css";
import { geistSans, geistMono, instrumentSerif } from "./fonts";
import { Nav } from "./_components/nav/nav";
import { Footer } from "./_components/footer/footer";

export const metadata: Metadata = {
  title: "Hydrogen Technologies — Engineering Intelligent Systems",
  description:
    "An engineering practice for organisations operating at the edges of complexity. Software, AI, infrastructure, and the architecture of intelligent operations.",
  metadataBase: new URL("https://hydrogen.technology"),
  openGraph: {
    title: "Hydrogen Technologies",
    description:
      "An engineering practice for organisations operating at the edges of complexity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
