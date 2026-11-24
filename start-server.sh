#!/usr/bin/env bash

# Default to Vite's port if no argument is provided
PORT="${1:-5173}"

# Function to clean up background processes on exit
cleanup() {
    echo -e "\nStopping Vite dev server (PID: $server_pid)..."
    kill "$server_pid" 2>/dev/null
    exit 0
}

# Trap Ctrl+C (SIGINT) and termination signals (SIGTERM)
trap cleanup SIGINT SIGTERM

cd "$(dirname "$0")" || exit 1

# Install dependencies on first run
if [ ! -d node_modules ]; then
    echo "Installing dependencies (first run)..."
    npm install || exit 1
fi

echo "Starting Vite dev server on port $PORT..."
# stdout/stderr deliberately NOT redirected: with --strictPort a port collision
# would otherwise fail silently while the browser still opens.
npx vite --port "$PORT" --strictPort &
server_pid=$!

# Give the server a brief moment to start before opening the browser
sleep 2

echo "Opening browser..."
xdg-open "http://localhost:$PORT/" >/dev/null 2>&1 &

echo "Server running (PID: $server_pid). Press Ctrl+C to stop."
echo "For a production build instead: npm run build && npm run preview"

# Keep the script running and waiting on the server process
wait "$server_pid"
