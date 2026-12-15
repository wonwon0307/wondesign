export type NavbarMatch =
  "exact" | "prefix" | ((currentPath: string, href: string) => boolean);

// query string과 trailing slash는 무시한다 ("/docs/?a=1"과 "/docs"는 같은 경로). "/"는 그대로 둔다.
// hash는 section scope에서 쓰이므로 남겨둔다.
function normalize(path: string) {
  const [withoutQuery] = path.split("?");
  return withoutQuery.length > 1 && withoutQuery.endsWith("/")
    ? withoutQuery.slice(0, -1)
    : withoutQuery;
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
