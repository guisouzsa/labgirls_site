import { Star } from "./Star";
import { NodeDot } from "./NodeDot";
import { PathLine } from "./PathLine";

/**
 * The hero's signature composition: one continuous connecting line runs
 * from near the headline, through two marked waypoints, into the star —
 * so the star reads as the terminus of a diagram, not a sticker dropped
 * in a corner. Every piece belongs to the same path.
 */
export function HeroDiagram({ className = "" }: { className?: string }) {
  const W = 560;
  const H = 480;

  return (
    <div className={`relative ${className}`} style={{ width: W, height: H }}>
      <PathLine
        d="M0,40 L240,40 L240,150 L400,150 L400,230"
        width={W}
        height={H}
        color="#662482"
        strokeWidth={1.5}
        className="absolute inset-0"
      />

      {/* Waypoint 1 */}
      <NodeDot
        color="#A37BB3"
        size={12}
        className="absolute"
        style={{ left: 234, top: 34 } as React.CSSProperties}
      />

      {/* Small rotated marker along the vertical run */}
      <span
        className="absolute h-4 w-4 rotate-45 border-2"
        style={{ left: 233, top: 85, borderColor: "#2469FF" }}
        aria-hidden="true"
      />

      {/* Waypoint 2 */}
      <NodeDot
        color="#D9486C"
        size={12}
        pulse
        className="absolute"
        style={{ left: 394, top: 144 } as React.CSSProperties}
      />

      <Star
        size={230}
        outline
        strokeWidth={1.4}
        className="absolute text-velvet-orchid"
        style={{ left: 290, top: 160 }}
      />

      {/* A small solid fragment sitting where the line meets the star */}
      <Star
        size={34}
        points={4}
        className="absolute text-blush-rose"
        style={{ left: 382, top: 218 }}
      />
    </div>
  );
}
