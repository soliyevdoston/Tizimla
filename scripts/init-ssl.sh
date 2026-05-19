#!/usr/bin/env bash
# Run once on a fresh server to obtain Let's Encrypt certificates.
# Usage: ./scripts/init-ssl.sh your@email.com
set -euo pipefail

EMAIL=${1:-admin@tizimla.uz}
DOMAINS=("tizimla.uz" "www.tizimla.uz" "api.tizimla.uz")

echo "▶ Starting nginx in HTTP-only mode to serve ACME challenges..."
docker compose -f docker-compose.prod.yml up -d nginx

for domain in "${DOMAINS[@]}"; do
  echo "▶ Obtaining certificate for $domain ..."
  docker compose -f docker-compose.prod.yml run --rm certbot \
    certonly --webroot \
    --webroot-path=/var/www/certbot \
    --email "$EMAIL" \
    --agree-tos \
    --no-eff-email \
    -d "$domain"
done

echo "▶ Reloading nginx with SSL config..."
docker compose -f docker-compose.prod.yml exec nginx nginx -s reload

echo "✅ SSL certificates obtained. Renewal is handled automatically by the certbot service."
