
"use client";

import Lanyard from "../Lanyard";
import Glass from "../ui/Glass";

import { kontak } from "./data";
import { LabelBagian } from "./shared";
import { IkonTautan } from "./icons";

function ItemKontak({
  item,
}: {
  item: (typeof kontak)[number];
}) {
  const Ikon = item.Ikon;

  return (
    <a
      href={item.href}
      target={item.eksternal ? "_blank" : undefined}
      rel={item.eksternal ? "noopener noreferrer" : undefined}
      className="group block"
    >
      <Glass
        intensity="subtle"
        rounded="3xl"
        hover
        className="!rounded-[2rem] flex items-center justify-between p-6 transition-all duration-300 hover:border-sky-400/40 hover:bg-sky-400/[0.04]"
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.warnaIkon}`}
          >
            <Ikon size={20} />
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest text-neutral-500">
              {item.label}
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              {item.deskripsi}
            </p>
          </div>
        </div>

        <IkonTautan
          size={18}
          className="text-neutral-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-400"
        />
      </Glass>
    </a>
  );
}

export default function BagianKontak() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-28 md:py-36"
    >
      <div className="relative mx-auto grid max-w-6xl items-start gap-14 md:grid-cols-2">

        {/* KOLOM KIRI - JUDUL DAN KONTAK */}
        <div>
          <LabelBagian nomor="03">
            Hubungi Saya
          </LabelBagian>

          <h2 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl">
            Mari ciptakan
            <span className="block text-neutral-500">
              sesuatu yang hebat.
            </span>
          </h2>

          <div className="mt-12 flex flex-col gap-4">
            {kontak.map((item) => (
              <ItemKontak
                key={item.label}
                item={item}
              />
            ))}
          </div>
        </div>

        {/* KOLOM KANAN - DESKRIPSI DAN LANYARD */}
        <div className="flex flex-col">
          <p className="mt-7 max-w-md text-sm leading-8 text-neutral-400 sm:text-base">
            Memiliki ide menarik atau ingin berkolaborasi?
            Mari terhubung dan diskusikan bagaimana kita
            dapat mewujudkan sesuatu yang bermanfaat.
          </p>

          <div className="relative mt-8 flex h-[500px] items-center justify-center">
            <Glass
              intensity="subtle"
              rounded="3xl"
              className="!rounded-[2.5rem] relative h-full w-full overflow-hidden"
            >
              <div className="pointer-events-none absolute left-7 top-7 z-20">
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
                  Pengalaman Interaktif
                </p>

                <p className="mt-2 text-sm font-semibold text-white">
                  Sedikit tentang saya.
                </p>
              </div>

              <div className="relative z-10 h-full w-full">
                <Lanyard
                  frontImage="/depan.png"
                  backImage="/belakang.png"
                  strapImage="/tali.jpeg"
                  imageFit="cover"
                  orientation="portrait"
                  cardColor="#fdfdfd"
                  strapColor="#111111"
                  strapWidth={0.65}
                  strapLength={0.5}
                  finish="glossy"
                  metal="silver"
                  interactive={true}
                  intro={true}
                  style={undefined}
                />
              </div>

              <div className="pointer-events-none absolute bottom-7 left-0 right-0 z-20 text-center">
                <span className="rounded-full border border-white/10 bg-black/30 px-5 py-2.5 text-[9px] uppercase tracking-[0.2em] text-neutral-400 backdrop-blur-xl">
                  Gerakkan kursor untuk berinteraksi
                </span>
              </div>
            </Glass>
          </div>
        </div>

      </div>
    </section>
  );
}
