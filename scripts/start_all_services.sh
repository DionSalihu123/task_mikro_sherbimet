#!/usr/bin/env bash

set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="${SCRIPT_DIR}/.."
cd "${ROOT_DIR}"

echo "Starting all microservices..."

mkdir -p "${ROOT_DIR}/scripts/logs"

nohup dotnet run --project AuthService --urls "https://localhost:5001" > "${ROOT_DIR}/scripts/logs/authservice.log" 2>&1 &
AUTH_PID=$!
echo "AuthService started (PID=${AUTH_PID})"

nohup dotnet run --project ResourceService1 --urls "https://localhost:5002" > "${ROOT_DIR}/scripts/logs/resourceservice1.log" 2>&1 &
RES1_PID=$!
echo "ResourceService1 started (PID=${RES1_PID})"

nohup dotnet run --project ResourceService2 --urls "https://localhost:5003" > "${ROOT_DIR}/scripts/logs/resourceservice2.log" 2>&1 &
RES2_PID=$!
echo "ResourceService2 started (PID=${RES2_PID})"

sleep 3

echo "\nServices started. Waiting 3 seconds for startup."
echo "Check logs in scripts/logs/ if needed."

echo "AuthService: https://localhost:5001"
echo "ResourceService1: https://localhost:5002"
echo "ResourceService2: https://localhost:5003"

echo "To stop all services, run:"
echo "  kill ${AUTH_PID} ${RES1_PID} ${RES2_PID}"

echo "\nQuick status checks:"
echo "  curl -k -I https://localhost:5001/swagger"
echo "  curl -k -I https://localhost:5002/swagger"
echo "  curl -k -I https://localhost:5003/swagger"
