import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { PageShell } from "@/components/layout/PageShell/PageShell";
import { FOOTER, LANGUAGES, LINKS, NAV_ITEMS } from "@/content/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Solidarity Café",
    template: "%s · Solidarity Café",
  },
  description:
    "Ukrainian Solidarity Café ASBL, Brussels. Every Saturday at Place du Jeu de Balle: Ukrainian home cooking, cultural events and catering with the surplus going to Ukraine.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <PageShell>
          <Header navItems={NAV_ITEMS} languages={LANGUAGES} cta={{ label: "Book catering", href: LINKS.catering }} />
          <main className="page-shell__main">{children}</main>
          <Footer {...FOOTER} />
        </PageShell>
      </body>
    </html>
  );
}
