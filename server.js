const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Charger la configuration du bot
let botConfig;
try {
    botConfig = JSON.parse(fs.readFileSync('config-bot.json', 'utf8'));
} catch (error) {
    console.error('Erreur lors du chargement de config-bot.json:', error);
    process.exit(1);
}

// Créer le client Discord
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildMembers
    ]
});

let userData = null;

// Fonction pour générer un delay aléatoire entre 10-15 secondes
// Utilise une API météo + timestamp pour un vrai aléatoire
async function getRandomDelay() {
    try {
        // Récupérer les données météo (pour l'aléatoire)
        const weatherResponse = await fetch('https://api.open-meteo.com/v1/forecast?latitude=48.8566&longitude=2.3522&current_weather=true');
        const weatherData = await weatherResponse.json();
        
        // Utiliser la température + timestamp pour générer un nombre aléatoire
        const timestamp = Date.now();
        const temperature = weatherData.current_weather?.temperature || 15;
        const windSpeed = weatherData.current_weather?.windspeed || 10;
        
        // Combiner pour créer un seed unique
        const seed = (timestamp + temperature * 1000 + windSpeed * 100) % 1000000;
        
        // Générer un delay entre 10 et 15 secondes
        const randomValue = (seed / 1000000) * 5; // 0 à 5
        const delay = 10000 + (randomValue * 1000); // 10000ms à 15000ms
        
        return Math.floor(delay);
    } catch (error) {
        console.log('Erreur API météo, utilisation du timestamp uniquement:', error);
        // Fallback avec timestamp uniquement
        const timestamp = Date.now();
        const seed = timestamp % 1000000;
        const randomValue = (seed / 1000000) * 5;
        return Math.floor(10000 + (randomValue * 1000));
    }
}

// Fonction pour obtenir le statut en français
function getStatusText(status) {
    const statusMap = {
        'online': 'En ligne',
        'idle': 'Inactif',
        'dnd': 'Ne pas déranger',
        'offline': 'Hors ligne',
        'invisible': 'Invisible'
    };
    return statusMap[status] || 'Inconnu';
}

// Fonction pour obtenir la couleur du statut
function getStatusColor(status) {
    const colorMap = {
        'online': '#43b581',
        'idle': '#faa61a',
        'dnd': '#f04747',
        'offline': '#747f8d',
        'invisible': '#747f8d'
    };
    return colorMap[status] || '#747f8d';
}

// Fonction pour récupérer les données utilisateur
async function fetchUserData() {
    try {
        const user = await client.users.fetch(botConfig.userId);
        
        // Récupérer le membre si le bot est dans un serveur avec cet utilisateur
        let member = null;
        let presence = null;
        
        // Chercher dans tous les serveurs
        for (const [guildId, guild] of client.guilds.cache) {
            try {
                member = await guild.members.fetch(botConfig.userId);
                presence = member.presence;
                break;
            } catch (e) {
                // L'utilisateur n'est pas dans ce serveur
                continue;
            }
        }
        
        const status = presence?.status || 'offline';
        const activities = presence?.activities || [];
        
        // Récupérer la bio (about me) - nécessite l'intent User
        const userProfile = await client.users.fetch(botConfig.userId, { force: true });
        
        userData = {
            id: user.id,
            username: user.username,
            discriminator: user.discriminator !== '0' ? user.discriminator : null,
            displayName: member?.displayName || user.username,
            avatar: user.displayAvatarURL({ dynamic: true, size: 256 }),
            status: status,
            statusText: getStatusText(status),
            statusColor: getStatusColor(status),
            bio: userProfile.bio || 'Aucune bio',
            activities: activities.map(activity => ({
                name: activity.name,
                type: activity.type,
                details: activity.details,
                state: activity.state
            }))
        };
        
        return userData;
    } catch (error) {
        console.error('Erreur lors de la récupération des données utilisateur:', error);
        return null;
    }
}

// Fonction pour émettre les données via WebSocket
function emitUserData() {
    if (userData) {
        io.emit('discord-update', userData);
    }
}

// Route pour obtenir les données Discord
app.get('/api/discord/user', async (req, res) => {
    if (!userData) {
        const data = await fetchUserData();
        if (data) {
            return res.json(data);
        }
        return res.status(500).json({ error: 'Impossible de récupérer les données utilisateur' });
    }
    res.json(userData);
});

// Route pour forcer la mise à jour
app.post('/api/discord/refresh', async (req, res) => {
    const data = await fetchUserData();
    if (data) {
        res.json({ success: true, data });
    } else {
        res.status(500).json({ error: 'Impossible de mettre à jour les données' });
    }
});

// Fonction pour mettre à jour avec delay aléatoire
async function scheduleNextUpdate() {
    const delay = await getRandomDelay();
    console.log(`Prochaine mise à jour dans ${delay}ms (${(delay/1000).toFixed(2)}s)`);
    
    setTimeout(async () => {
        await fetchUserData();
        emitUserData(); // Émettre via WebSocket
        scheduleNextUpdate(); // Programmer la prochaine mise à jour
    }, delay);
}

// Démarrer le bot Discord
client.once('ready', async () => {
    console.log(`Bot connecté en tant que ${client.user.tag}`);
    
    // Récupérer les données initiales
    await fetchUserData();
    emitUserData();
    
    // Démarrer le cycle de mise à jour avec delay aléatoire
    scheduleNextUpdate();
});

// Gérer les mises à jour de présence
client.on('presenceUpdate', async (oldPresence, newPresence) => {
    if (newPresence.userId === botConfig.userId) {
        await fetchUserData();
        emitUserData(); // Émettre immédiatement via WebSocket
    }
});

// WebSocket connection
io.on('connection', (socket) => {
    console.log('Client WebSocket connecté');
    
    // Envoyer les données immédiatement à la connexion
    if (userData) {
        socket.emit('discord-update', userData);
    }
    
    socket.on('disconnect', () => {
        console.log('Client WebSocket déconnecté');
    });
});

// Gérer les erreurs
client.on('error', error => {
    console.error('Erreur Discord:', error);
});

// Démarrer le serveur
const PORT = process.env.PORT || 27849;
server.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});

// Se connecter au bot Discord
client.login(botConfig.token).catch(error => {
    console.error('Erreur de connexion au bot Discord:', error);
    process.exit(1);
});

