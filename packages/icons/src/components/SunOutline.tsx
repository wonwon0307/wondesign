import type { IconProps } from "@wondesign/svg2tsx";
export function SunOutline({ size = "1em", ...props }: Readonly<IconProps>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 16 16"
      width={size}
      height={size}
    >
      <g clipPath="url(#sun-outline_svg__a)">
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.333}
          d="M8 1.333v1.334m0 10.666v1.334M3.287 3.287l.94.94m7.546 7.544.94.94M1.333 8h1.334m10.666 0h1.334m-10.44 3.77-.94.94m9.426-9.423-.94.94M8 10.667a2.666 2.666 0 1 0 0-5.333 2.666 2.666 0 0 0 0 5.333"
        />
      </g>
      <defs>
        <clipPath id="sun-outline_svg__a">
          <path fill="currentColor" d="M0 0h16v16H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}
