import rss, { pagesGlobToRssItems } from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';


export const GET: APIRoute = async (context) => {
  const blog = await getCollection('blog');
  return rss({
    title: 'Dinosaur Dance Party',
    description: 'An adventure several months in the making.',
    site: context.site,
    items: blog.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      // Compute RSS link from post `id`
      // This example assumes all posts are rendered as `/blog/[id]` routes
      link: `/posts/${post.id}/`,
    })),

  });
}