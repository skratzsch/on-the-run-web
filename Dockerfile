# Verwende das offizielle Node.js LTS Alpine-Image
FROM node:lts-alpine

# Setze das Arbeitsverzeichnis
WORKDIR /app

# Kopiere package.json und package-lock.json
COPY package*.json ./

# Installiere Abhängigkeiten
RUN npm install --production

# Kopiere den Rest des Codes
COPY . .

# Baue das Next.js-Projekt
RUN npm run build

# Setze die Umgebungsvariable für Production
ENV NODE_ENV=production

# Exponiere Port 8080
EXPOSE 8080

# Starte den Next.js-Server
CMD ["npm", "start"]
