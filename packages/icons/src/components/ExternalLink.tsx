import type { IconProps } from "@wondesign/svg2tsx";
export function ExternalLink({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M8 3.333a.667.667 0 1 1 0 1.334H4a.667.667 0 0 0-.667.666V12a.667.667 0 0 0 .667.667h6.667a.667.667 0 0 0 .666-.667V8a.667.667 0 0 1 1.334 0v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5.333a2 2 0 0 1 2-2zM10 2h3.333l.05.002.084.011.074.02.074.03.066.034.064.045.06.053a1 1 0 0 1 .064.075l.048.073.036.076.023.07.02.099.004.079V6a.666.666 0 1 1-1.333 0V4.276L7.805 9.138a.667.667 0 0 1-.943-.943l4.86-4.862H10A.667.667 0 1 1 10 2"
      />
    </svg>
  );
}
