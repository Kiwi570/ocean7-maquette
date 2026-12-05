# Rapport d’audit

Projet : `ocean7-maquette` · 05/12/2026 15:12:13 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261205-135444-standard` · version ?v=1
- Échecs : **8**
- À regarder : **18**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (9), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (20), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261205-133444-standard | standard | toutes | toutes | 91 | 27 | 1 | échecs |
| **20261205-135444-standard** (celle-ci) | standard | toutes | toutes | 8 | 18 | 1 | échecs |

## Échecs

### texte sous 12 px (4)

- **texte sous 12 px** — `/` — div.asc:nth-of-type(3) > div.asc-boutons:nth-of-type(2) > button.asc-bouton:nth-of-type(1) > span.asc-nom:nth-of-type(2) « STUDIO » — 11.5 px _(768×1024 normal)_
- **texte sous 12 px** — `/` — div.asc:nth-of-type(3) > div.asc-boutons:nth-of-type(2) > button.asc-bouton:nth-of-type(2) > span.asc-nom:nth-of-type(2) « HALL » — 11.5 px _(768×1024 normal)_
- **texte sous 12 px** — `/` — div.asc:nth-of-type(3) > div.asc-boutons:nth-of-type(2) > button.asc-bouton:nth-of-type(3) > span.asc-nom:nth-of-type(2) « PISCINE » — 11.5 px _(768×1024 normal)_
- **texte sous 12 px** — `/` — div.asc:nth-of-type(3) > div.asc-boutons:nth-of-type(2) > button.asc-bouton:nth-of-type(4) > span.asc-nom:nth-of-type(2) « PLAGE » — 11.5 px _(768×1024 normal)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/` — article#niveau-studio > div.niveau-texte > a.lien-fleche « Voir l'appartement » — 167 × 40 px _(768×1024 normal)_

### élément recouvert (1)

- **élément recouvert** — `/` — article#niveau-studio > div.niveau-texte > h3.niveau-titre « Le studio » — par section#reperes « OCEAN 7 EN QUATRE REPÈRES 27 m² Un studio, et une  » _(1920×1080 normal)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/hotes-avis` — section#debut > div.po-chiffre-texte:nth-of-type(1) > p.surtitre.po-surtitre:nth-of-type(1) « HÔTES & AVIS » — avec span.po-ligne > span > span.grand-chiffre > span.grand-chiffre-n « 28 » _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/hotes-avis` — section#debut > div.po-chiffre-texte:nth-of-type(1) > p.surtitre.po-surtitre:nth-of-type(1) « HÔTES & AVIS » — avec div.po-chiffre-texte:nth-of-type(1) > h1.po-titre.po-titre--chiffre > span.po-ligne > span « 28 AVIS, ET DEUX HÔTES » _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `reserver.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (15)

- **section sans visuel** — `/` — section#reperes « OCEAN 7 EN QUATRE REPÈRES 27 m² Un studio, et une  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#avis « ILS Y ONT DORMI 28 AVIS, PRESQUE TOUS À 10 Venus d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/appartement` — section#services « SERVICES LES PETITS PLUS, ET LEUR PRIX À demander  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/appartement` — section#fin « DÈS 90 € LA NUIT Taxe de séjour comprise, ménage e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/biarritz-acces` — section#stationner « STATIONNER OÙ LAISSER LA VOITURE Arrêt minute deva » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/biarritz-acces` — section#se-deplacer « SE DÉPLACER SANS VOITURE, SANS SOUCI À PIED Tout B » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/biarritz-acces` — section#fin « LE 7E ÉTAGE VOUS ATTEND Arrivée autonome dès 15 h, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#hotes « QUI SOMMES-NOUS ? UN GÉOGRAPHE ET UNE ARTISTE PEIN » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#avis « LES AVIS CE QU'ILS RETIENNENT Avis résumés : les t » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#themes « CE QUI REVIENT QUATRE MOTS, ENCORE ET ENCORE L'EMP » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/hotes-avis` — section#fin « À VOTRE TOUR Christian et Luda répondent en frança » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/reserver` — section#tarifs « TARIFS PAR NUIT CINQ SAISONS, DEUX TARIFS SAISON 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/reserver` — section#demande « DEMANDE DE SÉJOUR VOS DATES, VOS OPTIONS Formulair » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/reserver` — section#faq « QUESTIONS PRATIQUES AVANT DE VENIR À quelle heure  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/reserver` — section#contact « CONTACT UNE QUESTION ? FRANÇAIS, ANGLAIS 07 87 61  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/appartement` — à 67 ms (différence 26 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/biarritz-acces` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-biarritz-acces-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 37 min de travail pour 90 min de budget, 43 min d’attente de l’utilisateur.
- Journal : « plans, images du site (pas de document Grok : photos du client suffisantes) » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /appartement, /biarritz-acces, /hotes-avis, /reserver.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2903 ms depuis le premier octet
- Ouverture /appartement (1366×768) : 2847 ms depuis le premier octet
- Ouverture /biarritz-acces (1366×768) : 2808 ms depuis le premier octet
- Ouverture /hotes-avis (1366×768) : 2793 ms depuis le premier octet
- Ouverture /reserver (1366×768) : 2863 ms depuis le premier octet
- Ouverture / (390×844) : 2898 ms depuis le premier octet
- Ouverture /appartement (390×844) : 2893 ms depuis le premier octet
- film de l'ouverture /appartement 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /biarritz-acces (390×844) : 2896 ms depuis le premier octet
- Ouverture /hotes-avis (390×844) : 2830 ms depuis le premier octet
- Ouverture /reserver (390×844) : 2859 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /biarritz-acces 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /hotes-avis 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 438 images d’intro, 16 de voile et 136 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /hotes-avis : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /appartement : aucune section épinglée ou plein écran.
- Tient dans l'écran /biarritz-acces : aucune section épinglée ou plein écran.
- Tient dans l'écran /hotes-avis : aucune section épinglée ou plein écran.
- Tient dans l'écran /reserver : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 379, tâche la plus longue 0 ms
- Fluidité /appartement 1366×768 (molette) : 0 % d'images lentes sur 378, tâche la plus longue 0 ms
- Fluidité /biarritz-acces 1366×768 (molette) : 0 % d'images lentes sur 272, tâche la plus longue 0 ms
- Fluidité /hotes-avis 1366×768 (molette) : 0 % d'images lentes sur 238, tâche la plus longue 0 ms
- Fluidité /reserver 1366×768 (molette) : 0 % d'images lentes sur 288, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1434, tâche la plus longue 0 ms
- Fluidité /appartement 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /biarritz-acces 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /hotes-avis 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /reserver 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- mouvement / 1366×768 : 10 section(s) sur 10 bougent au défilement
- mouvement /appartement 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /biarritz-acces 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /hotes-avis 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /reserver 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 10 section(s) sur 10 bougent au défilement
- mouvement /appartement 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /biarritz-acces 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /hotes-avis 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /reserver 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /appartement : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /biarritz-acces : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /hotes-avis : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /reserver : 0.28 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/hotes-avis --seulement=fichiers,mesures
```
