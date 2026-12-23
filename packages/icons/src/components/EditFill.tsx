import type { IconProps } from "@wondesign/svg2tsx";
export function EditFill({ size = "1em", ...props }: Readonly<IconProps>) {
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
        fillRule="evenodd"
        d="M13.42 2.107a2 2 0 0 0-2.827 0l-.472.472 3.3 3.3.471-.472a2 2 0 0 0 0-2.828zm-.942 4.714-3.3-3.3-6.06 6.061a1 1 0 0 0-.267.483l-.686 2.97a.667.667 0 0 0 .8.8l2.97-.686a1 1 0 0 0 .482-.267z"
        clipRule="evenodd"
      />
    </svg>
  );
}
