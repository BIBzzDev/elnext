
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "../ui/scroll-based-velocity";

import { teknologi } from "./data";
import { ItemTeknologi } from "./shared";

export default function BagianTeknologi() {
  return (
    <section
      id="technology"
      aria-label="Teknologi yang digunakan"
      className="relative isolate overflow-hidden"
    >
      <ScrollVelocityContainer
        className="flex flex-col gap-10 py-8"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      >
        <ScrollVelocityRow
          baseVelocity={3}
          direction={1}
          scrollReactivity={true}
          className="flex items-center"
        >
          {teknologi.map((item) => (
            <ItemTeknologi
              key={`atas-${item.slug}`}
              name={item.name}
              slug={item.slug}
            />
          ))}
        </ScrollVelocityRow>

        <ScrollVelocityRow
          baseVelocity={3}
          direction={-1}
          scrollReactivity={true}
          className="flex items-center"
        >
          {[...teknologi].reverse().map((item) => (
            <ItemTeknologi
              key={`bawah-${item.slug}`}
              name={item.name}
              slug={item.slug}
            />
          ))}
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
    </section>
  );
}
