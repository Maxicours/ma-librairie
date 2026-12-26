# My Library — mise en ligne en 5 étapes

Ton catalogue de films, séries et livres, en page web personnelle (GitHub Pages).
Ta liste reste **dans ton navigateur** : le dépôt GitHub ne contient que le code, jamais tes titres.

## 1. Créer le dépôt
1. Sur github.com : **+ › New repository**.
2. Nom : `my-library`. Visibilité : **Public** (GitHub Pages gratuit l'exige ; il n'y a rien de privé dedans).
3. **Create repository**.

## 2. Envoyer les fichiers
1. Dans le dépôt vide : **uploading an existing file**.
2. Ouvre le dossier décompressé, sélectionne **tous les fichiers** (Ctrl+A) et glisse-les dans la page : `index.html`, `manifest.webmanifest`, `sw.js` et les 4 images `.png`. Il n'y a plus de sous-dossier.
   (`index.html` doit être à la racine du dépôt.)
3. **Commit changes**.

## 3. Activer GitHub Pages
1. **Settings › Pages**.
2. *Source* : **Deploy from a branch**. *Branch* : **main**, dossier **/ (root)**. **Save**.
3. Après 1 à 2 minutes, l'adresse apparaît : `https://TON-PSEUDO.github.io/my-library/`

## 4. Ajouter ta clé TMDB (affiches et infos des films/séries)
1. Compte gratuit sur themoviedb.org, puis **Paramètres › API** : demande une clé (usage personnel).
2. Dans l'appli : **Paramètres › TMDB** : colle la clé. Elle reste dans ton navigateur (jamais sur GitHub).
3. À refaire sur chaque appareil (téléphone, ordinateur) tant que la synchronisation n'est pas en place.

## 4 bis. Clé RAWG (jeux vidéo, facultatif)
1. Compte gratuit sur rawg.io/apidocs, puis **Get API Key**.
2. Dans l'appli : **Paramètres › Recherche de jeux vidéo (RAWG)** : colle la clé.

## 5. L'installer sur le téléphone
- **iPhone (Safari)** : bouton Partager › **Sur l'écran d'accueil**.
- **Android (Chrome)** : menu ⋮ › **Installer l'application**.
Elle s'ouvre alors en plein écran, avec son icône, et fonctionne hors connexion.
Sur Android, tu peux aussi **partager** le nom d'un film depuis une autre appli vers My Library : l'écran d'ajout s'ouvre avec la recherche.

## Mettre à jour plus tard
Remplace les fichiers dans le dépôt (**Add file › Upload files**, même nom = remplacé). Si l'ancienne version s'affiche encore, ferme et rouvre l'appli (deux fois si besoin).

## Bon à savoir
- **Où regarder** : dans la fiche d'un film ou d'une série trouvé via TMDB (Belgique, données JustWatch).
- **Scanner un livre** : Ajouter › Livre › Scanner le code-barres (la page doit être en https, c'est le cas sur GitHub Pages).
- **Sauvegarde** : Paramètres › Exporter (Excel ou CSV). À faire de temps en temps tant que la synchronisation n'est pas active : vider les données du navigateur efface la liste.
- Ne mets jamais de mot de passe ni de clé secrète dans ces fichiers.

## Vérifier que tout est en ligne
Ouvre ces adresses (remplace par la tienne) : elles doivent toutes s'afficher, sans erreur 404.
- `.../manifest.webmanifest`
- `.../sw.js`
- `.../icon-192.png` (le popcorn)
