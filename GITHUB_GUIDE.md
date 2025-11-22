# Guide pour ajouter le projet sur GitHub

## Prérequis
1. Installer Git : https://git-scm.com/download/win
2. Créer un compte GitHub : https://github.com

## Étapes pour publier sur GitHub

### 1. Initialiser le dépôt Git (si pas déjà fait)
```bash
cd C:\Users\TEMP\Desktop\activations
git init
```

### 2. Créer un fichier .gitignore (optionnel)
Créez un fichier `.gitignore` pour exclure les fichiers inutiles :
```
.DS_Store
Thumbs.db
*.log
```

### 3. Ajouter les fichiers
```bash
git add .
```

### 4. Faire le premier commit
```bash
git commit -m "Initial commit - Site d'activation Windows"
```

### 5. Créer un nouveau dépôt sur GitHub
1. Allez sur https://github.com
2. Cliquez sur le bouton "+" en haut à droite
3. Sélectionnez "New repository"
4. Donnez un nom (ex: "windows-activation")
5. Ne cochez PAS "Initialize with README"
6. Cliquez sur "Create repository"

### 6. Lier le dépôt local à GitHub
```bash
git remote add origin https://github.com/VOTRE_USERNAME/windows-activation.git
```
(Remplacez VOTRE_USERNAME par votre nom d'utilisateur GitHub)

### 7. Pousser le code sur GitHub
```bash
git branch -M main
git push -u origin main
```

## Alternative : Utiliser GitHub Desktop
Si vous préférez une interface graphique :
1. Téléchargez GitHub Desktop : https://desktop.github.com
2. Connectez-vous avec votre compte GitHub
3. Cliquez sur "File" > "Add Local Repository"
4. Sélectionnez le dossier `activations`
5. Cliquez sur "Publish repository"

## Commandes Git utiles
- `git status` - Voir l'état des fichiers
- `git add .` - Ajouter tous les fichiers modifiés
- `git commit -m "message"` - Enregistrer les modifications
- `git push` - Envoyer les modifications sur GitHub
- `git pull` - Récupérer les modifications depuis GitHub

