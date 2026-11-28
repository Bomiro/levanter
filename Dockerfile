# Levanter (clean fork) — builds THIS repo, never upstream.
# Upstream's Dockerfile cloned lyfe00011/levanter at build time and used the
# dev-controlled base image quay.io/lyfe00011/md:beta. Both are removed here.
FROM node:20-bookworm-slim

# ffmpeg is required for stickers/audio conversion; git/python3/make/g++
# are needed only to build native deps (sqlite3, sharp) at install time.
RUN apt-get update && apt-get install -y --no-install-recommends \
      ffmpeg git python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install dependencies first (better layer caching). The repo pins
# yarn 1.22.22 via .yarn/releases/yarn-1.22.22.cjs.
COPY package.json yarn.lock .yarnrc .yarnrc.yml ./
COPY .yarn .yarn
# NOTE: this fails until yarn.lock is regenerated for the Baileys swap
# (package.json now uses @whiskeysockets/baileys@7.0.0-rc14; the committed
# lockfile still pins the old private Bitbucket fork — see REVIEW-NOTES-v2.md).
# After regenerating the lockfile, --frozen-lockfile is the correct flag.
RUN yarn install --frozen-lockfile

# Copy the fork itself — no `git clone` of any remote.
COPY . .

# Never bake a session or secrets into the image. Provide config.env at
# runtime (mounted file or environment variables).
# Uses the repo's own `docker` script (pm2-runtime), the container-safe
# form of the `start` script (pm2 start --attach).
CMD ["npm", "run", "docker"]
