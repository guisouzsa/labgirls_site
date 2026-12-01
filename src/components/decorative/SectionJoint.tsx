import { NodeDot } from "./NodeDot";

/**
 * Sits exactly on the seam between two sections — a node plus a short
 * tick, half in each section — so the page reads as one connected
 * sequence rather than a stack of independent blocks. Reused identically
 * at every section boundary; the color is the only thing that changes.
 */
export function SectionJoint({ color, large }: { color: string; large?: boolean }) {
  const tick = large ? "h-6" : "h-3";
  const offset = large ? "-top-6" : "-top-3";
  return (
    <div className="relative z-10 flex justify-center" aria-hidden="true">
      <div className={`absolute ${offset} flex flex-col items-center`}>
        <span className={`${tick} w-px`} style={{ backgroundColor: color }} />
        <NodeDot color={color} size={large ? 14 : 9} className="border-2 border-white" />
        <span className={`${tick} w-px`} style={{ backgroundColor: color }} />
      </div>
    </div>
  );
}
