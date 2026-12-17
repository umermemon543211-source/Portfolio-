# Stage 1: build the website with Node.js
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: serve the finished files with Nginx (Node.js is not needed any more)
FROM nginx:alpine
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
