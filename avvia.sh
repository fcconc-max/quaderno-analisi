#!/bin/sh
# Avvia il Quaderno di analisi solo per questo telefono (non visibile sulla Wi-Fi).
cd "$(dirname "$0")"
echo "Apri nel browser: http://localhost:8080  (Ctrl+C per spegnere)"
exec python3 -m http.server 8080 --bind 127.0.0.1
