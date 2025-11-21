#!/bin/bash

HOST="test.metheresort.it"
USER="metheres"
PASS="39O@:ql58ZAxRs"
LOCAL_DIR="test.metheresort.it/"  # La tua cartella locale
REMOTE_DIR="/"  # Il percorso remoto

# Escludi determinati file e cartelle
EXCLUDE="--exclude-glob .git/* --exclude-glob .docker/* --exclude-glob .env --exclude-glob *.log --exclude-glob *.tmp --exclude-glob node_modules/* --exclude-glob vendor/*"

echo "📡 Sync automatico avviato..."
echo "Locale:  $LOCAL_DIR"
echo "Remoto:  $REMOTE_DIR"
echo "Server:  $HOST"
echo "" 

while true; do
    echo "$(date '+%Y-%m-%d %H:%M:%S') | Avvio sincronizzazione..."
    
    # Sincronizzazione con lftp, applicando le esclusioni e disabilitando la creazione di symlink
    lftp -u $USER,$PASS $HOST -e "
    set ftp:ssl-allow no;  # Disabilita SSL se il certificato non è valido
    mirror --reverse --verbose --no-symlinks $LOCAL_DIR $REMOTE_DIR \
    --exclude-glob node_modules/* \
    --exclude-glob vendor/* \
    --exclude-glob .git/* \
    --exclude-glob .idea/* \
    --exclude-glob .vscode/* \
    --exclude-glob *.log \
    --exclude-glob *.tmp;  # Esclude file e cartelle non necessari
    bye
    "
    
    echo "$(date '+%Y-%m-%d %H:%M:%S') | Sync completato"
    sleep 5  # Attende 5 secondi prima di sincronizzare nuovamente
done