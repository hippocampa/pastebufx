#!/bin/bash

KEY=$(openssl rand -base64 32)

cat <<EOF > .env
ENCRYPTION_KEY=$KEY
DB_FILE_NAME=file:local.db
EOF

echo ".env file generated successfully."
