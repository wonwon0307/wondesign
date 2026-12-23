import type { IconProps } from "@wondesign/svg2tsx";
export function Loading({ size = "1em", ...props }: Readonly<IconProps>) {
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
        fillRule="evenodd"
        d="M8 3a5 5 0 1 0 0 10A5 5 0 0 0 8 3M1 8a7 7 0 1 1 14 0A7 7 0 0 1 1 8"
        clipRule="evenodd"
        opacity={0.1}
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M8 3a4.97 4.97 0 0 0-3.458 1.389 1 1 0 0 1-1.383-1.444A6.97 6.97 0 0 1 7.999 1a1 1 0 1 1 0 2"
        clipRule="evenodd"
      />
    </svg>
  );
}
