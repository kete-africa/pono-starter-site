import { createFileRoute, Link } from '@tanstack/react-router';
import { site } from '@/content';

export const Route = createFileRoute('/')({ component: Home });

function Home() {
  return (
    <>
      <section className="hero">
        <h1>{site.hero.title}</h1>
        <p>{site.hero.body}</p>
        <div className="row">
          <Link to="/contact" className="btn">
            {site.hero.cta}
          </Link>
          <Link to="/services" className="btn ghost">
            {site.hero.secondary}
          </Link>
        </div>
      </section>
      <section>
        <div className="grid">
          {site.proofs.map((p) => (
            <div className="card" key={p.label}>
              <h3>{p.figure}</h3>
              <p>{p.label}</p>
            </div>
          ))}
        </div>
      </section>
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
      </section>
    </>
  );
}
