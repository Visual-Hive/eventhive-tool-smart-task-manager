#!/bin/bash
set -e
echo "🐝 Setting up Smart Task Manager..."
cp -n standalone/.env.example .env 2>/dev/null || true
docker compose -f standalone/docker-compose.yml up -d --build
echo ""
echo "✅ Smart Task Manager is running at http://localhost:8080"
echo "   Data is persisted in standalone/data/"
echo "   Stop with: docker compose -f standalone/docker-compose.yml down"
