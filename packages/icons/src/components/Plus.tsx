import type { IconProps } from "@wondesign/svg2tsx";
export function Plus({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M13.143 8.857H8.857v4.286a.857.857 0 1 1-1.714 0V8.857H2.857a.857.857 0 1 1 0-1.714h4.286V2.857a.857.857 0 1 1 1.714 0v4.286h4.286a.857.857 0 1 1 0 1.714"
      />
    </svg>
  );
}
