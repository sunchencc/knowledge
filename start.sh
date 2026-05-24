#!/bin/bash
echo "== Starting InterviewHub =="

# Unset proxy
unset ALL_PROXY all_proxy HTTP_PROXY http_proxy HTTPS_PROXY https_proxy

# Start backend
echo "Starting backend (port 3000)..."
cd /Users/sunchen/Documents/interview-app/server
nohup npx tsx src/index.ts > /tmp/interview-server.log 2>&1 &
echo "Backend PID: $!"

# Start frontend
echo "Starting frontend (port 5173)..."
cd /Users/sunchen/Documents/interview-app/client
nohup npm run dev > /tmp/interview-client.log 2>&1 &
echo "Frontend PID: $!"

sleep 3
echo ""
echo "Backend:  http://localhost:3000"
echo "Frontend: http://localhost:5173"
echo ""
echo "Logs: /tmp/interview-server.log, /tmp/interview-client.log"
