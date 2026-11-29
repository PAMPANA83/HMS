FROM node:22-alpine AS build
WORKDIR /workspace

COPY . .
RUN npm ci --ignore-scripts
ARG VITE_API_BASE_URL=https://myhmsapi.runasp.net/api
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
RUN npm exec vite build -- --config apps/HSMS-fe/vite.config.mts

FROM nginx:1.27-alpine AS runtime
COPY apps/HSMS-fe/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /workspace/apps/HSMS-fe/dist /usr/share/nginx/html
EXPOSE 80
