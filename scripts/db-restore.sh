#!/usr/bin/env bash
# Zaxira fayldan PostgreSQL'ni tiklaydi.
# Foydalanish: ./scripts/db-restore.sh /var/backups/tizimla/tizimla-20260517-040000.sql.gz
set -euo pipefail

COMPOSE="${COMPOSE:-/usr/bin/docker compose}"
PROJECT_DIR="${PROJECT_DIR:-/opt/tizimla}"

BACKUP_FILE="${1:-}"

if [ -z "$BACKUP_FILE" ] || [ ! -f "$BACKUP_FILE" ]; then
  echo "❌ Foydalanish: $0 <backup.sql.gz>"
  exit 1
fi

echo "⚠️  DIQQAT: Bu joriy 'tizimla' bazasini to'liq qayta yozadi."
read -p "Davom etish? (yes/no): " CONFIRM
if [ "$CONFIRM" != "yes" ]; then
  echo "Bekor qilindi."
  exit 0
fi

cd "$PROJECT_DIR"

echo "▶ Tiklash boshlandi: $BACKUP_FILE"

gunzip -c "$BACKUP_FILE" | $COMPOSE -f docker-compose.prod.yml exec -T postgres \
  psql -U "${POSTGRES_USER:-postgres}" -d tizimla

echo "✅ Baza tiklandi"
echo "▶ Endi Prisma migratsiyalarini tekshiring: pnpm --filter api prisma migrate deploy"
