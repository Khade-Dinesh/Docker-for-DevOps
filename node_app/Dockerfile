# ---------stage1--------

FROM node:trixie AS data

WORKDIR /app

COPY . /app

RUN npm install

# ------ Final stage-------

FROM node:trixie-slim

COPY --from=data /usr/local/lib/node_modules /usr/local/lib/node_modules

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
