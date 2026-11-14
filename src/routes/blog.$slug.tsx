import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { site } from '@/content';

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => {
    const post = site.blog.posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — ${site.name}` },
          { name: 'description', content: loaderData.summary },
        ]
      : [],
  }),
  component: Post,
});

function Post() {
  const post = Route.useLoaderData();
  return (
    <article style={{ maxWidth: 680, padding: '40px 0' }}>
      <p className="muted">{post.date}</p>
      <h1>{post.title}</h1>
      {post.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p>
        <Link to="/blog">{site.blog.back}</Link>
      </p>
    </article>
  );
}
