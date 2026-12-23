import type { IconProps } from "@wondesign/svg2tsx";
export function AlbumFill({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M13.333 1.333H4c-.804 0-2 .533-2 2v9.334c0 1.467 1.196 2 2 2h10v-1.334H4.008c-.308-.008-.675-.129-.675-.666 0-.538.367-.659.675-.667H14V2a.666.666 0 0 0-.667-.667m-6.998 2a1.002 1.002 0 1 1 0 2.004 1.002 1.002 0 0 1 0-2.004M8 8.667H4.667l2-2 1 .932 2-2.266L12 8.667z"
      />
    </svg>
  );
}
