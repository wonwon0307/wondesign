export type NavbarMatch =
  "exact" | "prefix" | ((currentPath: string, href: string) => boolean);

// trailing slash는 무시한다 ("/docs/"와 "/docs"는 같은 경로). "/"는 그대로 둔다.
function normalize(path: string) {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function matchPath(
  currentPath: string,
  href: string,
  match: NavbarMatch,
) {
  if (typeof match === "function") return match(currentPath, href);

  const current = normalize(currentPath);
  const target = normalize(href);

  if (match === "exact" || target === "/") return current === target;

  // segment 단위로 비교해서, "/docs"가 "/docs-old"와 매치되지 않게 한다
  return current === target || current.startsWith(`${target}/`);
}
