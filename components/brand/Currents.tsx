import { bandPaths, bandViewBox, ribbonPaths, ribbonViewBox } from "./paths";

export function Currents({
  className,
  variant,
}: {
  className?: string;
  variant: "ribbon" | "band";
}) {
  const paths = variant === "ribbon" ? ribbonPaths : bandPaths;
  const viewBox = variant === "ribbon" ? ribbonViewBox : bandViewBox;

  return (
    <svg
      viewBox={viewBox}
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        data-current="lavender"
        d={paths.lavender}
        fill="var(--lavender)"
        fillRule="evenodd"
      />
      <path
        data-current="mustard"
        d={paths.mustard}
        fill="var(--mustard)"
        fillRule="evenodd"
      />
      <path
        data-current="sage"
        d={paths.sage}
        fill="var(--sage)"
        fillRule="evenodd"
      />
      <path
        data-current="coral"
        d={paths.coral}
        fill="var(--coral)"
        fillRule="evenodd"
      />
    </svg>
  );
}
