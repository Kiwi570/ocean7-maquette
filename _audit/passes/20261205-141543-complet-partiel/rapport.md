# Rapport d’audit

Projet : `ocean7-maquette` · 05/12/2026 15:21:45 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261205-141543-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **16**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261205-133444-standard | standard | toutes | toutes | 91 | 27 | 1 | échecs |
| 20261205-135444-standard | standard | toutes | toutes | 8 | 18 | 1 | échecs |
| 20261205-141407-standard-cible-partiel | standard | /,/hotes-avis | fichiers, mesures | 1 | 8 | 0 | échecs |
| 20261205-141511-standard-cible-partiel | standard | / | fichiers, mesures | 0 | 3 | 0 | complet |
| **20261205-141543-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 3 | 16 | 0 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/appartement` — div.ruban24:nth-of-type(2) > div.ruban24-bandes:nth-of-type(1) > span.bande.bande--aucun:nth-of-type(1) > b « Avec les hôtes » — avec div.ruban24:nth-of-type(2) > div.ruban24-bandes:nth-of-type(1) > span.bande.bande--25:nth-of-type(2) > b « 25 € » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/hotes-avis` — section#debut > div.po-chiffre-texte:nth-of-type(1) > p.po-bloc.po-info:nth-of-type(4) « Notes de 7 à 10 sur 10 · Booking, Airbnb, Tripadvi » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/hotes-avis` — section#debut > div.po-chiffre-texte:nth-of-type(1) > p.po-bloc.po-actions:nth-of-type(3) > a.bouton « Lire les avis » _(1000×560 sansJs)_

## À regarder

### section sans visuel (15)

- **section sans visuel** — `/` — section#reperes « OCEAN 7 EN QUATRE REPÈRES 27 m² Un studio, et une  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#avis « ILS Y ONT DORMI 28 AVIS, PRESQUE TOUS À 10 Venus d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/appartement` — section#services « SERVICES LES PETITS PLUS, ET LEUR PRIX À demander  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/appartement` — section#fin « DÈS 90 € LA NUIT Taxe de séjour comprise, ménage e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/biarritz-acces` — section#stationner « STATIONNER OÙ LAISSER LA VOITURE Arrêt minute deva » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/biarritz-acces` — section#se-deplacer « SE DÉPLACER SANS VOITURE, SANS SOUCI À PIED Tout B » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/biarritz-acces` — section#fin « LE 7E ÉTAGE VOUS ATTEND Arrivée autonome dès 15 h, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hotes-avis` — section#hotes « QUI SOMMES-NOUS ? UN GÉOGRAPHE ET UNE ARTISTE PEIN » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hotes-avis` — section#avis « LES AVIS CE QU'ILS RETIENNENT Avis résumés : les t » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hotes-avis` — section#themes « CE QUI REVIENT QUATRE MOTS, ENCORE ET ENCORE L'EMP » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/hotes-avis` — section#fin « À VOTRE TOUR Christian et Luda répondent en frança » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/reserver` — section#tarifs « TARIFS PAR NUIT CINQ SAISONS, DEUX TARIFS SAISON 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/reserver` — section#demande « DEMANDE DE SÉJOUR VOS DATES, VOS OPTIONS Formulair » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/reserver` — section#faq « QUESTIONS PRATIQUES AVANT DE VENIR À quelle heure  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/reserver` — section#contact « CONTACT UNE QUESTION ? FRANÇAIS, ANGLAIS 07 87 61  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/hotes-avis` — section#debut > div.po-chiffre-texte:nth-of-type(1) > p.po-bloc.po-info:nth-of-type(4) « Notes de 7 à 10 sur 10 · Booking, Airbnb, Tripadvi » _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /appartement : aucune section épinglée ou plein écran.
- Tient dans l'écran /biarritz-acces : aucune section épinglée ou plein écran.
- Tient dans l'écran /hotes-avis : aucune section épinglée ou plein écran.
- Tient dans l'écran /reserver : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/appartement,/hotes-avis --seulement=fichiers,mesures
```
