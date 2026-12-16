
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let exitTimer: ReturnType<typeof setTimeout>;
    let fallbackTimer: ReturnType<typeof setTimeout>;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;

      setExiting(true);

      exitTimer = setTimeout(() => {
        setVisible(false);
      }, 400);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    fallbackTimer = setTimeout(finish, 5000);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(exitTimer);
      clearTimeout(fallbackTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-[#08090D] transition-opacity duration-400 ${
        exiting
          ? "pointer-events-none opacity-0"
          : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">

        {/* LOGO */}
        <Image
          src="/logo.png"
          alt="Logo"
          width={64}
          height={64}
          priority
          className="h-16 w-16 animate-pulse object-contain"
        />

        {/* LOADING TEXT */}
        <div className="mt-8 flex items-center gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/70">
            Loading
          </span>

          <div className="flex gap-1">
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                className="h-1 w-1 animate-pulse rounded-full bg-white/60"
                style={{
                  animationDelay: `${item * 200}ms`,
                }}
              />
            ))}
          </div>
        </div>

        
{/* PROGRESS BAR */}
<div className="relative mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
  <div className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-white/80 animate-loader-slide" />
</div>


        {/* SUBTEXT */}
        <span className="mt-4 text-[9px] tracking-[0.2em] text-white/25">
          PLEASE WAIT
        </span>

      </div>
    </div>
  );
}
