FROM node:lts AS base

RUN apt-get update && apt-get -y install autoconf gcc make

WORKDIR /app

FROM base AS staging-build
COPY package-lock.json package-lock.json
COPY package/package.json package/package.json
COPY package.json package.json
COPY .npmrc .npmrc
COPY .allowed-scripts.mjs .allowed-scripts.mjs
RUN npm run setup

COPY docs docs
COPY 11ty 11ty
COPY src src
COPY package package
COPY .eleventy.js .eleventy.js
COPY .eleventyignore .eleventyignore
COPY gulp gulp
COPY gulpfile.js gulpfile.js
COPY postcss.config.mjs postcss.config.mjs
COPY README.md README.md

RUN ENV="staging" npm run build:package
RUN ENV="staging" npm run build:docs

FROM base AS preview-build
COPY package-lock.json package-lock.json
COPY package/package.json package/package.json
COPY package.json package.json
COPY .npmrc .npmrc
COPY .allowed-scripts.mjs .allowed-scripts.mjs
RUN npm run setup

COPY docs docs
COPY 11ty 11ty
COPY src src
COPY package package
COPY .eleventy.js .eleventy.js
COPY .eleventyignore .eleventyignore
COPY gulp gulp
COPY gulpfile.js gulpfile.js
COPY postcss.config.mjs postcss.config.mjs
COPY README.md README.md

RUN ENV="staging" npm run build:package
RUN ENV="staging" npm run build:docs

FROM base AS production-build
RUN apt-get -y install git
ARG GITHUB_DEPLOY_KEY
RUN mkdir /root/.ssh/
RUN echo "${GITHUB_DEPLOY_KEY}" > /root/.ssh/id_rsa
RUN chmod 600 /root/.ssh/id_rsa
RUN touch /root/.ssh/known_hosts
RUN ssh-keyscan github.com >> /root/.ssh/known_hosts

RUN git clone git@github.com:ministryofjustice/moj-frontend.git .

RUN npm run setup
RUN ENV="production" npm run build:package
RUN ENV="production" npm run build:docs

RUN rm /root/.ssh/id_rsa

FROM docker.io/nginx/nginx-unprivileged:1.30.7-alpine@sha256:0c53a1f2890c3526bfd201440f0fd3970e5b78f80630f58284aad0d34b5ec7bd AS staging
EXPOSE 3000
COPY docker/htpasswd /etc/nginx/.htpasswd
COPY docker/nginx-staging.conf /etc/nginx/conf.d/default.conf
COPY docker/redirects.conf /etc/nginx/redirects.conf
COPY --from=staging-build /app/public /usr/share/nginx/html
COPY robots.txt /usr/share/nginx/html

FROM docker.io/nginx/nginx-unprivileged:1.30.7-alpine@sha256:0c53a1f2890c3526bfd201440f0fd3970e5b78f80630f58284aad0d34b5ec7bd AS preview
EXPOSE 3000
COPY docker/htpasswd-preview /etc/nginx/.htpasswd
COPY docker/nginx-preview.conf /etc/nginx/conf.d/default.conf
COPY docker/redirects.conf /etc/nginx/redirects.conf
COPY --from=preview-build /app/public /usr/share/nginx/html
COPY robots.txt /usr/share/nginx/html

FROM docker.io/nginx/nginx-unprivileged:1.30.7-alpine@sha256:0c53a1f2890c3526bfd201440f0fd3970e5b78f80630f58284aad0d34b5ec7bd AS production
EXPOSE 3000
COPY docker/nginx-production.conf /etc/nginx/conf.d/default.conf
COPY docker/redirects.conf /etc/nginx/redirects.conf
COPY --from=production-build /app/public /usr/share/nginx/html
COPY robots.txt /usr/share/nginx/html

FROM base AS staging-express-app
COPY package.json package-lock.json ./
COPY .npmrc .npmrc
COPY .allowed-scripts.mjs .allowed-scripts.mjs
RUN npm run setup && npm prune --omit=dev
COPY src src
COPY app app
COPY 11ty 11ty
COPY playwright playwright
COPY .github .github
COPY --from=staging-build /app/public public
ENV ENV=staging
# run express app as a non root user
RUN useradd -u 1001 -m nonrootuser
USER 1001
EXPOSE 3001
CMD ["node", "app/app.js"]

FROM base AS preview-express-app
COPY package.json package-lock.json ./
COPY .npmrc .npmrc
COPY .allowed-scripts.mjs .allowed-scripts.mjs
RUN npm run setup && npm prune --omit=dev
COPY src src
COPY app app
COPY 11ty 11ty
COPY playwright playwright
COPY .github .github
COPY --from=preview-build /app/public public
ENV ENV=staging
# run express app as a non root user
RUN useradd -u 1001 -m nonrootuser
USER 1001
EXPOSE 3001
CMD ["node", "app/app.js"]

FROM base AS production-express-app
COPY package.json package-lock.json ./
COPY .npmrc .npmrc
COPY .allowed-scripts.mjs .allowed-scripts.mjs
RUN npm run setup && npm prune --omit=dev
COPY src src
COPY app app
COPY 11ty 11ty
COPY playwright playwright
COPY .github .github
COPY --from=production-build /app/public public
ENV ENV=production
# run express app as a non root user
RUN useradd -u 1001 -m nonrootuser
USER 1001
EXPOSE 3001
CMD ["node", "app/app.js"]
