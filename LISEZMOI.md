# Entre Nous — version en ligne (à distance)

Jeu de couple pour deux joueurs à distance : une salle avec un code, un lien d’invitation, un tirage de cartes synchronisé en direct, deux éditions (Romantique ou Nuit 18+).

## Fichiers
- `index.html`, `style.css`, `app.js` : le jeu
- `firebase-config.js` : TA configuration Firebase (à remplir)
- `database.rules.json` : règles de sécurité de la base

## Installation (10 minutes)
1. Va sur https://console.firebase.google.com et crée un projet.
2. **Build > Realtime Database > Créer une base** (choisis la région la plus proche).
3. Onglet **Règles** : colle le contenu de `database.rules.json` puis **Publier**.
4. **Build > Authentication > Méthode de connexion** : active **Anonyme**.
5. **Paramètres du projet > Tes applications > Web (</>)** : copie la config dans `firebase-config.js`
   (vérifie que `databaseURL` est bien présent).
6. Héberge les fichiers : `firebase deploy --only hosting` (ou Netlify, Vercel, GitHub Pages).
   Un hébergement en HTTPS est nécessaire pour le bouton « Partager » et le presse-papiers.
7. Authentication > Paramètres > **Domaines autorisés** : ajoute ton domaine si ce n’est pas Firebase Hosting.

## Comment jouer
1. Le premier joueur entre son prénom, choisit l’édition et les familles, puis **Créer la salle**.
2. Il envoie le lien (ou le code à 5 caractères) à son partenaire.
3. Dès que le partenaire est là, le créateur lance la partie.
4. À tour de rôle, on tire une carte ; les deux voient la même carte au même moment.
5. **C’est fait**, **Autre carte** et **Pause** sont accessibles aux deux joueurs : chacun peut refuser une carte ou arrêter à tout moment. Des réactions emoji sont envoyées en direct.

## Confidentialité et nettoyage
- Aucune donnée personnelle n’est stockée en dehors du prénom saisi, de l’état de la partie et de l’identifiant anonyme.
- Seuls les deux joueurs d’une salle peuvent y écrire ; il faut connaître le code pour la lire.
- Pense à supprimer de temps en temps les vieilles salles dans la console (nœud `rooms`, champ `createdAt`).

## Modifier les cartes
Ouvre `app.js` : tout est dans l’objet `DATA` (`romantic` et `nuit`).
