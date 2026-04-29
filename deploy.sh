#!/bin/bash
set -e

if [ ! -f .env ]; then
  echo "ERROR: .env file not found. Copy .env.example and fill in the values."
  exit 1
fi

mkdir -p data
podman-compose up --build
