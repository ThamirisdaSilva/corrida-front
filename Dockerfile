FROM nginx:alpine
COPY dist/corrida-front/browser /usr/share/nginx/html
EXPOSE 80