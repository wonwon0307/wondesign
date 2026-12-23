import type { IconProps } from "@wondesign/svg2tsx";
export function LoadingBubble({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M8.667 12a1.333 1.333 0 1 1 0 2.666 1.333 1.333 0 0 1 0-2.666m-4.173-2a1.667 1.667 0 1 1 0 3.333 1.667 1.667 0 0 1 0-3.333m7.719.333a1.333 1.333 0 1 1 0 2.667 1.333 1.333 0 0 1 0-2.667m1.454-2.787a1 1 0 1 1 0 2 1 1 0 0 1 0-2M3 5.333a1.667 1.667 0 1 1 0 3.334 1.667 1.667 0 0 1 0-3.334m10.19-.528a.667.667 0 1 1 0 1.333.667.667 0 0 1 0-1.333M6.668 1.333a2 2 0 1 1 0 4 2 2 0 0 1 0-4m5 2a.333.333 0 1 1 0 .667.333.333 0 0 1 0-.667"
        clipRule="evenodd"
      />
    </svg>
  );
}
