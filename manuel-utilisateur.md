# Manuel utilisateur — EPS Suivi course d'orientation 4ème

> Guide d'utilisation et d'ergonomie de l'application `CO.html`. Pour le détail des règles métier (barèmes, points, règles des parcours), voir `specifications-fonctionnelles.md`.

## 1. Démarrage

- Ouvrir le fichier `CO.html` dans un navigateur (ordinateur ou tablette/iPad). Aucune installation n'est nécessaire.
- L'application fonctionne hors connexion : les données restent sur l'appareil utilisé. Pensez à **exporter une sauvegarde régulièrement** (bouton « 💾 Exporter sauvegarde » en haut de l'écran).

## 2. Navigation générale

- Les **onglets horizontaux** s'empilent sur plusieurs niveaux :
  1. Niveau 1 : Général / chaque classe / Cartes du parc / Barème.
  2. Niveau 2 (dans une classe) : Séance 1 / Séance 2 / Séance 3.
  3. Niveau 3 (dans une séance) : Présence / situations d'apprentissage / Récapitulatif.
- Cliquer sur le titre d'un onglet affiche son contenu ; les barres d'onglets restent visibles en haut de l'écran pendant le défilement.
- Dans les tableaux, les deux premières colonnes (numéro et groupe) restent visibles sur le côté pendant le défilement horizontal, et la ligne d'en-tête reste visible en haut pendant le défilement vertical — utile pour les tableaux à nombreuses colonnes (balises).
- Cliquer sur une ligne d'un tableau la met en surbrillance (pour la repérer facilement sur le terrain), sans déclencher d'action.

## 3. Importer les élèves (onglet Général)

1. Cliquer sur « 🌐 Charger automatiquement depuis le Google Sheet » (nécessite une connexion internet et le partage du fichier source en lecture).
2. Seuls les élèves de niveau 4ème (classes 4e1 à 4e4) sont importés et répartis automatiquement dans leur onglet de classe.
3. En cas d'échec (hors connexion, restriction Google) : utiliser « 📁 importer un fichier .csv exporté du collège » avec les colonnes Nom / Prénom / Classe (ou Niveau).
4. Un message de confirmation indique le nombre d'élèves importés par classe.

## 4. Préparer une séance

1. Aller dans l'onglet de la classe, puis choisir Séance 1, 2 ou 3.
2. Renseigner/modifier la **date** de la séance.
3. Aller dans le sous-onglet **🏃 Présence** : cliquer sur chaque élève pour faire défiler son statut présent → absent → dispensé → présent.

## 5. Constituer les binômes

Dans le sous-onglet de chaque situation d'apprentissage :
- Cliquer sur « 🎲 Binômes au hasard (présents) » pour générer automatiquement les groupes parmi les élèves présents (un trio est créé si le nombre est impair).
  - ⚠️ Si des données de suivi existent déjà pour cette situation, une confirmation est demandée car elles seront réinitialisées.
- Pour composer les groupes soi-même : cliquer sur un premier élève non assigné, puis sur un second pour former un binôme. Pour ajouter un 3ème élève à un groupe déjà formé : sélectionner l'élève puis cliquer sur le groupe cible (« ➕ ajouter ici »).
- Pour retirer un élève d'un groupe : cliquer sur le ✕ à côté de son nom. Pour supprimer tout un groupe : cliquer sur 🗑.
- Les groupes saisis manuellement pour une situation sont automatiquement repris pour la situation suivante de la même séance (sauf si celle-ci a déjà été modifiée à la main).

## 6. Suivre une situation pendant la séance

### Suivi parcours
- Cliquer sur la flèche de sens (→/←) pour l'inverser.
- Cliquer sur une case de balise pour faire défiler son état : — → ✔ (bonne balise, bon placement) → ⚠ (trouvée, mal placée) → ✘ (non trouvée) → —.
- La note se calcule seule ; pour la modifier, utiliser le menu déroulant de la colonne Note.

### Parcours Étoile
- Cliquer sur « Départ » pour lancer le chrono du binôme (ou « 🏁 Départ commun » en haut de la colonne Départ pour tous les lancer en même temps).
- Saisir le parcours prévu (numéros de balises séparés par des virgules) dans la case « Parcours prévu », ou corriger le numéro affiché dans une case balise via le bouton ✏️.
- Cliquer sur une case de balise pour faire défiler : — → ◯ (en cours, pointage même hors ordre) → ✔ (validée, temps affiché) → ✘ (non validée) → —.
- Le temps par balise s'affiche en vert (dans les délais), orange (plus de 5 min) ou rouge (hors délai), et le temps total en vert/rouge selon le respect du temps maximum de la séance.

### Parcours Papillon
- Chaque binôme a 2 colonnes de parcours (+ un 3ème optionnel ajoutable via « ➕ Parcours optionnel »).
- Choisir le numéro du parcours dans le menu déroulant « N° ? » de chaque colonne si besoin.
- Cliquer sur « Départ » puis « Fin » pour chronométrer chaque parcours indépendamment (ou « 🏁 Départ commun » pour lancer tous les départs de tous les parcours en même temps).
- Cliquer sur une balise pour la marquer trouvée/non trouvée ; corriger son numéro via ✏️ si besoin (balise cassée, déplacée).
- Le bouton 🔄 relance le chrono d'un parcours en conservant l'essai précédent dans un historique affiché sous la ligne.

### Course aux scores
- Cliquer sur le nom du parcours (Parilly Sud / La Balme) pour l'inverser si besoin.
- Cliquer sur « Départ » puis « Fin » pour chronométrer.
- Saisir le nombre de balises trouvées pour chaque couleur (Bleu, Rouge, Rose, Vert) ; appuyer sur **Entrée** passe automatiquement au champ suivant pour une saisie rapide au clavier.

### Modifier une note manuellement
- Dans toutes les situations, le menu déroulant de la colonne Note permet de remplacer la note suggérée par une note choisie à la main (TB, S, F, I ou « / »). Une note modifiée manuellement apparaît **soulignée**.

## 7. Récapitulatif de séance

- Sous-onglet **📊 Récap** : vue d'ensemble, élèves triés par ordre alphabétique, avec toutes les notes de la séance.
- Cliquer sur TB / S / F / I pour noter le comportement de chaque élève (re-cliquer sur la même valeur la désélectionne).
- Saisir librement une observation par élève dans la dernière colonne.
- « 📊 Export Excel (CSV) » télécharge le tableau au format tableur.
- « 🖨️ Imprimer / Export PDF » ouvre la boîte d'impression du navigateur avec un tableau mis en page pour le papier (choisir « Enregistrer en PDF » comme imprimante si besoin d'un fichier).

