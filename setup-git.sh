#!/bin/bash

# Script pour initialiser Git et préparer le push vers GitHub

echo "🚀 Initialisation de Git..."

# Initialiser Git
git init

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit - FakeCrime Bio Clone"

echo "✅ Git initialisé !"
echo ""
echo "📝 Prochaines étapes :"
echo "1. Créez un dépôt sur GitHub (https://github.com/new)"
echo "2. Exécutez ces commandes (remplacez USERNAME et REPO_NAME) :"
echo ""
echo "   git remote add origin https://github.com/USERNAME/REPO_NAME.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""

