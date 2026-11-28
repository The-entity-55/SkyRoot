import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./hero-motion.css";

const sans = localFont({ src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2", variable: "--face-sans", weight: "300 700", display: "swap" });
const display = localFont({ src: "../node_modules/@fontsource/michroma/files/michroma-latin-400-normal.woff2", variable: "--face-display", weight: "400", display: "swap" });

export const metadata: Metadata = {
  title: "Skyroot — the story, rocket by rocket",
  description: "A scroll-through story of Skyroot Aerospace, from Vikram-2 and India’s first private orbital flight back to two engineers in Hyderabad.",
  openGraph: { title: "Skyroot — the story, rocket by rocket", description: "Explore the Vikram family and its missions in an illustrated, scroll-driven story.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#edf3fa" };

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={`${sans.variable} ${display.variable}`}><body>
    {children}
    {process.env.VERCEL === "1" && <Analytics/>}
  </body></html>;
}
