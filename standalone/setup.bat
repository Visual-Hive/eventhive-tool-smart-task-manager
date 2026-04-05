@echo off
echo Setting up Smart Task Manager...
if not exist .env copy standalone\.env.example .env
docker compose -f standalone\docker-compose.yml up -d --build
echo.
echo Smart Task Manager is running at http://localhost:8080
echo Data is persisted in standalone\data\
