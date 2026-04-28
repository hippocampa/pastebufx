#!/bin/bash
if [ ! -f .env ]; then
  echo "ERROR: .env file not found. Create one with ENCRYPTION_KEY=..."
  exit 1
fi
podman-compose up --build
