import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Hanv Apparel",
  description: "Hanv Apparel adalah platform e-commerce yang menyediakan berbagai produk fashion berkualitas tinggi, termasuk pakaian, aksesoris, dan perlengkapan gaya hidup. Temukan koleksi terbaru kami dan nikmati pengalaman berbelanja yang mudah dan menyenangkan.",
  icons: {
    icon: '/logo/logo.png', // Mengarah ke folder public/favicon.png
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
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}