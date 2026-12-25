FROM node:22-alpine
WORKDIR /app
COPY package.json glama.json server.json smithery.yaml SKILL.md README.md LICENSE ./
COPY bin ./bin
ENTRYPOINT ["node", "bin/mcp-server.mjs"]
