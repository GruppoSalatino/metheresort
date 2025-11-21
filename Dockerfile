# Usa l'immagine di Ubuntu come base
FROM ubuntu:latest

# Installa lftp
RUN apt-get update && apt-get install -y lftp

# Crea la cartella di lavoro nel container
WORKDIR /sync

# Aggiungi lo script di sincronizzazione (opzionale)
COPY sync.sh /sync.sh
RUN chmod +x /sync.sh

# Esegui lo script di sincronizzazione (puoi anche fare in modo che venga eseguito periodicamente)
CMD ["/sync.sh"]
