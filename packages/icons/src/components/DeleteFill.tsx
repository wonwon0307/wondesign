import type { IconProps } from "@wondesign/svg2tsx";
export function DeleteFill({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="m10.943 8 .942-.943a.666.666 0 0 0-.942-.942L10 7.057l-.943-.942a.667.667 0 1 0-.942.942L9.057 8l-.942.943a.666.666 0 1 0 .942.942L10 8.943l.943.942a.666.666 0 1 0 .942-.942zM6.552 3.333h6.781a1.333 1.333 0 0 1 1.334 1.334v6.666a1.333 1.333 0 0 1-1.334 1.334H6.552c-.354 0-.693-.14-.943-.391L1.805 8.471a.667.667 0 0 1 0-.942l3.804-3.805c.25-.25.59-.39.943-.39"
      />
    </svg>
  );
}
