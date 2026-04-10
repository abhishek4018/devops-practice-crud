# DevOps Practice CRUD Project

A clean working full-stack project for DevOps practice using:
- Spring Boot backend
- React frontend
- MySQL database
- Docker + Docker Compose

## Purpose
This project is intentionally simple so you can focus on DevOps concepts:
- containerization
- docker compose
- service networking
- environment variables
- health checks
- image builds
- CI/CD practice
- deployment practice

## App
Employee Management System
- Create employee
- List employees
- Update employee
- Delete employee
- Health endpoint

## Structure
- `backend/` Spring Boot REST API
- `frontend/` React app
- `db/` SQL scripts
- `docs/` setup and DevOps practice ideas

## Quick start
```bash
docker compose up --build
```

## URLs
- Frontend: http://localhost:5173
- Backend: http://localhost:8080/api/employees
- Health: http://localhost:8080/actuator/health
