import type { IconProps } from "@wondesign/svg2tsx";
export function RemoveFill({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M4 12.667C4 13.4 4.6 14 5.333 14h5.334C11.4 14 12 13.4 12 12.667v-8H4zm8.667-10h-2.334L9.667 2H6.333l-.666.667H3.333V4h9.334z"
      />
    </svg>
  );
}
