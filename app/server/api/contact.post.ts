import { H3Event } from 'h3'

// Simple serverless-friendly rate limiter using a global Map for warm instances.
// Note: on Vercel this persists only while the instance is warm; for robust production
// use a persistent store like Redis, Upstash, or Vercel KV.
const RATE_LIMIT_WINDOW_MS = 60_000 // 60s window
const RATE_LIMIT_MAX = 6 // max requests per window per IP

function getRateStore() {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  if (!(globalThis as any).__contactRateMap) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    (globalThis as any).__contactRateMap = new Map<string, { first: number; count: number }>()
  }
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  return (globalThis as any).__contactRateMap as Map<string, { first: number, count: number }>
}

export default defineEventHandler(async (event: H3Event) => {
  try {
    const body = await readBody(event)

    const { name, email, subject, message, website, ts } = body || {}

    // Honeypot: bots often fill hidden fields. Humans won't.
    if (website && String(website).trim().length > 0) {
      event.node.res.statusCode = 400
      return { success: false, error: 'Spam detected' }
    }

    // Timestamp validation: require at least a small delay (e.g. 3s) to catch some automated bots
    const now = Date.now()
    const submittedAt = Number(ts) || 0
    if (submittedAt > 0 && now - submittedAt < 3000) {
      event.node.res.statusCode = 400
      return { success: false, error: 'Form submitted too quickly' }
    }
    // Optional: reject if very old (e.g. older than 1 hour)
    if (submittedAt > 0 && now - submittedAt > 1000 * 60 * 60) {
      event.node.res.statusCode = 400
      return { success: false, error: 'Form expired' }
    }

    // Rate limiting by IP (serverless-friendly). Use a shared store like Redis in production.
    const rateMap = getRateStore()

    // Cleanup stale entries occasionally to avoid unbounded memory growth
    // (remove entries older than 10 windows)
    for (const [key, val] of rateMap) {
      if (now - val.first > RATE_LIMIT_WINDOW_MS * 10) {
        rateMap.delete(key)
      }
    }

    // Extract client IP with common proxies in mind (Vercel sets x-forwarded-for)
    const headers = event.node.req.headers || {}
    const forwarded = (headers['x-forwarded-for'] as string | undefined) ?? (headers['x-real-ip'] as string | undefined) ?? (headers['cf-connecting-ip'] as string | undefined) ?? ''
    const firstForward = (forwarded.split(',')[0] ?? '').trim()
    const remoteAddr = event.node.req.socket && (event.node.req.socket as any).remoteAddress ? String((event.node.req.socket as any).remoteAddress) : ''
    const ip = (firstForward || remoteAddr || 'unknown').trim()

    const entry = rateMap.get(ip)
    if (!entry) {
      rateMap.set(ip, { first: now, count: 1 })
    } else {
      if (now - entry.first > RATE_LIMIT_WINDOW_MS) {
        // reset window
        rateMap.set(ip, { first: now, count: 1 })
      } else {
        entry.count++
        if (entry.count > RATE_LIMIT_MAX) {
          event.node.res.statusCode = 429
          return { success: false, error: 'Too many requests — try again later' }
        }
        // update map
        rateMap.set(ip, entry)
      }
    }

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      event.node.res.statusCode = 400
      return { success: false, error: 'Invalid name' }
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || typeof email !== 'string' || !emailRe.test(email)) {
      event.node.res.statusCode = 400
      return { success: false, error: 'Invalid email' }
    }

    if (!subject || typeof subject !== 'string' || subject.trim().length < 2) {
      event.node.res.statusCode = 400
      return { success: false, error: 'Invalid subject' }
    }

    if (!message || typeof message !== 'string' || message.trim().length < 6) {
      event.node.res.statusCode = 400
      return { success: false, error: 'Invalid message' }
    }

    // TODO: integrate with email provider (SendGrid, SES, etc.). For now we just log the message.
    console.log('[contact] received', { name, email, subject, message })

    return { success: true }
  } catch (err: any) {
    event.node.res.statusCode = 500
    return { success: false, error: err?.message || 'Server error' }
  }
})
