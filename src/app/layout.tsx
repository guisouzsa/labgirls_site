import type { Metadata } from "next";
import { Bebas_Neue, Jost } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "LabGirls Tech",
    template: "%s · LabGirls Tech",
  },
  description:
    "LabGirls Tech é um projeto de iniciação científica associado à EEEP Jeová Costa Lima, promovendo a presença feminina na tecnologia e nas ciências.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${bebasNeue.variable} ${jost.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-offwhite font-body text-ink antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
