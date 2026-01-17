FROM node:20-alpine

WORKDIR /usr/src/app

# install pnpm
RUN npm i -g pnpm

# copy root workspace files for dependency install
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./

# install workspace deps
RUN pnpm install --frozen-lockfile

# copy full repository
COPY . .

# set working dir to the app and run via Nest CLI (uses local node_modules)
WORKDIR /usr/src/app
EXPOSE 3000
CMD ["npx", "nest", "start", "inventory-service", "--watch"]