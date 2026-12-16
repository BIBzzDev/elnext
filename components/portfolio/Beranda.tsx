
import GridScan from "../GridScan";
import { LayoutTextFlip } from "../ui/layout-text-flip";
import { Terminal } from "../ui/terminal";
import Glass from "../ui/Glass";

import {
  IkonTautan,
  IkonPanahBawah,
} from "./icons";

export default function BagianBeranda() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden px-5 pb-20 pt-32"
    >
      {/* BACKGROUND GRID */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <GridScan
          linesColor="#4d4757"
          scanColor="#7dd3fc"
          cells={8}
          depth={3}
          scanDuration={2.4}
          scanDelay={1.6}
          clickEffect="ping"
          lineThickness={1}
          lineStyle="solid"
          depthFade={0.6}
          shading={0.7}
          reflection={0.35}
          points
          scanDirection="forward"
          scanWidth={1}
          trail={0.5}
          glow={0.6}
          parallax={1}
          autoScan
          interactive
          enableWebcam={false}
          showPreview={false}
          intro
          lightMode={false}
          dpr={undefined}
          style={undefined}
        />
      </div>

      {/* BACKGROUND OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#08090D]/20 via-[#08090D]/40 to-[#08090D]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.07] blur-[150px]" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-8">

        {/* LEFT CONTENT */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          <h1 className="text-5xl font-black leading-[1.08] tracking-[-0.055em] sm:text-7xl md:text-8xl lg:text-[76px] xl:text-[88px]">
           Welcome To

            <span className="block bg-gradient-to-r from-white via-sky-200 to-sky-500 bg-clip-text text-transparent">
              EL zard
            </span>
          </h1>

          <div className="mt-8 flex min-h-[100px] flex-col items-center justify-center text-2xl font-medium sm:text-3xl lg:items-start lg:justify-start lg:text-4xl">

  <span className="leading-tight">
    Saya
  </span>

  <div className="flex flex-wrap items-center gap-1 text-2xl sm:text-3xl lg:text-4xl">
    <span className="leading-tight">
      menciptakan
    </span>

    <LayoutTextFlip
      text=""
      words={[
        "Situs Web Modern",
        "Pengalaman Digital",
        "Solusi Kreatif",
        "Karya Inovatif",
      ]}
    />
  </div>

</div>

          <p className="mt-5 max-w-xl text-sm leading-8 text-neutral-400 sm:text-base">
            Halo, saya{" "}
            <span className="font-semibold text-white">
              Muhammad Labib
            </span>.
            Seorang pengembang yang senang mengeksplorasi teknologi,
            membangun aplikasi, dan mengubah ide menjadi karya
            digital yang bermanfaat.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">

            <a href="#projects" className="group">
              <Glass
                intensity="strong"
                rounded="full"
                hover
                className="flex items-center gap-3 border-sky-300/30 bg-sky-400/[0.12] px-8 py-4 text-sm font-bold text-sky-200 shadow-[0_0_35px_rgba(56,189,248,0.12)] hover:border-sky-300/50 hover:bg-sky-400/[0.2]"
              >
                Lihat Karya Saya

                <IkonTautan
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Glass>
            </a>

            <a href="#about" className="group">
              <Glass
                intensity="normal"
                rounded="full"
                hover
                className="flex items-center gap-3 px-8 py-4 text-sm font-semibold text-white"
              >
                Tentang Saya

                <IkonPanahBawah
                  size={16}
                  className="text-neutral-400 transition-transform group-hover:translate-y-1"
                />
              </Glass>
            </a>

          </div>
        </div>

        {/* RIGHT TERMINAL */}
        <div className="relative flex w-full items-center justify-center lg:pl-4">

          <div className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-sky-500/[0.08] blur-[100px] sm:h-[400px] sm:w-[400px]" />

          <div className="relative z-10 w-full max-w-[580px]">

            <Terminal
              username="EL-zard"
              commands={[
                "cd EL-zard",
                "npm install",
                "npm run dev",
              ]}
              outputs={{
                0: [
                  "",
                ],
                1: [
                  "",
                  "added 342 packages, and audited 343 packages in 8s",
                  "",
                  "found 0 vulnerabilities",
                ],
                2: [
                  "",
                  "> el-zard@1.0.0 dev",
                  "> next dev",
                  "",
                  "▲ Next.js 16.5.1",
                  "- Local:        http://localhost:3000",
                  "- Network:      http://192.168.1.10:3000",
                  "",
                  "✓ Starting...",
                  "✓ Ready in 2.4s",
                ],
              }}
              typingSpeed={45}
              delayBetweenCommands={1500}
              initialDelay={700}
              enableSound={false}
              className="w-full"
            />

          </div>
        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#technology"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-neutral-600 transition hover:text-sky-400"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.3em]">
          Gulir untuk menjelajah
        </span>

        <IkonPanahBawah
          size={15}
          className="animate-bounce"
        />
      </a>

    </section>
  );
}
