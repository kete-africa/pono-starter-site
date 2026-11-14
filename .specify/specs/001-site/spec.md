# 001 — Site vitrine

## Ce qui existe
- Accueil : promesse, trois services, preuves (chiffres), appel au contact.
- Services : une carte par service.
- Blog : liste des articles et page d'article (`src/content.ts`).
- Contact : formulaire envoyé par email (Resend) quand `RESEND_API_KEY` et `CONTACT_TO` sont posés ;
  sinon, un lien email.
- Référencement : titre et description par page, `robots.txt`.

## À faire avec la personne
1. Remplacer les textes de `src/content.ts` par ceux de son activité (nom, promesse, services).
2. Ajouter ses images dans `public/` avec un texte alternatif.
3. Relier l'envoi d'emails (variable `RESEND_API_KEY`, `CONTACT_TO`) dans la console Pono.
4. Relier le compteur de visites : la balise est dans `PONO_ANALYTICS_SCRIPT` sur le serveur Pono.

## Critères d'acceptation
- Chaque page a un titre et une description propres.
- Le formulaire refuse un email invalide et dit clairement quand le message est parti.
- La page d'accueil s'affiche correctement sur un téléphone.
