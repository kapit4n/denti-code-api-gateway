#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [[ -f ".env" ]]; then
  # Export vars from .env for this process
  set -a
  # shellcheck disable=SC1091
  source ".env"
  set +a
fi

MODE="${1:-dev}"

case "$MODE" in
  dev)
    npm run dev
    ;;
  start)
    npm run build
    npm run start
    ;;
  *)
    echo "Usage: ./start-gateway.sh [dev|start]" >&2
    exit 2
    ;;
esac

