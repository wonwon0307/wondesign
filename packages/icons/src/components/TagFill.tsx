import type { IconProps } from "@wondesign/svg2tsx";
export function TagFill({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M7.448 1.333a2 2 0 0 1 1.414.586l5.14 5.14a2.273 2.273 0 0 1 0 3.215l-3.728 3.728a2.273 2.273 0 0 1-3.215 0l-5.14-5.14a2 2 0 0 1-.586-1.414V4A2.667 2.667 0 0 1 4 1.333zM5 3.667A1.333 1.333 0 0 0 3.67 4.9l-.003.1A1.333 1.333 0 1 0 5 3.667"
      />
    </svg>
  );
}
