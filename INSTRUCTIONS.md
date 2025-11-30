# Instructions d'utilisation

## Modifications effectuées

✅ **1. Compteur de vues supprimé** - Le compteur "183" en haut à droite a été retiré

✅ **2. Nom de la musique changé** - "you are gaay" → "gfdjiohjfdiogjfdio"

✅ **3. Texte de révélation modifié** - "Нажмите или ты гей" → "clique ou je t'encule"
   - L'écran de révélation s'affiche maintenant à chaque visite (plus de localStorage)

✅ **4. Fichiers multimédias organisés** - Tous les fichiers sont dans `src/` :
   - `src/img/` - Images (banner, avatar, covers)
   - `src/audio/` - Fichiers audio (music.flac)
   - `src/video/` - Vidéos (background.mp4)

✅ **5. Configuration en temps réel** - Fichier `config.json` pour modifier :
   - Liens Discord
   - Embed Spotify
   - Nom d'utilisateur
   - Titre de page
   - Description

✅ **6. Bot Discord intégré** - Récupère automatiquement :
   - Nom d'affichage
   - Photo de profil
   - Tag serveur (discriminator)
   - Statut (En ligne, Inactif, Ne pas déranger, Hors ligne)
   - Bio
   - Mise à jour toutes les 30 secondes

## Structure des fichiers

```
FakeCrime/
├── index.html          # Page principale
├── styles.css          # Styles
├── script.js           # JavaScript
├── config.json         # Configuration des liens (modifiable)
├── config-bot.json     # Configuration du bot Discord (à remplir)
├── server.js           # Serveur Node.js pour le bot Discord
├── package.json        # Dépendances Node.js
├── src/
│   ├── img/            # Images
│   ├── audio/          # Fichiers audio
│   └── video/          # Vidéos
└── README-BOT.md       # Instructions pour le bot
```

## Configuration

### 1. Fichier config.json

Modifiez ce fichier pour changer les liens en temps réel :

```json
{
  "discord": {
    "link": "https://discord.com/channels/@me/1222708972054642698"
  },
  "spotify": {
    "embed": "https://open.spotify.com/embed/track/0rozL9CtHjmm1QlF3Qr89S"
  },
  "username": "ToDrift91",
  "pageTitle": "N0T1M€'ᴸᴬᴾ",
  "description": "Are You gay ?"
}
```

### 2. Bot Discord (optionnel)

Si vous voulez utiliser le bot Discord :

1. Installez Node.js
2. Exécutez `npm install`
3. Configurez `config-bot.json` avec votre token Discord
4. Démarrez le serveur avec `npm start`
5. Le site chargera automatiquement les données Discord depuis `http://localhost:3000`

## Utilisation

1. Ouvrez `index.html` dans un navigateur
2. Cliquez sur "clique ou je t'encule" pour révéler le contenu
3. La musique démarre automatiquement
4. Les données Discord se chargent si le serveur est actif

## Notes importantes

- Les fichiers multimédias doivent être dans `src/img/`, `src/audio/`, `src/video/`
- Le bot Discord nécessite que l'utilisateur soit sur un serveur commun avec le bot
- Le serveur Node.js doit être actif pour que les données Discord fonctionnent
- L'écran de révélation s'affiche à chaque visite (pas de mémorisation)

