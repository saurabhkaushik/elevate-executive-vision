
// Stage 1: Build the React + Vite app
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

# Stage 2: Serve the build with nginx
FROM nginx:alpine

# Install envsubst to enable env var substitution in nginx.conf
RUN apk add --no-cache gettext

# Copy built files to default nginx public folder
COPY --from=build /app/dist /usr/share/nginx/html

# Remove default nginx config 
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.template.conf /etc/nginx/conf.d/nginx.conf

# Expose the port that Cloud Run expects
EXPOSE 8080

# Entrypoint replaces the port in the nginx config and runs nginx
CMD ["/bin/sh", "-c", "envsubst '$$PORT' < /etc/nginx/conf.d/nginx.conf > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]

