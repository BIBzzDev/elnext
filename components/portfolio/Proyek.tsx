
"use client";

import { useRef } from "react";

import Crosshair from "../Crosshair";
import Glass from "../ui/Glass";
import { BentoCard, BentoGrid } from "../ui/bento-grid";

import { proyek } from "./data";
import { LabelBagian } from "./shared";
import { IkonPanahKanan } from "./icons";

function KartuProyek({
  item,
}: {
  item: (typeof proyek)[number];
}) {
  const Ikon = item.Ikon;

  return (
    <div
      data-crosshair-target
      className="group relative col-span-1 min-h-[22rem]"
    >
      <Glass
        intensity="normal"
        rounded="3xl"
        hover
        className="relative h-full min-h-[22rem] overflow-hidden !rounded-[2rem] border border-white/[0.08] bg-[#10131C]/60 transition-transform duration-300 group-hover:-translate-y-1"
      >
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-400/[0.06]" />
        </div>

        {/* BENTO CONTENT */}
        <BentoCard
          name={item.judul}
          description={item.deskripsi}
          href={item.link}
          cta="Lihat di GitHub"
          Icon={Ikon}
          className="!col-span-1 !h-full !min-h-[22rem] !rounded-[2rem] !border-0 !bg-transparent !shadow-none"
          background={
            <div className="absolute inset-0 rounded-[2rem] bg-transparent" />
          }
        />

        {/* PROJECT NUMBER */}
        <div className="pointer-events-none absolute left-6 top-6 z-20">
          <span className={`text-xs font-bold tracking-widest ${item.aksen}`}>
            / {item.nomor}
          </span>
        </div>

        {/* PROJECT STATUS */}
        <div className="pointer-events-none absolute right-5 top-5 z-20">
          <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] font-medium uppercase tracking-wider text-neutral-400">
            {item.status}
          </span>
        </div>
      </Glass>
    </div>
  );
}

export default function BagianProyek() {
  const referensiBagian = useRef<HTMLElement | null>(null);

  return (
    <section
      id="projects"
      ref={referensiBagian}
      className="relative overflow-hidden px-5 py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <LabelBagian nomor="02">
              Karya Pilihan
            </LabelBagian>

            <h2 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
              Ide menjadi
              <span className="block text-neutral-500">
                karya digital.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-neutral-500">
            Kumpulan produk digital, platform, dan eksperimen
            teknologi yang saya kembangkan. Setiap proyek
            dirancang untuk menghadirkan solusi digital
            yang fungsional dan bermanfaat.
          </p>
        </div>

        {/* BENTO GRID */}
        <BentoGrid className="!auto-rows-[22rem] !grid-cols-1 gap-5 sm:!grid-cols-2 lg:!grid-cols-3">
          {proyek.map((item) => (
            <KartuProyek
              key={item.nomor}
              item={item}
            />
          ))}
        </BentoGrid>

        {/* FOOTER */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row">
          <p className="text-xs text-neutral-600">
            Terus bereksplorasi. Wujudkan berbagai kemungkinan.
          </p>

          <a
            href="#contact"
            className="group flex items-center gap-2 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
          >
            Punya ide untuk proyek?

            <IkonPanahKanan
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      {/* CROSSHAIR */}
      <Crosshair
        containerRef={referensiBagian}
        color="#ffffff"
        thickness={1.2}
        opacity={0.85}
        lineStyle="solid"
        gap={8}
        fade={0.15}
        smoothing={0.35}
        showCoordinates={false}
        targetEffect="lock"
        targetSelector="[data-crosshair-target]"
        clickPulse={true}
        hideCursor={false}
        blendMode="difference"
      />
    </section>
  );
}
