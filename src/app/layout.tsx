import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer/Footer";
import { PageShell } from "@/components/layout/PageShell/PageShell";
import { FOOTER } from "@/content/site";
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
          {/* Coming-soon mode: no header (the logo sits in the placeholder) and the footer shows only its statement. */}
          <main className="page-shell__main page-shell__main--no-header">{children}</main>
          <Footer statement={FOOTER.statement} />
        </PageShell>
      </body>
    </html>
  );
}
