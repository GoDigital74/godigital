// Custom Next.js image loader.
// Sanity images are resized by Sanity's own image CDN (free), so they don't
// use Vercel's Image Optimization quota. Other images are served as-is.
type LoaderProps = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderProps): string {
  if (src.startsWith("https://cdn.sanity.io/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality || 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    return url.toString();
  }
  const sep = src.includes("?") ? "&" : "?";
  return src + sep + "w=" + width;
}
