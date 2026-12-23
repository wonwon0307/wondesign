import type { IconProps } from "@wondesign/svg2tsx";
export function SunFill({ size = "1em", ...props }: Readonly<IconProps>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 16 16"
      width={size}
      height={size}
    >
      <g clipPath="url(#sun-fill_svg__a)">
        <path
          fill="currentColor"
          d="M8 12.667a.667.667 0 0 1 .667.666v1.334a.667.667 0 1 1-1.334 0v-1.334A.667.667 0 0 1 8 12.667M3.755 11.3a.666.666 0 0 1 .943.942l-.94.94a.67.67 0 0 1-.95.008.667.667 0 0 1 .007-.95zm7.547 0a.666.666 0 0 1 .943 0l.94.94a.666.666 0 0 1-.943.942l-.94-.94a.667.667 0 0 1 0-.943M8 4.667a3.333 3.333 0 1 1 0 6.666 3.333 3.333 0 0 1 0-6.666M2.667 7.333a.667.667 0 0 1 0 1.334H1.333a.667.667 0 0 1 0-1.334zm12 0a.667.667 0 1 1 0 1.334h-1.334a.667.667 0 1 1 0-1.334zM2.815 2.815a.667.667 0 0 1 .943 0l.94.94a.667.667 0 0 1-.943.943l-.94-.94a.667.667 0 0 1 0-.943m9.427 0a.666.666 0 1 1 .943.943l-.94.94a.667.667 0 0 1-.943-.943zM8 .667a.667.667 0 0 1 .667.666v1.334a.667.667 0 0 1-1.334 0V1.333A.667.667 0 0 1 8 .667"
        />
      </g>
      <defs>
        <clipPath id="sun-fill_svg__a">
          <path fill="currentColor" d="M0 0h16v16H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}
