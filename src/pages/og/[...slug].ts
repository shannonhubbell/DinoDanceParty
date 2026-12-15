import { getCollection } from "astro:content";
import { OGImageRoute } from "astro-og-canvas";
import { createHash } from "node:crypto";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const blogCollection = await getCollection("blog");
const pages = Object.fromEntries(blogCollection.map(({ id, data }) => [id, data]));
const thumbnailFiles = import.meta.glob("/src/assets/img/**/*");
const projectRoot = fileURLToPath(new URL("../../../", import.meta.url));
const backgroundCache = resolve(projectRoot, "node_modules/.astro-og-canvas/backgrounds");

function getThumbnailPath(src: string) {
  const fileName = decodeURIComponent(
    new URL(src, "http://localhost").pathname.split("/").pop() ?? "",
  ).replace(/\.[A-Za-z0-9_-]{8}(?=\.[^.]+$)/, "");
  const sourcePath = Object.keys(thumbnailFiles).find((file) =>
    file.endsWith(`/${fileName}`),
  );

  if (!sourcePath) {
    throw new Error(`Could not resolve source image for thumbnail: ${src}`);
  }

  return resolve(projectRoot, sourcePath.slice(1));
}

async function getDarkenedThumbnailPath(src: string) {
  const sourcePath = getThumbnailPath(src);
  const { width, height } = await sharp(sourcePath).metadata();

  if (!width || !height) {
    throw new Error(`Could not read thumbnail dimensions: ${sourcePath}`);
  }

  const overlay = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#000" fill-opacity="0.50"/></svg>`,
  );
  const cacheKey = createHash("sha256").update(sourcePath).digest("hex");
  const outputPath = resolve(backgroundCache, `${cacheKey}.webp`);
  

  await mkdir(backgroundCache, { recursive: true });
  await sharp(sourcePath)
    .composite([{ input: overlay, blend: "over" }])
    .webp({ quality: 90 })
    .toFile(outputPath);

  return outputPath;
}

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: async (_path, page) => ({
    title: page.title,
    description: page.description,
    border: {
      color: [56, 189, 248],
      width: 16,
    },
    logo: {
      path: "./src/assets/logo.png",
      size: [400],
    },
    bgImage: {
      path: await getDarkenedThumbnailPath(page.thumbnail.src),
      fit: 'cover'
    }
  }),
});