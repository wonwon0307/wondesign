import type { IconProps } from "@wondesign/svg2tsx";
export function Search({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M6.333 10.667q-1.816 0-3.074-1.259Q2 8.148 2 6.333T3.259 3.26Q4.519 1.999 6.333 2 8.15 2 9.41 3.259t1.258 3.074A4.06 4.06 0 0 1 9.8 8.867l3.733 3.733a.63.63 0 0 1 .184.467.63.63 0 0 1-.184.466.63.63 0 0 1-.466.184.63.63 0 0 1-.467-.184L8.867 9.8a4.062 4.062 0 0 1-2.533.867m0-1.334q1.25 0 2.126-.874a2.9 2.9 0 0 0 .874-2.126q0-1.25-.874-2.124a2.9 2.9 0 0 0-2.126-.876q-1.251 0-2.124.876a2.9 2.9 0 0 0-.876 2.124q-.002 1.248.876 2.126a2.88 2.88 0 0 0 2.124.874"
      />
    </svg>
  );
}
