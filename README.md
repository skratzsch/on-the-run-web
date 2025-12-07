
# On The Run Web

## Projektüberblick
Frontend mit Next.js (TypeScript) für Login und Hauptseite. Deployment erfolgt per Docker mit Node.js LTS Alpine.

## Seitenstruktur
- `/login` – Login-Formular mit Weiterleitung auf die Hauptseite
- `/main` – Hauptseite mit Menüleiste, Logo und Beispieltext
- `/` – leitet automatisch auf `/login` weiter

## Entwicklung lokal starten
```bash
npm install
npm run dev
# öffne http://localhost:3000/login
```

## Docker Build & Run
Image bauen:
```bash
docker build -t on-the-run-web .
```
Container starten:
```bash
docker run -p 3000:3000 on-the-run-web
# öffne http://localhost:3000/login
```

## Wichtige Hinweise
- Das Login-Formular leitet nach Klick auf "Login" ohne Prüfung auf `/main` weiter.

## Struktur (Auszug)
```
app/
	login/
		page.tsx
		login.module.css
	main/
		page.tsx
		main.module.css
	layout.tsx
	globals.css
	page.tsx
public/
	logo.png
	background.jpg
Dockerfile
README.md
```
