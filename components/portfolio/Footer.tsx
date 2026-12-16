
import Image from "next/image";

import {
  IkonGitHub,
  IkonInstagram,
  IkonTautan,
} from "./icons";

export default function BagianFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#07080C] px-5 py-9">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <a
          href="#home"
          className="group flex items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center">
            <Image
              src="/logo.png"
              alt="EL Zard Logo"
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <p className="text-sm font-bold tracking-wider">
              EL ZARD<span className="text-sky-400">.</span>
            </p>

            <p className="text-[9px] uppercase tracking-widest text-neutral-600">
              Digital
            </p>
          </div>
        </a>

        <p className="text-center text-[10px] tracking-wide text-neutral-600">
          © Muhammad Labib. Hak cipta dilindungi.
        </p>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/BIBzzDev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.07] text-neutral-500 transition hover:border-sky-400/30 hover:text-sky-400"
          >
            <IkonGitHub size={15} />
          </a>

          <a
            href="https://instagram.com/BIBzz_0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.07] text-neutral-500 transition hover:border-sky-400/30 hover:text-sky-400"
          >
            <IkonInstagram size={15} />
          </a>

          <a
            href="#home"
            aria-label="Kembali ke atas"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.07] text-neutral-500 transition hover:border-sky-400/30 hover:text-sky-400"
          >
            <IkonTautan size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
