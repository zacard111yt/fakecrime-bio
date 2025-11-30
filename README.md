# FakeCrime Bio - Clone

Site web imitant fakecrime.bio avec système de révélation et lecteur audio automatique.

## Fonctionnalités

- ✅ Écran de révélation avec clic pour accéder au contenu
- ✅ Musique qui démarre automatiquement après révélation
- ✅ Vidéo de fond avec effet de flou
- ✅ Lecteur audio personnalisé avec contrôles
- ✅ Design moderne avec effets de glassmorphism
- ✅ Responsive design
- ✅ Animation d'entrée de page

## Fichiers nécessaires

Pour que le site fonctionne complètement, vous devez ajouter :

1. **background.mp4** - Vidéo de fond (format MP4 recommandé)
2. **music.flac** ou **music.wav** - Fichier audio principal (formats lossless recommandés)

### Formats audio supportés

Le lecteur supporte plusieurs formats, par ordre de priorité :
- **FLAC** (recommandé - qualité lossless avec compression)
- **WAV** (qualité lossless maximale, non compressé)
- MP3 (fallback - compression avec perte)
- OGG (fallback - alternative)

## Installation

1. Placez vos fichiers `background.mp4` et `music.flac` (ou `music.wav`) dans le dossier racine
2. Ouvrez `index.html` dans un navigateur web
3. Cliquez sur l'écran de révélation pour accéder au contenu

## Personnalisation

### Remplacer les liens

Consultez le fichier `LIENS_CLIQUABLES.md` pour la liste complète des liens à remplacer.

### Modifier les couleurs

Éditez les variables CSS dans `styles.css` (section `:root`) :
- `--theme-color` : Couleur principale
- `--icon-color` : Couleur des icônes
- `--primary-text-color` : Couleur du texte principal
- `--secondary-text-color` : Couleur du texte secondaire
- `--background-color` : Couleur de fond

### Modifier le texte de révélation

Dans `index.html`, cherchez :
```html
<div class="reveal-text">Нажмите или ты гей</div>
```

## Compatibilité

- ✅ Chrome/Edge (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Mobile (iOS/Android)

## Notes

- La musique démarre automatiquement après le clic sur l'écran de révélation
- L'état de révélation est sauvegardé dans le localStorage du navigateur
- Le volume par défaut est réglé à 10%

