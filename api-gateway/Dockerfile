FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ENV PORT=9001
EXPOSE 9001

CMD ["node", "server.js"]
