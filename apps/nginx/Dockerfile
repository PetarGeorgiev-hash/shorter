FROM nginx:1.21.6
RUN rm /etc/nginx/conf.d/default.conf
COPY apps/nginx/nginx.conf /etc/nginx/nginx.conf
COPY apps/client/dist /usr/share/nginx/html