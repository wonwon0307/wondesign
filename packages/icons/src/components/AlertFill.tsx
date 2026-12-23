import type { IconProps } from "@wondesign/svg2tsx";
export function AlertFill({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1m-.87 3.5a.875.875 0 1 1 1.75 0v4.02a.875.875 0 0 1-1.75 0zM8 12.375a1.003 1.003 0 1 1 0-2.006 1.003 1.003 0 0 1 0 2.006"
      />
    </svg>
  );
}
