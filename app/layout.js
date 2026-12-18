import "./globals.css";
import { Bricolage_Grotesque, Inter, Reenie_Beanie, JetBrains_Mono } from "next/font/google";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"]
});
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const hand = Reenie_Beanie({ subsets: ["latin"], variable: "--font-hand", weight: ["400"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "700"] });

export const metadata = {
  metadataBase: new URL("https://harishpalanisamy.netlify.app"),
  title: "Harish P · AI Engineer, ML Engineer & Forward Deployed Engineer",
  description:
    "Harish P builds production LLM, RAG and multi-agent systems, and ships the full-stack product around them. Based in Tiruppur, open to relocate, targeting Dubai.",
  openGraph: {
    title: "Harish P · Build AI. Ship product. Fix production.",
    description: "Production GenAI, RAG, multi-agent systems, Flutter and .NET — end to end.",
    images: ["/harish.jpg"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${inter.variable} ${hand.variable} ${mono.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
