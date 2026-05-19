#!/usr/bin/env bash
# Telegram bot webhook URL'ini ro'yxatdan o'tkazadi.
# Foydalanish: ./scripts/setup-telegram-webhook.sh
# Kerakli env: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET, API_PUBLIC_URL
set -euo pipefail

: "${TELEGRAM_BOT_TOKEN:?TELEGRAM_BOT_TOKEN o'rnatilishi kerak}"
: "${API_PUBLIC_URL:?API_PUBLIC_URL kerak (masalan: https://api.tizimla.uz/v1)}"
SECRET="${TELEGRAM_WEBHOOK_SECRET:-}"

WEBHOOK_URL="${API_PUBLIC_URL}/webhooks/telegram"

echo "▶ Webhook URL'ini o'rnatish: $WEBHOOK_URL"

if [ -n "$SECRET" ]; then
  RESPONSE=$(curl -sS "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook" \
    -d "url=${WEBHOOK_URL}" \
    -d "secret_token=${SECRET}" \
    -d 'allowed_updates=["message"]')
else
  RESPONSE=$(curl -sS "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook" \
    -d "url=${WEBHOOK_URL}" \
    -d 'allowed_updates=["message"]')
fi

echo "$RESPONSE"

if echo "$RESPONSE" | grep -q '"ok":true'; then
  echo "✅ Webhook muvaffaqiyatli o'rnatildi"
else
  echo "❌ Webhook o'rnatishda xato"
  exit 1
fi

echo ""
echo "▶ Webhook holatini tekshirish:"
curl -sS "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getWebhookInfo"
echo ""
