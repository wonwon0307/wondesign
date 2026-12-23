import type { IconProps } from "@wondesign/svg2tsx";
export function FileFill({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M13.138 5.529a.67.67 0 0 1 .195.471v6.667a2 2 0 0 1-2 2H4.667a2 2 0 0 1-2-2V3.333a2 2 0 0 1 2-2h4c.176 0 .346.07.471.196zm-4.471-.862A1.333 1.333 0 0 0 10 6h2L8.667 2.667z"
      />
    </svg>
  );
}
