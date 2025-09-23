FROM node AS build
WORKDIR /usr/src/app
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN npm install -g pnpm
COPY package*.json ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm i
COPY . .
ENV NODE_ENV=production
RUN pnpm run build

FROM nginx
WORKDIR /usr/bin/app
COPY nginx.nginx /etc/nginx/nginx.conf
COPY --from=build /usr/src/app/dist/ccinfom-project/browser /usr/share/nginx/html
