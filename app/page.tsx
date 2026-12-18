
import Header from "@/components/portfolio/Header";
import Beranda from "@/components/portfolio/Beranda";
import Teknologi from "@/components/portfolio/Teknologi";
import Tentang from "@/components/portfolio/Tentang";
import Proyek from "@/components/portfolio/Proyek";
import Latihan from "@/components/portfolio/Latihan";
import Kontak from "@/components/portfolio/Kontak";
import Footer from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08090D] text-white selection:bg-sky-400 selection:text-black">
      <Header />
      <Beranda />
      <Tentang />
      <Teknologi />
      <Proyek />
      <Latihan />
      <Kontak />
      <Footer />
    </main>
  );
}
