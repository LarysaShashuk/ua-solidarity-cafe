/** Prefix a `/public` path with the deployment base path (empty locally, `/<repo>` on GitHub Pages). */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path}`;
}
