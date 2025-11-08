# View dev server logs

# Kill current background process
pkill -f "nuxt dev"

# Start with output redirected to a log file
pnpm dev > /tmp/nuxt-dev.log 2>&1 &

# Then tail the log
tail -f /tmp/nuxt-dev.log
