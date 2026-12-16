
import type { ReactNode } from "react";

type LabelBagianProps = {
  nomor: string;
  children: ReactNode;
};

export function LabelBagian({
  nomor,
  children,
}: LabelBagianProps) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="text-xs font-bold tracking-widest text-sky-400">
        {nomor}
      </span>

      <span className="h-px w-8 bg-sky-400/50" />

      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
        {children}
      </span>
    </div>
  );
}

export function ItemTeknologi({
  name,
  slug,
}: {
  name: string;
  slug: string;
}) {
  return (
    <div
      title={name}
      className="group mx-7 flex shrink-0 cursor-default items-center gap-4 sm:mx-10 sm:gap-5"
    >
      <div className="h-9 w-9 shrink-0 sm:h-11 sm:w-11">
        <img
          src={`https://cdn.simpleicons.org/${slug}`}
          alt={`Logo ${name}`}
          loading="lazy"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(125,211,252,0.4)]"
        />
      </div>

      <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-neutral-500 transition group-hover:text-white sm:text-base">
        {name}
      </span>
    </div>
  );
}
