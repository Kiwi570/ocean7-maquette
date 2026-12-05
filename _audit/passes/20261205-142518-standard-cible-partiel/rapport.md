# Rapport d’audit

Projet : `ocean7-maquette` · 05/12/2026 15:29:28 · 4 min · 2 page(s) · audit standard ciblé sur /,/hotes-avis (étapes : ouverture, films, mouvement, parcours)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261205-142518-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), films d’ouverture (4), films de transition (4), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens profonds (9), liens vers la page en cours (2), changements de hauteur (1), mouvement (4), effets du plan (20), souris immobile (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261205-133444-standard | standard | toutes | toutes | 91 | 27 | 1 | échecs |
| 20261205-135444-standard | standard | toutes | toutes | 8 | 18 | 1 | échecs |
| 20261205-141407-standard-cible-partiel | standard | /,/hotes-avis | fichiers, mesures | 1 | 8 | 0 | échecs |
| 20261205-141511-standard-cible-partiel | standard | / | fichiers, mesures | 0 | 3 | 0 | complet |
| 20261205-141543-complet-partiel | complet | toutes | mesures, ecran | 3 | 16 | 0 | échecs |
| 20261205-142203-complet-cible-partiel | complet | /,/appartement,/hotes-avis | fichiers, mesures | 0 | 10 | 0 | complet |
| **20261205-142518-standard-cible-partiel** (celle-ci) | standard | /,/hotes-avis | ouverture, films, mouvement, parcours | 0 | 1 | 0 | complet |

## Échecs

Aucun.

## À regarder

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/appartement` — à 67 ms (différence 26 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /, /hotes-avis.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2887 ms depuis le premier octet
- Ouverture /hotes-avis (1366×768) : 2864 ms depuis le premier octet
- Ouverture / (390×844) : 2877 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /hotes-avis (390×844) : 2836 ms depuis le premier octet
- film de l'ouverture /hotes-avis 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Changements de hauteur /hotes-avis : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- mouvement / 1366×768 : 10 section(s) sur 10 bougent au défilement
- mouvement /hotes-avis 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 10 section(s) sur 10 bougent au défilement
- mouvement /hotes-avis 390×844 : 5 section(s) sur 5 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
