# Installation de PM2

## Commandes d'installation

### Sur Debian 12 (VPS)

```bash
# Installer Node.js si ce n'est pas déjà fait
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installer PM2 globalement
sudo npm install -g pm2

# Vérifier l'installation
pm2 --version
```

## Utilisation

### Démarrer l'application avec PM2

```bash
# Démarrer l'application
pm2 start ecosystem.config.js

# Ou démarrer directement
pm2 start server.js --name fakecrime-bio

# Voir les processus
pm2 list

# Voir les logs
pm2 logs fakecrime-bio

# Arrêter l'application
pm2 stop fakecrime-bio

# Redémarrer l'application
pm2 restart fakecrime-bio

# Supprimer l'application de PM2
pm2 delete fakecrime-bio
```

### Configuration au démarrage du système

```bash
# Sauvegarder la configuration actuelle
pm2 save

# Générer le script de démarrage
pm2 startup

# Suivre les instructions affichées (généralement une commande sudo à exécuter)
```

### Commandes utiles

```bash
# Surveiller en temps réel
pm2 monit

# Redémarrer tous les processus
pm2 restart all

# Arrêter tous les processus
pm2 stop all

# Voir les informations détaillées
pm2 show fakecrime-bio
```

## Fichier ecosystem.config.js

Le fichier `ecosystem.config.js` est déjà configuré avec :
- Nom : `fakecrime-bio`
- Script : `server.js`
- Port : `27849`
- Redémarrage automatique
- Limite mémoire : 1GB
- Logs dans `./logs/`

