import type { IconProps } from "@wondesign/svg2tsx";
export function Play({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M12.958 9.169c.169-.134.305-.306.4-.503a1.47 1.47 0 0 0 0-1.263 1.4 1.4 0 0 0-.4-.503 25.9 25.9 0 0 0-7.23-4.053l-.475-.173c-.91-.332-1.872.3-1.995 1.264a32.6 32.6 0 0 0 0 8.193c.124.964 1.085 1.596 1.995 1.264l.476-.173a25.9 25.9 0 0 0 7.229-4.053"
      />
    </svg>
  );
}
