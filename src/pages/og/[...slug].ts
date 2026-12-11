import { getCollection } from "astro:content";
import { OGImageRoute } from "astro-og-canvas";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const blogCollection = await getCollection("blog");
const pages = Object.fromEntries(blogCollection.map(({ id, data }) => [id, data]));
const thumbnailFiles = import.meta.glob("/src/assets/img/*");
const projectRoot = fileURLToPath(new URL("../../../", import.meta.url));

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

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page) => ({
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
      path: getThumbnailPath(page.thumbnail.src),
      fit: 'cover'
    }
  }),
});