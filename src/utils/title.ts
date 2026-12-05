// src/utils/title.ts

export function formatTitle(pageTitle?: string, siteName = "Dinosaur Dance Party"): string {
  if (!pageTitle || pageTitle === siteName) {
    return siteName;
  }
  return `${pageTitle} | ${siteName}`;
}
