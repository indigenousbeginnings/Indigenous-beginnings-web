/**
 * Public gallery files keep their original names, including spaces and "&".
 * Encode each path segment so those characters never reach the server as a
 * raw query delimiter (which 404s on Vercel). Absolute admin upload URLs
 * are already encoded by storage and are left unchanged.
 */
export function galleryPublicPath(filename: string): string {
  return `/gallery/${encodeURIComponent(filename)}`;
}

export function galleryImageSrc(url: string): string {
  if (!url) return url;
  if (
    /^(?:https?:)?\/\//i.test(url) ||
    url.startsWith("data:") ||
    url.startsWith("blob:")
  ) {
    return url;
  }

  const hashIndex = url.indexOf("#");
  const hash = hashIndex >= 0 ? url.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? url.slice(0, hashIndex) : url;
  const queryIndex = withoutHash.indexOf("?");
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : "";
  const pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;

  const encoded = pathname
    .split("/")
    .map((segment) => {
      if (!segment) return segment;
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join("/");

  return `${encoded}${query}${hash}`;
}
