#!/usr/bin/env sh
set -eu

# Generate local secret files (for Docker Compose prod overlay or staging validation)
mkdir -p secrets
umask 077

if [ ! -f secrets/jwt_secret_key.txt ]; then
  openssl rand -base64 48 | tr -d '\n' > secrets/jwt_secret_key.txt
fi
if [ ! -f secrets/postgres_password.txt ]; then
  openssl rand -base64 32 | tr -d '\n' | tr '+/' '-_' > secrets/postgres_password.txt
fi
if [ ! -f secrets/database_url.txt ]; then
  PG_PASS="$(cat secrets/postgres_password.txt)"
  printf 'postgresql+asyncpg://%s:%s@postgres:5432/%s' \
    "${POSTGRES_USER:-portfolio_user}" \
    "${PG_PASS}" \
    "${POSTGRES_DB:-portfolio}" > secrets/database_url.txt
fi
if [ ! -f secrets/smtp_password.txt ]; then
  printf '' > secrets/smtp_password.txt
fi
if [ ! -f secrets/backup_encryption_key.txt ]; then
  openssl rand -base64 32 | tr -d '\n' > secrets/backup_encryption_key.txt
fi

echo "Secret files initialized under ./secrets (gitignored)."
