import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono, IM_Fell_English } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteUrl } from "@/lib/site";
import { jsonLd, organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-jetbrains" });
const fell = IM_Fell_English({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-fell" });

// Le footer liste les derniers articles parus : toutes les pages se régénèrent au plus toutes les heures.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    template: "%s · Synaptic",
    default: "Synaptic · le savoir de vos équipes, relié et sous contrôle",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${mono.variable} ${fell.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationLd()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteLd()) }} />
      </body>
    </html>
  );
}
