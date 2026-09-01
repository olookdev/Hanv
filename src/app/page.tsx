import { Metadata } from "next";
import { redirect } from "next/navigation";


export const metadata: Metadata = {
  title: "Hanv Apparel",
  description: "Hanv Apparel adalah platform e-commerce yang menyediakan berbagai produk fashion berkualitas tinggi, termasuk pakaian, aksesoris, dan perlengkapan gaya hidup. Temukan koleksi terbaru kami dan nikmati pengalaman berbelanja yang mudah dan menyenangkan.",
  icons: {
    icon: '/Logo/logo.png',
  },
};

export default function Page() {

  redirect("/Hanv-Konveksi/Beranda");

}