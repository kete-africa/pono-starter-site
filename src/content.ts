/** Every visible text of the site, in one place: change them here, never in a component. */
export const site = {
  name: 'Atelier Lumière',
  tagline: 'Des espaces qui vous ressemblent',
  description: 'Décoration et aménagement intérieur à Lomé : conseil, plans, réalisation.',
  nav: { home: 'Accueil', services: 'Services', blog: 'Blog', contact: 'Contact' },
  hero: {
    title: 'Un intérieur pensé pour votre façon de vivre.',
    body: 'Nous concevons et réalisons des espaces lumineux, pratiques et durables, du salon au bureau.',
    cta: 'Parlons de votre projet',
    secondary: 'Voir nos services',
  },
  proofs: [
    { figure: '120+', label: 'projets livrés' },
    { figure: '8 ans', label: 'd’expérience' },
    { figure: '4,9/5', label: 'avis clients' },
  ],
  services: [
    { title: 'Conseil déco', body: 'Une visite, un plan d’action, une liste d’achats claire.' },
    { title: 'Plans et 3D', body: 'Vous voyez votre espace avant les travaux.' },
    { title: 'Réalisation', body: 'Nous coordonnons artisans et livraisons jusqu’à la remise des clés.' },
  ],
  servicesTitle: 'Ce que nous faisons',
  blog: {
    title: 'Le blog',
    intro: 'Idées et conseils pour aménager.',
    read: 'Lire',
    back: 'Tous les articles',
    posts: [
      {
        slug: 'petit-salon',
        title: 'Agrandir un petit salon sans travaux',
        date: '2026-10-02',
        summary: 'Lumière, miroirs et circulation : trois leviers simples.',
        body: [
          'Un petit salon paraît plus grand quand la lumière circule. Dégagez les fenêtres et préférez des voilages clairs.',
          'Un miroir face à la source de lumière double l’impression d’espace.',
          'Enfin, laissez un passage d’au moins 80 cm : un espace où l’on circule bien semble plus vaste.',
        ],
      },
      {
        slug: 'bureau-maison',
        title: 'Un coin bureau à la maison',
        date: '2026-09-12',
        summary: 'Travailler chez soi sans envahir la pièce de vie.',
        body: [
          'Choisissez un coin près d’une fenêtre, et un meuble qui se ferme le soir.',
          'Une lampe orientable et une chaise réglable valent mieux qu’un grand bureau.',
        ],
      },
    ],
  },
  contact: {
    title: 'Contact',
    intro: 'Décrivez votre projet : nous répondons sous 48 heures.',
    name: 'Votre nom',
    email: 'Votre email',
    message: 'Votre projet',
    send: 'Envoyer',
    sending: 'Envoi…',
    sent: 'Merci, votre message est parti. Nous revenons vers vous très vite.',
    invalid: 'Vérifiez votre email et votre message.',
    fallback: 'Écrivez-nous directement :',
    email_address: 'contact@exemple.com',
  },
  footer: '© Atelier Lumière',
};
