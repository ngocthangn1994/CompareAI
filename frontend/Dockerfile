FROM node:22
WORKDIR /app

COPY . .

RUN npm ci

EXPOSE 5174

CMD ["npm","run","dev", "--","--host","0.0.0.0", "--port","5174"]