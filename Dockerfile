
# Stage 1: Build the React + Vite app
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

# Stage 2: Serve the build with nginx
FROM nginx:alpine

# Copy built files to default nginx public folder
COPY --from=build /app/dist /usr/share/nginx/html

# Remove default nginx config and use a minimal one suitable for SPA
RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
