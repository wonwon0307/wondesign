import type { IconProps } from "@wondesign/svg2tsx";
export function MoonOutline({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M8.2 14.667h-.067a6.87 6.87 0 0 1-4.893-2.1 6.974 6.974 0 0 1-.173-9.334 6.7 6.7 0 0 1 2.666-1.826.67.67 0 0 1 .707.146.67.67 0 0 1 .16.667 5.6 5.6 0 0 0 1.293 5.873 5.65 5.65 0 0 0 5.887 1.294.667.667 0 0 1 .847.86 6.8 6.8 0 0 1-3.794 3.905 6.9 6.9 0 0 1-2.633.515M4.973 3.28a5.3 5.3 0 0 0-.913.813 5.627 5.627 0 0 0 .133 7.547 5.54 5.54 0 0 0 3.954 1.693H8.2a5.56 5.56 0 0 0 4.52-2.326A6.916 6.916 0 0 1 4.973 3.28"
      />
    </svg>
  );
}
