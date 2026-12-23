import type { IconProps } from "@wondesign/svg2tsx";
export function LoadingTail({ size = "1em", ...props }: Readonly<IconProps>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 16 16"
      width={size}
      height={size}
    >
      <path
        fill="currentColor"
        d="M6.833 1.097a1 1 0 0 1 .331 1.972A5 5 0 0 0 8 13v2A7 7 0 0 1 6.833 1.097"
      />
      <path
        fill="currentColor"
        d="M11.261 2.865a1 1 0 0 1 1.413-.076A6.99 6.99 0 0 1 15 7.999a7 7 0 0 1-7 7v-2a5 5 0 0 0 3.338-8.722 1 1 0 0 1-.077-1.412"
      />
      <defs>
        <linearGradient
          id="loading-tail_svg__a"
          x1={4.5}
          x2={4.5}
          y1={1.82}
          y2={13.858}
          gradientUnits="userSpaceOnUse"
        >
          <stop />
          <stop offset={1} stopOpacity={0.55} />
        </linearGradient>
        <linearGradient
          id="loading-tail_svg__b"
          x1={11.5}
          x2={11.5}
          y1={4.433}
          y2={13.398}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopOpacity={0} />
          <stop offset={1} stopOpacity={0.55} />
        </linearGradient>
      </defs>
    </svg>
  );
}
