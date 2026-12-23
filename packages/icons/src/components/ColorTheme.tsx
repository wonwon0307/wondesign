import type { IconProps } from "@wondesign/svg2tsx";
export function ColorTheme({ size = "1em", ...props }: Readonly<IconProps>) {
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
        stroke="currentColor"
        strokeWidth={1.333}
        d="M14 8A6 6 0 1 1 2 8a6 6 0 0 1 12 0Z"
      />
      <path fill="currentColor" d="M12.243 3.757a6 6 0 1 0-8.486 8.486L8 8z" />
    </svg>
  );
}
