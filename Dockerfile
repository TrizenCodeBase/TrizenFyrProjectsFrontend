# Frontend Dockerfile for Vite + React + Tailwind
# CapRover App Configs alone do NOT change Vite env — they must be build ARGs.
FROM node:18-alpine AS build
WORKDIR /app

# Build-time public env (Vite inlines these into the JS bundle)
ARG VITE_API_URL=https://trizenfypcmsbackend.llp.trizenventures.com/api/v1
ARG VITE_APP_NAME=TRIZEN Final Year Projects
ARG VITE_APP_VERSION=1.0.0

ENV VITE_API_URL=$VITE_API_URL \
    VITE_APP_NAME=$VITE_APP_NAME \
    VITE_APP_VERSION=$VITE_APP_VERSION

COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve with a lightweight static server
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
