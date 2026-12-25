import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "لقطة AI | عروض واشتراكات الذكاء الاصطناعي والبرامج الرسمية للعراق",
  description: "محرك بحث ومقارنة للعروض الرسمية الموثقة في العراق مع تحويل فوري للدينار العراقي.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body
        className={`${ibmArabic.className} min-h-screen bg-[#090D16] text-slate-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}