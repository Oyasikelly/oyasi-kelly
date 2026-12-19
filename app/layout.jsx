import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

// components
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";
import ScrollProgress from "@/components/motion/ScrollProgress";
import CursorGlow from "@/components/motion/CursorGlow";
import { themeInitScript } from "@/lib/theme";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

export const metadata = {
  metadataBase: new URL("https://oyasi-kelly.vercel.app"),
  title: {
    default: "Oyasi Kelly | Full-Stack Developer",
    template: "%s | Oyasi Kelly",
  },
  description:
    "Oyasi Kelly is a full-stack developer building fast, modern web apps with Next.js, TypeScript, Supabase and PostgreSQL.",
  openGraph: {
    title: "Oyasi Kelly | Full-Stack Developer",
    description:
      "Full-stack developer building fast, modern web apps with Next.js, TypeScript, Supabase and PostgreSQL.",
    url: "/",
    siteName: "Oyasi Kelly",
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@kelscode101" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved colour theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={jetbrainsMono.variable} style={{ position: "relative" }}>
        <ScrollProgress />
        <CursorGlow />
        <Header />
        <StairTransition />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
