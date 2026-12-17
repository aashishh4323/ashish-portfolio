#!/usr/bin/env sh
set -eu

BACKUP_DIR="${BACKUP_DIR:-/backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BASE_FILE="${BACKUP_DIR}/portfolio_${TIMESTAMP}.sql.gz"
ENCRYPTION_KEY_FILE="${BACKUP_ENCRYPTION_KEY_FILE:-/run/secrets/backup_encryption_key}"

mkdir -p "${BACKUP_DIR}"

if [ -n "${POSTGRES_PASSWORD_FILE:-}" ] && [ -f "${POSTGRES_PASSWORD_FILE}" ]; then
  PGPASSWORD="$(cat "${POSTGRES_PASSWORD_FILE}")"
  export PGPASSWORD
fi

pg_dump -h "${POSTGRES_HOST:-postgres}" -U "${POSTGRES_USER:-portfolio_user}" "${POSTGRES_DB:-portfolio}" | gzip -9 > "${BASE_FILE}"

if [ -f "${ENCRYPTION_KEY_FILE}" ] && command -v openssl >/dev/null 2>&1; then
  openssl enc -aes-256-cbc -pbkdf2 -salt -in "${BASE_FILE}" -out "${BASE_FILE}.enc" -pass "file:${ENCRYPTION_KEY_FILE}"
  rm -f "${BASE_FILE}"
  chmod 600 "${BASE_FILE}.enc"
  echo "Encrypted backup created: ${BASE_FILE}.enc"
else
  chmod 600 "${BASE_FILE}"
  echo "Backup created: ${BASE_FILE}"
fi

find "${BACKUP_DIR}" -type f \( -name "portfolio_*.sql.gz" -o -name "portfolio_*.sql.gz.enc" \) -mtime +"${RETENTION_DAYS}" -delete
