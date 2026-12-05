# Rapport d’audit

Projet : `ocean7-maquette` · 05/12/2026 15:14:55 · 1 min · 2 page(s) · audit standard ciblé sur /,/hotes-avis (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261205-141407-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261205-133444-standard | standard | toutes | toutes | 91 | 27 | 1 | échecs |
| 20261205-135444-standard | standard | toutes | toutes | 8 | 18 | 1 | échecs |
| **20261205-141407-standard-cible-partiel** (celle-ci) | standard | /,/hotes-avis | fichiers, mesures | 1 | 8 | 0 | échecs |

## Échecs

### élément recouvert (1)

- **élément recouvert** — `/` — article#niveau-studio > div.niveau-texte > h3.niveau-titre — par article#niveau-hall > div.niveau-texte > h3.niveau-titre « LE HALL » _(768×1024 normal, 1920×1080 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `reserver.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (6)

- **section sans visuel** — `/` — section#reperes « OCEAN 7 EN QUATRE REPÈRES 27 m² Un studio, et une  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#avis « ILS Y ONT DORMI 28 AVIS, PRESQUE TOUS À 10 Venus d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#hotes « QUI SOMMES-NOUS ? UN GÉOGRAPHE ET UNE ARTISTE PEIN » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#avis « LES AVIS CE QU'ILS RETIENNENT Avis résumés : les t » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#themes « CE QUI REVIENT QUATRE MOTS, ENCORE ET ENCORE L'EMP » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#fin « À VOTRE TOUR Christian et Luda répondent en frança » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/hotes-avis` — section#debut > div.po-chiffre-texte:nth-of-type(1) > p.po-bloc.po-info:nth-of-type(4) « Notes de 7 à 10 sur 10 · Booking, Airbnb, Tripadvi » _(320×568 normal, 320×568 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 37 min de travail pour 90 min de budget, 43 min d’attente de l’utilisateur.
- Journal : « plans, images du site (pas de document Grok : photos du client suffisantes) » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /hotes-avis.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
