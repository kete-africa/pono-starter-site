import { createFileRoute, Link } from '@tanstack/react-router';
import { site } from '@/content';

export const Route = createFileRoute('/blog/')({
  head: () => ({ meta: [{ title: `${site.blog.title} — ${site.name}` }] }),
  component: () => (
    <section>
      <h2>{site.blog.title}</h2>
      <p className="muted">{site.blog.intro}</p>
      <div className="grid">
        {site.blog.posts.map((p) => (
          <article className="card" key={p.slug}>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <p style={{ marginTop: 12 }}>
              <Link to="/blog/$slug" params={{ slug: p.slug }}>
                {site.blog.read}
              </Link>
            </p>
          </article>
        ))}
      </div>
    </section>
  ),
});
