#!/usr/bin/env bash
# Production PostgreSQL zaxirasini olib R2'ga yuklaydi.
# Cronda 04:00 da ishlatish tavsiya etiladi: 0 4 * * * /opt/tizimla/scripts/db-backup.sh
set -euo pipefail

COMPOSE="${COMPOSE:-/usr/bin/docker compose}"
PROJECT_DIR="${PROJECT_DIR:-/opt/tizimla}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/tizimla}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"

TS=$(date +%Y%m%d-%H%M%S)
FILENAME="tizimla-${TS}.sql.gz"
LOCAL_PATH="${BACKUP_DIR}/${FILENAME}"

mkdir -p "$BACKUP_DIR"

echo "▶ Zaxira boshlandi: $TS"

cd "$PROJECT_DIR"

# Dump qilish va gzip orqali siqish (lokal disk uchun)
$COMPOSE -f docker-compose.prod.yml exec -T postgres \
  pg_dump -U "${POSTGRES_USER:-postgres}" -d tizimla --clean --if-exists \
  | gzip -9 > "$LOCAL_PATH"

SIZE=$(du -h "$LOCAL_PATH" | cut -f1)
echo "✅ Lokal zaxira: $LOCAL_PATH ($SIZE)"

# R2 (S3-mos) ga yuklash — agar AWS CLI o'rnatilgan bo'lsa
if command -v aws >/dev/null 2>&1 && [ -n "${R2_BACKUP_BUCKET:-}" ]; then
  : "${R2_ACCOUNT_ID:?R2_ACCOUNT_ID kerak}"
  : "${R2_ACCESS_KEY_ID:?R2_ACCESS_KEY_ID kerak}"
  : "${R2_SECRET_ACCESS_KEY:?R2_SECRET_ACCESS_KEY kerak}"

  AWS_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID" \
  AWS_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY" \
  aws s3 cp "$LOCAL_PATH" "s3://${R2_BACKUP_BUCKET}/postgres/${FILENAME}" \
    --endpoint-url "https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com" \
    --region auto

  echo "✅ R2'ga yuklandi: s3://${R2_BACKUP_BUCKET}/postgres/${FILENAME}"
fi

# Eski zaxiralarni tozalash
find "$BACKUP_DIR" -type f -name "tizimla-*.sql.gz" -mtime +${RETENTION_DAYS} -delete
echo "▶ ${RETENTION_DAYS} kundan eski zaxiralar tozalandi"

echo "✅ Tugadi: $TS"
