FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

RUN npm install

COPY backend/ ./backend/


EXPOSE 5000

CMD ["npm", "run", "backend"] 