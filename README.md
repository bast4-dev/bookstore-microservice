# BookStore

Projet microservices : front Express/EJS + API Gateway + 3 services LoopBack (livres, commandes, paiements) + MongoDB.

## Ports

- front : 8082
- gateway : 9001
- inventory : 3000
- order : 3001
- payment : 3002

## Lancer

Avec Docker :

```bash
docker compose up --build
```

Front sur http://localhost:8082

Sans Docker : un `npm install && npm start` dans chaque dossier (mongo doit tourner sur le port 27017).
