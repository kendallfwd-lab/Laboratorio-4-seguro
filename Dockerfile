FROM node:22-bookworm-slim
WORKDIR /app
COPY --chown=node:node . .
RUN mkdir -p data && chown node:node data && npm ci --ignore-scripts
USER node
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node","src/server.js"]
