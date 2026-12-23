import type { IconProps } from "@wondesign/svg2tsx";
export function RemoveOutline({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M10.667 6v6.667H5.333V6zm-1-4H6.333l-.666.667H3.333V4h9.334V2.667h-2.334zM12 4.667H4v8C4 13.4 4.6 14 5.333 14h5.334C11.4 14 12 13.4 12 12.667z"
      />
    </svg>
  );
}
