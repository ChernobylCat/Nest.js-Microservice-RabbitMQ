FROM node:20-alpine

WORKDIR /usr/src/app

RUN npm i -g pnpm

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .

WORKDIR /usr/src/app
EXPOSE 3000
CMD ["npx", "nest", "start", "notification-service", "--watch"]