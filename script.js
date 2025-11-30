// Éléments DOM
const revealScreen = document.getElementById('revealScreen');
const mainContent = document.getElementById('mainContent');
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressContainer = document.getElementById('progressContainer');
const progressFilled = document.getElementById('progressFilled');
const progressIndicator = document.getElementById('progressIndicator');
const currentTimeDisplay = document.getElementById('currentTime');
const totalTimeDisplay = document.getElementById('totalTime');
const volumeBtn = document.getElementById('volumeBtn');
const volumeContainer = document.getElementById('volumeContainer');
const volumeFilled = document.getElementById('volumeFilled');
const volumeIndicator = document.getElementById('volumeIndicator');
const bgVideo = document.getElementById('bgVideo');

// État de la musique
let isPlaying = false;
let wasPlayingBeforeReveal = false;

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Toujours afficher l'écran de révélation à chaque visite
    // Précharger la vidéo et l'audio
    bgVideo.load();
    audioPlayer.load();
    
    // Gestion du clic sur l'écran de révélation
    revealScreen.addEventListener('click', () => {
        revealContent();
    });
    
    // Gestion du lecteur audio
    setupAudioPlayer();
    
    // Charger la configuration
    loadConfig();
});


// Configuration du lecteur audio
function setupAudioPlayer() {
    // Bouton play/pause
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            audioPlayer.pause();
            isPlaying = false;
        } else {
            audioPlayer.play();
            isPlaying = true;
        }
        updatePlayPauseButton();
    });
    
    // Mise à jour du bouton play/pause
    audioPlayer.addEventListener('play', () => {
        isPlaying = true;
        updatePlayPauseButton();
    });
    
    audioPlayer.addEventListener('pause', () => {
        isPlaying = false;
        updatePlayPauseButton();
    });
    
    // Mise à jour de la progression
    audioPlayer.addEventListener('timeupdate', () => {
        updateProgress();
    });
    
    // Mise à jour du temps total
    audioPlayer.addEventListener('loadedmetadata', () => {
        updateTotalTime();
    });
    
    // Gestion de la barre de progression
    progressContainer.addEventListener('click', (e) => {
        const rect = progressContainer.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audioPlayer.currentTime = percent * audioPlayer.duration;
        updateProgress();
    });
    
    // Gestion du volume
    volumeBtn.addEventListener('click', () => {
        if (audioPlayer.volume > 0) {
            audioPlayer.volume = 0;
            volumeFilled.style.width = '0%';
            volumeIndicator.style.left = '0%';
            updateVolumeButton();
        } else {
            audioPlayer.volume = 0.1;
            volumeFilled.style.width = '10%';
            volumeIndicator.style.left = '10%';
            updateVolumeButton();
        }
    });
    
    // Gestion de la barre de volume
    volumeContainer.addEventListener('click', (e) => {
        const rect = volumeContainer.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audioPlayer.volume = Math.max(0, Math.min(1, percent));
        volumeFilled.style.width = (percent * 100) + '%';
        volumeIndicator.style.left = (percent * 100) + '%';
        updateVolumeButton();
    });
    
    // Initialiser le volume à 10%
    audioPlayer.volume = 0.1;
    volumeFilled.style.width = '10%';
    volumeIndicator.style.left = '10%';
}

// Mise à jour du bouton play/pause
function updatePlayPauseButton() {
    if (isPlaying) {
        playPauseBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"></path>
            </svg>
        `;
    } else {
        playPauseBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                <path d="M21.4 9.4a3 3 0 0 1 0 5.2l-12.8 7C6.6 22.7 4 21.3 4 19V5c0-2.3 2.5-3.7 4.6-2.6z"></path>
            </svg>
        `;
    }
}

// Mise à jour de la progression
function updateProgress() {
    if (audioPlayer.duration) {
        const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFilled.style.width = percent + '%';
        progressIndicator.style.left = percent + '%';
        currentTimeDisplay.textContent = formatTime(audioPlayer.currentTime);
    }
}

// Mise à jour du temps total
function updateTotalTime() {
    if (audioPlayer.duration) {
        totalTimeDisplay.textContent = formatTime(audioPlayer.duration);
    }
}

// Formatage du temps
function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Mise à jour du bouton de volume
function updateVolumeButton() {
    if (audioPlayer.volume === 0) {
        volumeBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38.31 2.81.48 4.25.48 1.74 0 3.36-.25 4.81-.7l2.78 2.78 1.27-1.27L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path>
            </svg>
        `;
    } else {
        volumeBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path>
            </svg>
        `;
    }
}

// Gestion du hover sur la barre de progression
progressContainer.addEventListener('mousemove', (e) => {
    const rect = progressContainer.getBoundingClientRect();
    const percent = ((e.clientX - rect.left) / rect.width) * 100;
    progressIndicator.style.left = Math.max(0, Math.min(100, percent)) + '%';
});

progressContainer.addEventListener('mouseleave', () => {
    if (!isPlaying) {
        progressIndicator.style.opacity = '0';
    }
});

progressContainer.addEventListener('mouseenter', () => {
    progressIndicator.style.opacity = '1';
});

