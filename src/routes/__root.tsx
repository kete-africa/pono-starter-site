import type { ReactNode } from 'react';
import { createRootRoute, HeadContent, Link, Outlet, Scripts } from '@tanstack/react-router';
import { site } from '@/content';
import css from '@/design/styles.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: `${site.name} — ${site.tagline}` },
      { name: 'description', content: site.description },
    ],
    links: [{ rel: 'stylesheet', href: css }],
  }),
  component: () => (
    <Document>
      <Outlet />
    </Document>
  ),
});

function Document({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="top">
          <div className="wrap">
            <Link to="/" className="brand">
              {site.name}
            </Link>
            <nav>
              <Link to="/services">{site.nav.services}</Link>
              <Link to="/blog">{site.nav.blog}</Link>
              <Link to="/contact">{site.nav.contact}</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="bottom">
          <div className="wrap">{site.footer}</div>
        </footer>
        <Scripts />
      </body>
    </html>
  );
}
