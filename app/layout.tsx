import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import ScrollToTop from "./components/ScrollToTop";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: '--font-inter' });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1C1C1C",
};

export const metadata: Metadata = {
  title: "ECONEVA | Construimos Progreso",
  description: "Econeva transforma decisiones complejas en experiencias claras, precisas y bien ejecutadas. Construcción, arquitectura y desarrollo con propósito.",
  keywords: ["construcción", "arquitectura", "remodelaciones", "domótica", "urbanismo", "colombia", "econeva"],
  authors: [{ name: "Econeva" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} antialiased scroll-smooth`}>
      <body className="bg-primary-dark text-white font-sans selection:bg-accent selection:text-white overflow-x-hidden">
        <SmoothScroll>
          <CustomCursor />
          {children}
          <ScrollToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
