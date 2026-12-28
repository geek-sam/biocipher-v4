import type { ReactNode } from "react";
import { useInView } from "../../lib/hooks";

/** Heading that is "read" from left to right as it enters the viewport. */
export function Scan({
  as: Tag = "h2",
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: ReactNode;
}) {
  const [ref, shown] = useInView<HTMLHeadingElement>();
  return (
    <Tag ref={ref} data-shown={shown} className={`scan ${className}`}>
      {children}
    </Tag>
  );
}

/** Picture that opens on the wing shape as it enters the viewport. */
export function Unfold({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const [ref, shown] = useInView<HTMLDivElement>();
  // The outer box is what gets observed: a clipped element never "intersects".
  return (
    <div ref={ref} className={className}>
      <div data-shown={shown} className="unfold relative h-full w-full overflow-hidden">
        {children}
      </div>
    </div>
  );
}
