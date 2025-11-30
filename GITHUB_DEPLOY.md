# Déploiement sur GitHub et VPS

## 1. Upload sur GitHub

### Initialiser Git (si pas déjà fait)

```bash
# Initialiser le dépôt Git
git init

# Ajouter tous les fichiers (node_modules sera ignoré automatiquement)
git add .

# Créer le premier commit
git commit -m "Initial commit - FakeCrime Bio Clone"
```

### Créer un dépôt sur GitHub

1. Allez sur [GitHub.com](https://github.com)
2. Cliquez sur "New repository"
3. Nommez-le (ex: `fakecrime-bio`)
4. Ne cochez PAS "Initialize with README" (on a déjà les fichiers)
5. Cliquez sur "Create repository"

### Connecter et pousser

```bash
# Ajouter le remote GitHub (remplacez USERNAME et REPO_NAME)
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# Ou avec SSH (si vous avez configuré les clés SSH)
# git remote add origin git@github.com:USERNAME/REPO_NAME.git

# Renommer la branche principale en main (si nécessaire)
git branch -M main

# Pousser vers GitHub
git push -u origin main
```

## 2. Récupérer sur le VPS (Debian 12)

### Se connecter au VPS

```bash
ssh user@vps-ip
```

### Installer les dépendances nécessaires

```bash
# Mettre à jour le système
sudo apt update && sudo apt upgrade -y

# Installer Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installer PM2 globalement
sudo npm install -g pm2

# Installer Git (si pas déjà installé)
sudo apt install -y git
```

### Cloner le dépôt

```bash
# Aller dans le dossier où vous voulez cloner (ex: /var/www)
cd /var/www

# Cloner le dépôt (remplacez USERNAME et REPO_NAME)
git clone https://github.com/USERNAME/REPO_NAME.git

# Ou avec SSH
# git clone git@github.com:USERNAME/REPO_NAME.git

# Aller dans le dossier cloné
cd REPO_NAME
```

### Configuration sur le VPS

```bash
# Créer le fichier config-bot.json (copier depuis l'exemple)
cp config-bot.json.example config-bot.json

# Éditer avec votre token Discord
nano config-bot.json
# Collez votre token Discord et l'ID utilisateur

# Installer les dépendances Node.js
npm install

# Créer le dossier logs
mkdir -p logs
```

### Démarrer avec PM2

```bash
# Démarrer l'application
pm2 start ecosystem.config.js

# Sauvegarder la configuration PM2
pm2 save

# Configurer le démarrage automatique au boot
pm2 startup
# Suivez les instructions affichées (généralement une commande sudo à exécuter)
```

### Vérifier le fonctionnement

```bash
# Voir les logs
pm2 logs fakecrime-bio

# Voir le statut
pm2 status

# Voir les informations détaillées
pm2 show fakecrime-bio
```

## 3. Configuration du serveur web (optionnel - pour servir le site)

Si vous voulez servir le site via un serveur web (Nginx/Apache) :

### Avec Nginx

```bash
# Installer Nginx
sudo apt install -y nginx

# Créer la configuration
sudo nano /etc/nginx/sites-available/fakecrime-bio
```

Contenu du fichier de configuration :

```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    root /var/www/REPO_NAME;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # Proxy pour l'API Discord
    location /api/ {
        proxy_pass http://localhost:27849;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # WebSocket pour les mises à jour en temps réel
    location /socket.io/ {
        proxy_pass http://localhost:27849;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

```bash
# Activer le site
sudo ln -s /etc/nginx/sites-available/fakecrime-bio /etc/nginx/sites-enabled/

# Tester la configuration
sudo nginx -t

# Redémarrer Nginx
sudo systemctl restart nginx
```

## 4. Mise à jour depuis GitHub

Quand vous faites des modifications et les poussez sur GitHub :

```bash
# Sur votre machine locale
git add .
git commit -m "Description des modifications"
git push origin main

# Sur le VPS
cd /var/www/REPO_NAME
git pull origin main
npm install  # Si de nouvelles dépendances ont été ajoutées
pm2 restart fakecrime-bio
```

## 5. Sécurité

⚠️ **IMPORTANT** : Ne jamais commiter `config-bot.json` avec le token réel !

- Le fichier `config-bot.json` est déjà dans `.gitignore`
- Utilisez `config-bot.json.example` comme template
- Créez `config-bot.json` manuellement sur le VPS avec votre token

## 6. Ports à ouvrir

Assurez-vous que le port 27849 est ouvert dans votre firewall :

```bash
# Avec UFW
sudo ufw allow 27849/tcp

# Ou avec iptables
sudo iptables -A INPUT -p tcp --dport 27849 -j ACCEPT
```

## Commandes utiles PM2

```bash
# Voir les logs en temps réel
pm2 logs fakecrime-bio

# Redémarrer
pm2 restart fakecrime-bio

# Arrêter
pm2 stop fakecrime-bio

# Supprimer
pm2 delete fakecrime-bio

# Surveiller
pm2 monit
```

