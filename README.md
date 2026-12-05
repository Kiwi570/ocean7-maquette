# OCEAN 7 · maquette

Maquette du futur site d'OCEAN 7, studio-appartement avec terrasse au 7e étage de la résidence Victoria Surf, à Biarritz.
Adresse de la maquette : https://ocean7-maquette.vercel.app

- Direction « Plage aux pieds » : blanc d'écume, bleu Atlantique, jaune des tentes de plage ; titres en capitales serrées (Big Shoulders Display), texte en Figtree.
- Le moment de l'accueil, « Appuyez sur 7 » : une coupe dessinée de la résidence et quatre boutons d'étage (7, hall, piscine, −1) ; la cabine glisse d'un niveau à l'autre et chaque arrêt montre ce qui s'y trouve vraiment.
- Pages : accueil, L'appartement, Biarritz & accès, Hôtes & avis, Réserver & contact, 404.
- Site statique (HTML, CSS, JavaScript) prêt pour Vercel, sans étape de construction. Les pages sont générées depuis `donnees/` par `node outils/generer.mjs` ; ne jamais modifier les pages `.html` à la main.

## À fournir par le client

| Élément | État | Où |
|---|---|---|
| Mentions légales : éditeur, adresse, SIRET ou équivalent, directeur de la publication | à compléter | pied de page |
| Hébergeur : Vercel Inc. (adresse à vérifier sur le site de Vercel au moment de la mise en ligne) | à compléter | pied de page |
| Politique de confidentialité (RGPD) | à compléter | pied de page, formulaire de demande |
| Lien exact de la réservation Elloha d'OCEAN 7 (le site actuel pointe vers reservation.elloha.com/Result/GetDetail, paramètres à reprendre) | à vérifier | page Réserver |
| Dates de chaque saison tarifaire (basse, moyenne, vacances, haute, très haute) | absentes du site | accueil (tarifs), page Réserver |
| Unité des tarifs : la maquette les présente « par nuit », d'après le tableau en image de la page Tarifs | à confirmer | accueil, page Réserver |
| Textes intégraux des 28 avis : la maquette les résume en une phrase, sans guillemets | à reprendre | page Hôtes & avis, accueil |
| Prix du parking de la Grande Plage : 25 € / 24 h (page Accès) ou 19,40 € / 24 h (page Infos) | à trancher : retiré de la maquette | page Biarritz & accès |
| Ménage : « inclus pour les séjours de moins de 14 jours et 2 personnes » (page Appartement) ou « inclus avant l'entrée et au départ » (Conditions) | à trancher : la maquette dit « inclus avant l'arrivée et au départ » | page L'appartement |
| Transfert entre minuit et 4 h : aucun tarif sur le site | la maquette dit « avec les hôtes » | page L'appartement |
| Nombre d'étages de la résidence : la coupe est une illustration | à vérifier si le client le souhaite | accueil |

## Crédits des images

- Toutes les photos viennent du site actuel d'OCEAN 7.
- Photo de la piscine : crédit Victoria Management (indiqué sur le site actuel).
- Photo du coucher de soleil sur la Grande Plage : © emmy_martens, Ville de Biarritz (crédit incrusté dans l'original, recadré dans la maquette : à reporter sur le site final).
- Aucune image générée par intelligence artificielle dans cette version. Si une image générée est ajoutée plus tard, garder la mention « Illustration générée ».
- Dessins (coupe de la résidence, tente de la 404, ondes des distances, arc de la vue) faits en code.
- Logo : vectorisé à partir du JPEG du site actuel ; demander au client son fichier d'origine.

## À retirer à la mise en ligne définitive

- La consigne `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- La demande de séjour simulée (page Réserver) : à relier à la réservation en ligne ou à un envoi réel.
- Les mentions « à compléter » du pied de page, remplacées par les vraies pages.

## Commandes

```
node outils/generer.mjs                 pages
node _biblio/images/partage.mjs         images de partage (outils de la skill)
node _audit/audit.mjs                   audit standard
```
