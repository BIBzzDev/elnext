
import { MacbookScroll } from "../ui/macbook-scroll";

import { keunggulan } from "./data";
import { LabelBagian } from "./shared";

export default function BagianTentang() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 pb-28 pt-28 md:pb-36 md:pt-36"
    >
      <div className="pointer-events-none absolute -left-64 top-40 h-[500px] w-[500px] rounded-full bg-sky-500/[0.035] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 grid gap-8 md:mb-16 md:grid-cols-2 md:items-end">
          <div>
            <LabelBagian nomor="01">
              Tentang Saya
            </LabelBagian>

            <h2 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
              Mengenal lebih

              <span className="block text-neutral-500">
                dekat dengan saya.
              </span>
            </h2>
          </div>

          <div className="md:pb-2">
            <p className="max-w-lg text-sm leading-8 text-neutral-400 sm:text-base">
              Saya merupakan lulusan Rekayasa Perangkat Lunak
              yang memiliki ketertarikan terhadap pengembangan
              web, teknologi, dan inovasi digital.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-8 text-neutral-500">
              Bagi saya, setiap proyek adalah kesempatan untuk
              belajar, bereksperimen, dan menciptakan sesuatu
              yang memiliki nilai serta manfaat.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <MacbookScroll
            badge={
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sm font-black text-sky-300">
                EZ
              </div>
            }
            src="/github.png"
            showGradient={false}
          />
        </div>
      </div>
    </section>
  );
}