// Gestion du hover sur la barre de volume
volumeContainer.addEventListener('mousemove', (e) => {
    const rect = volumeContainer.getBoundingClientRect();
    const percent = ((e.clientX - rect.left) / rect.width) * 100;
    volumeIndicator.style.left = Math.max(0, Math.min(100, percent)) + '%';
});

volumeContainer.addEventListener('mouseleave', () => {
    volumeIndicator.style.opacity = '0';
});

volumeContainer.addEventListener('mouseenter', () => {
    volumeIndicator.style.opacity = '1';
});

// Charger la configuration depuis config.json
async function loadConfig() {
    try {
        const response = await fetch('config.json');
        const config = await response.json();
        
        // Mettre à jour les liens depuis la config
        if (config.discord && config.discord.link) {
            const discordLink = document.getElementById('link-3');
            if (discordLink) {
                discordLink.href = config.discord.link;
            }
        }
        
        if (config.spotify && config.spotify.embed) {
            const spotifyEmbed = document.getElementById('link-4');
            if (spotifyEmbed) {
                spotifyEmbed.src = config.spotify.embed;
            }
        }
        
        if (config.username) {
            const usernameElement = document.querySelector('.username');
            if (usernameElement) {
                usernameElement.textContent = config.username;
            }
        }
        
        if (config.pageTitle) {
            document.title = config.pageTitle;
        }
        
        if (config.description) {
            const metaDescription = document.querySelector('meta[name="description"]');
            if (metaDescription) {
                metaDescription.content = config.description;
            }
        }
    } catch (error) {
        console.log('Erreur lors du chargement de la config:', error);
    }
}

// Fonction pour mettre à jour l'interface Discord
function updateDiscordInterface(data) {
    const discordBox = document.querySelector('.discord-box');
    if (discordBox && data) {
        const avatarPlaceholder = discordBox.querySelector('.discord-avatar-placeholder');
        const discordInfo = discordBox.querySelector('.discord-info');
        const loadingText = discordBox.querySelector('.discord-loading');
        
        if (avatarPlaceholder) {
            avatarPlaceholder.style.backgroundImage = `url(${data.avatar})`;
            avatarPlaceholder.style.backgroundSize = 'cover';
            avatarPlaceholder.style.backgroundPosition = 'center';
            avatarPlaceholder.classList.remove('animate-pulse');
        }
        
        if (discordInfo && loadingText) {
            const tag = data.discriminator ? `#${data.discriminator}` : '';
            const displayName = data.displayName || data.username;
            
            discordInfo.innerHTML = `
                <p class="discord-name">${displayName}${tag}</p>
                <div class="discord-status">
                    <div class="status-indicator" style="background-color: ${data.statusColor}"></div>
                    <p class="discord-status-text">${data.statusText}</p>
                </div>
                ${data.bio ? `<p class="discord-bio">${data.bio}</p>` : ''}
            `;
        }
    }
}

// Charger les données Discord
async function loadDiscordData() {
    try {
        const response = await fetch('http://localhost:27849/api/discord/user');
        const data = await response.json();
        updateDiscordInterface(data);
    } catch (error) {
        console.log('Erreur lors du chargement des données Discord:', error);
        // Si le serveur n'est pas disponible, on garde le placeholder
    }
}

// Connexion WebSocket pour les mises à jour en temps réel
let socket = null;

function connectWebSocket() {
    try {
        socket = io('http://localhost:27849');
        
        socket.on('connect', () => {
            console.log('WebSocket connecté');
        });
        
        socket.on('discord-update', (data) => {
            console.log('Mise à jour Discord reçue via WebSocket');
            updateDiscordInterface(data);
        });
        
        socket.on('disconnect', () => {
            console.log('WebSocket déconnecté');
            // Tentative de reconnexion après 5 secondes
            setTimeout(connectWebSocket, 5000);
        });
        
        socket.on('connect_error', (error) => {
            console.log('Erreur de connexion WebSocket:', error);
            // Fallback sur polling si WebSocket échoue
            setTimeout(() => {
                if (!socket.connected) {
                    setInterval(loadDiscordData, 30000); // Polling toutes les 30s
                }
            }, 10000);
        });
    } catch (error) {
        console.log('Impossible de se connecter au WebSocket:', error);
        // Fallback sur polling
        setInterval(loadDiscordData, 30000);
    }
}

// Charger les données Discord après la révélation
function revealContent() {
    revealScreen.classList.add('hidden');
    mainContent.classList.remove('hidden');
    
    setTimeout(() => {
        mainContent.classList.add('visible');
        // Démarrer la vidéo de fond
        bgVideo.play().catch(err => {
            console.log('Erreur de lecture vidéo:', err);
        });
        
        // Charger les données Discord initiales
        loadDiscordData();
        
        // Se connecter au WebSocket pour les mises à jour en temps réel
        connectWebSocket();
        
        // Démarrer la musique automatiquement
        setTimeout(() => {
            audioPlayer.play().then(() => {
                isPlaying = true;
                updatePlayPauseButton();
            }).catch(err => {
                console.log('Erreur de lecture audio:', err);
                // Si l'autoplay échoue, on attend une interaction utilisateur
                document.addEventListener('click', () => {
                    if (!isPlaying) {
                        audioPlayer.play();
                        isPlaying = true;
                        updatePlayPauseButton();
                    }
                }, { once: true });
            });
        }, 500);
    }, 100);
}

