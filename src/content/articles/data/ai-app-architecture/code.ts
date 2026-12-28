// The code samples of this post, shared by the three languages. Together they form one file, app.mjs,
// run on 2026-12-28 with Node.js 24.22 and a fake model (7 tests: see the post, section 5).
export const CHECKS = `import { createServer } from "node:http"

const MAX_CHARS = 4000 // longest text we accept
const MAX_PER_HOUR = 20 // requests per user
const used = new Map() // userId -> times. Use your database once you run more than one server

export function allowed(userId, now = Date.now()) {
  const recent = (used.get(userId) ?? []).filter((t) => now - t < 3_600_000)
  if (recent.length >= MAX_PER_HOUR) return false
  used.set(userId, [...recent, now])
  return true
}

// The model's answer is untrusted input: accept one exact shape or refuse it
export function parseSummary(raw) {
  try {
    const data = JSON.parse(raw)
    const ok = typeof data?.title === "string" && data.title.length <= 120
      && Array.isArray(data.points) && data.points.length <= 5
      && data.points.every((p) => typeof p === "string" && p.length <= 300)
    return ok ? { title: data.title, points: data.points } : null
  } catch {
    return null
  }
}

// Reads the text, or returns null when it is missing, empty or too long
async function readText(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length
    if (size > MAX_CHARS * 6 + 100) return null
    chunks.push(chunk)
  }
  try {
    const { text } = JSON.parse(Buffer.concat(chunks).toString("utf8"))
    return typeof text === "string" && text.trim() && text.length <= MAX_CHARS ? text : null
  } catch {
    return null
  }
}`;

export const SERVER = `// getUser checks the session. callModel sends the text to your AI provider
export function createApp({ getUser, callModel }) {
  return createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { "Content-Type": "application/json" })
      res.end(JSON.stringify(body))
    }
    if (req.method !== "POST" || req.url !== "/api/summary") return send(404, { error: "Not found" })

    try {
      const user = await getUser(req)
      if (!user) return send(401, { error: "Sign in first" })

      const text = await readText(req)
      if (!text) return send(400, { error: \`Send between 1 and \${MAX_CHARS} characters\` })
      if (!allowed(user.id)) return send(429, { error: "Too many requests, try again later" })

      const summary = parseSummary(await callModel(text, AbortSignal.timeout(20_000)))
      return summary ? send(200, summary) : send(502, { error: "Unusable answer, try again" })
    } catch (err) {
      console.error("summary failed:", err.name) // never log the text or the key
      return send(502, { error: "Something failed, try again" })
    }
  })
}`;
