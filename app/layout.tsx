import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Scene3D } from "../components/scene-3d";
import { PROFILE, SITE_URL } from "../data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} | Computer Science, AI & Data Science Portfolio`,
  description:
    "Portfolio of Gurram Ramakrishna — Computer Science student building full-stack AI applications, machine learning pipelines, data analytics dashboards, and computer vision tools.",
  keywords: [
    "Gurram Ramakrishna",
    "Ramakrishna",
    "Computer Science Student",
    "Data Science",
    "Full-Stack Developer",
    "Next.js",
    "FastAPI",
    "Python",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: `${PROFILE.name} | Portfolio`,
    description:
      "Full-stack AI, machine learning, data analytics, and computer vision projects by Gurram Ramakrishna.",
    url: SITE_URL,
    type: "website",
    locale: "en_IN",
    siteName: `${PROFILE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | Portfolio`,
    description:
      "Computer Science student building full-stack AI tools, data workflows, and computer vision applications.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Scene3D />
        {children}
      </body>
    </html>
  );
}
