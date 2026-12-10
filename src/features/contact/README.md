# Contact

Le formulaire de contact : nom, adresse, message, envoyé par e-mail à la personne du site.

- `domain.ts` : nettoyer la saisie, dire si le message peut partir.
- `server.ts` : `sendContact`, appelé par la page contact.
- Fournisseur d'e-mail : `src/platform/email.ts`, jamais appelé ailleurs.
- Cas d'usage servi : « une visiteuse écrit à l'entreprise depuis le site ».
- Règle : sans les variables d'e-mail posées, la page montre un lien au lieu du formulaire.
