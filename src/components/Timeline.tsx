import Image from "next/image";
import { NodeDot } from "./decorative/NodeDot";
import { Reveal } from "./Reveal";

export type TimelineItem = {
  year: string;
  title: string;
  text: string;
  accent: string;
  /** Real project/brand logo, when one actually exists — never a placeholder. */
  logo?: string;
};

function TimelineBody({
  item,
  number,
  align = "left",
}: {
  item: TimelineItem;
  number: string;
  align?: "left" | "right";
}) {
  return (
    <div className="group/card">
      <div className={`flex items-center gap-2 ${align === "right" ? "justify-end" : ""}`}>
        <span className="font-display text-sm" style={{ color: item.accent }}>
          {number}
        </span>
        <p
          className="font-body text-xs font-semibold tracking-[0.15em] uppercase"
          style={{ color: item.accent }}
        >
          {item.year}
        </p>
      </div>
      <div className={`mt-1 flex items-center gap-2.5 ${align === "right" ? "justify-end" : ""}`}>
        {item.logo && align !== "right" && (
          <Image src={item.logo} alt="" width={96} height={40} className="h-10 w-auto max-w-24 object-contain" />
        )}
        <h3 className="font-display text-2xl tracking-wide text-ink">{item.title}</h3>
        {item.logo && align === "right" && (
          <Image src={item.logo} alt="" width={96} height={40} className="h-10 w-auto max-w-24 object-contain" />
        )}
      </div>
      <p className="mt-2 max-w-md font-body text-[15px] leading-relaxed text-ink/65">
        {item.text}
      </p>
    </div>
  );
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <>
      {/* MOBILE / TABLET — single column, dot + connecting spine on the left */}
      <div className="mt-10 flex flex-col sm:hidden">
        {items.map((item, i) => {
          const number = String(i + 1).padStart(2, "0");
          return (
            <Reveal key={item.title} delay={i * 70}>
              <div className="group relative flex gap-5 pb-10 last:pb-0">
                <div className="flex flex-col items-center">
                  <NodeDot
                    color={item.accent}
                    size={14}
                    className="transition-transform duration-200 group-hover:scale-125"
                  />
                  {i < items.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-ink/12" />
                  )}
                </div>
                <div className="-mt-1">
                  <TimelineBody item={item} number={number} />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* DESKTOP — zigzag either side of a centered spine */}
      <div className="relative mt-16 hidden sm:block">
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-ink/12"
          aria-hidden="true"
        />
        <div className="flex flex-col">
          {items.map((item, i) => {
            const isLeft = i % 2 === 0;
            const number = String(i + 1).padStart(2, "0");
            return (
              <Reveal key={item.title} delay={i * 70}>
                <div className="group relative grid grid-cols-[1fr_2rem_1fr] items-center py-7">
                  <div className={isLeft ? "pr-10 text-right" : ""}>
                    {isLeft && <TimelineBody item={item} number={number} align="right" />}
                  </div>
                  <div className="flex justify-center">
                    <NodeDot
                      color={item.accent}
                      size={16}
                      className="relative z-10 border-[3px] border-white transition-transform duration-200 group-hover:scale-125"
                    />
                  </div>
                  <div className={!isLeft ? "pl-10" : ""}>
                    {!isLeft && <TimelineBody item={item} number={number} />}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </>
  );
}