## 8. Cartes du parc et Barème

- Onglet **🗺️ Cartes du parc** : bouton « 📷 Ajouter une carte » pour importer une photo ou un PDF ; flèches ⬆️⬇️ pour réordonner, ✕ pour supprimer. Clic sur une image pour l'agrandir en plein écran (touche Échap ou ✕ pour fermer) ; clic sur un PDF pour l'ouvrir dans un nouvel onglet.
- Onglet **📐 Barème** : un sous-onglet par séance ; même principe d'ajout de photo/PDF. Ce barème est commun à toutes les classes.

## 9. Sauvegarder et synchroniser ses données

### Sauvegarde manuelle (toujours disponible)
- « 💾 Exporter sauvegarde » : télécharge un fichier `.json` daté contenant toutes les données.
- « 📂 Importer sauvegarde » : recharge un fichier `.json` précédemment exporté (utile pour changer d'appareil ou restaurer après un incident).

### Synchronisation automatique entre appareils (optionnelle)
1. Cliquer sur « 🔄 Synchronisation GitHub ».
2. Renseigner le jeton d'accès GitHub, le nom du compte propriétaire du dépôt, le nom du dépôt et la branche (par défaut `main`).
3. Cliquer sur « 💾 Enregistrer et synchroniser ».
4. Une fois activée, toute modification se synchronise automatiquement entre les appareils configurés avec le même dépôt, visible via le pictogramme d'état en haut de l'écran (✅ synchronisé, ⏳ en cours, ⚠️ erreur).
5. « Désactiver la synchronisation » coupe la synchronisation sur l'appareil courant sans supprimer les données locales.
- En cas de message de conflit (données modifiées simultanément sur deux appareils), recharger complètement la page avant de ressaisir la modification.

## 10. Réinitialiser l'application

- Bouton « 🗑️ Réinitialiser » (en haut, en rouge) : supprime **définitivement** toutes les données de l'appareil après confirmation. Exporter une sauvegarde avant si les données doivent être conservées.

## 11. Utilisation sur tablette / terrain

- La mise en page s'adapte à l'écran (ordinateur ou tablette) : les tableaux et colonnes se resserrent pour limiter le besoin de défiler.
- Les écrans tactiles fonctionnent avec les mêmes clics/appuis que décrits ci-dessus.
- En l'absence de réseau, toute la saisie fonctionne normalement (stockage local) ; la synchronisation GitHub et l'import Google Sheet nécessitent une connexion internet.

## Installer l'application (PWA)

L'application peut s'installer comme une vraie application sur tablette Android, téléphone et ordinateur, puis fonctionner **hors connexion** (utile sur le terrain).

Prérequis : ouvrir l'application une première fois depuis son adresse **https** (par ex. GitHub Pages). L'installation n'est pas possible en ouvrant le fichier directement (file://).

- **Android (Chrome / Samsung Internet)** : menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- **Ordinateur (Chrome / Edge)** : icône d'installation à droite de la barre d'adresse → « Installer ».
- **iPhone / iPad (Safari)** : Partager → « Sur l'écran d'accueil ».

Une fois installée, l'application s'ouvre en plein écran avec son icône. Les données restent enregistrées sur l'appareil : pensez à utiliser la sauvegarde JSON régulièrement.

### Préparer le hors connexion

1. Avec du réseau, ouvrir https://epscrozier69.github.io/CO/ et attendre quelques secondes.
2. Fermer puis rouvrir l'application (toujours avec du réseau).
3. Vérifier : activer le mode avion et ouvrir l'application depuis son icône.

Faire cette vérification avant le premier cours sur le terrain. Les données restent propres à l'adresse et au navigateur utilisés : un fichier `CO.html` ouvert directement ne partage pas les données de l'application installée (passer par la sauvegarde JSON). Effacer les données du navigateur efface aussi les données et le mode hors ligne.
