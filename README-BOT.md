# Bot Discord - Instructions

## Installation

1. Installez Node.js (version 18 ou supérieure)
2. Installez les dépendances :
```bash
npm install
```

## Configuration

1. Créez un bot Discord sur le [Discord Developer Portal](https://discord.com/developers/applications)
2. Créez une application et un bot
3. Copiez le token du bot
4. Ouvrez `config-bot.json` et remplacez `VOTRE_TOKEN_DISCORD_ICI` par votre token
5. Assurez-vous que l'ID utilisateur (`userId`) est correct (1279190395883880499)

## Permissions du bot

Le bot a besoin des permissions suivantes :
- **Intents requis** :
  - GUILDS
  - GUILD_PRESENCES
  - GUILD_MEMBERS

Activez ces intents dans le Discord Developer Portal :
1. Allez dans votre application
2. Section "Bot"
3. Activez "PRESENCE INTENT" et "SERVER MEMBERS INTENT"

## Inviter le bot sur un serveur

Le bot doit être présent sur au moins un serveur Discord où l'utilisateur cible est également présent pour pouvoir récupérer ses informations de présence.

1. Générez une URL d'invitation avec les permissions nécessaires
2. Invitez le bot sur un serveur où l'utilisateur est présent

## Démarrage

```bash
npm start
```

Le serveur démarrera sur le port 3000 par défaut.

## API Endpoints

- `GET /api/discord/user` - Récupère les données de l'utilisateur Discord
- `POST /api/discord/refresh` - Force la mise à jour des données

## Mise à jour automatique

Les données Discord sont mises à jour automatiquement :
- Toutes les 30 secondes
- Lors d'un changement de présence détecté

## Notes

- Le bot doit être en ligne pour que l'API fonctionne
- L'utilisateur cible doit être sur au moins un serveur commun avec le bot
- Les données incluent : nom d'affichage, avatar, statut (en ligne/inactif/ne pas déranger/hors ligne), bio

