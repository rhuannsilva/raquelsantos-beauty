# ======================================================================
# ESTÁGIO 1: Build da Aplicação React com Node 22
# ======================================================================
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# ======================================================================
# ESTÁGIO 2: Servidor de Produção (Nginx)
# ======================================================================
FROM nginx:stable-alpine

# Copia os arquivos da aplicação (usando 'dist' para Vite)
COPY --from=build /app/dist /usr/share/nginx/html

# Copia o ARQUIVO SEPARADO nginx.conf para a pasta de configuração do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]