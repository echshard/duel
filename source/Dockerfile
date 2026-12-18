# 코어 듀얼 서버 (클라이언트 빌드 포함). 데이터는 /app/data 에 저장됩니다.
FROM node:22-slim
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile && pnpm build
ENV PORT=3001 DB_FILE=/app/data/core-duel.db
EXPOSE 3001
CMD ["pnpm", "--filter", "@core-duel/server", "start"]
