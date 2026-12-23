import type { IconProps } from "@wondesign/svg2tsx";
export function WarningOutline({
  size = "1em",
  ...props
}: Readonly<IconProps>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 16 16"
      width={size}
      height={size}
    >
      <g fill="currentColor" clipPath="url(#warning-outline_svg__a)">
        <path d="M8 9.476a.58.58 0 0 0 .578-.578V6.222a.578.578 0 1 0-1.156 0V8.89A.58.58 0 0 0 8 9.476M7.978 11.453a.667.667 0 1 0 0-1.333.667.667 0 0 0 0 1.333" />
        <path d="M13.48 11.351 9.15 3.378a1.333 1.333 0 0 0-2.342 0L2.475 11.35a1.333 1.333 0 0 0 1.174 1.982h8.658a1.333 1.333 0 0 0 1.173-1.969zm-.791.862a.45.45 0 0 1-.382.218H3.649a.445.445 0 0 1-.391-.658L7.587 3.8a.444.444 0 0 1 .782 0l4.329 7.973a.44.44 0 0 1-.01.44" />
      </g>
      <defs>
        <clipPath id="warning-outline_svg__a">
          <path fill="currentColor" d="M0 0h16v16H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}
