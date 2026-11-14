import { createFileRoute, Link } from '@tanstack/react-router';
import { site } from '@/content';

export const Route = createFileRoute('/services')({
  head: () => ({ meta: [{ title: `${site.nav.services} — ${site.name}` }] }),
  component: () => (
    <section>
      <h2>{site.servicesTitle}</h2>
      <div className="grid">
        {site.services.map((s) => (
          <div className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 28 }}>
        <Link to="/contact" className="btn">
          {site.hero.cta}
        </Link>
      </p>
    </section>
  ),
});
