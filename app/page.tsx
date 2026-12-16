
import Header from "@/components/portfolio/Header";
import BagianBeranda from "@/components/portfolio/Beranda";
import BagianTeknologi from "@/components/portfolio/Teknologi";
import BagianTentang from "@/components/portfolio/Tentang";
import BagianProyek from "@/components/portfolio/Proyek";
import BagianKontak from "@/components/portfolio/Kontak";
import BagianFooter from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08090D] text-white selection:bg-sky-400 selection:text-black">
      <Header />
      <BagianBeranda />
      <BagianTentang />
      <BagianTeknologi />
      <BagianProyek />
      <BagianKontak />
      <BagianFooter />
    </main>
  );
}
