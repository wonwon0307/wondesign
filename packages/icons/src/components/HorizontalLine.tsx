import type { IconProps } from "@wondesign/svg2tsx";
export function HorizontalLine({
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
      <path
        fill="currentColor"
        d="M13.833 7C14.478 7 15 7.448 15 8s-.522 1-1.167 1H2.167C1.522 9 1 8.552 1 8s.522-1 1.167-1z"
      />
    </svg>
  );
}
