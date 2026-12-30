// Transient preview proxy: Apple preview CDN sends no CORS headers, so the
// browser cannot decode previews directly. Streams bytes through without
// storing, caching or modifying them. Host allowlist prevents open-proxy abuse.
export default async function handler(req, res) {
  const raw = (req.query.url || "").toString();
  let u;
  try { u = new URL(raw); } catch { return res.status(400).json({ error: "Bad url" }); }
  if (u.protocol !== "https:" || !/(^|\.)itunes\.apple\.com$/.test(u.hostname)) {
    return res.status(403).json({ error: "Preview host not allowed" });
  }
  try {
    const r = await fetch(u.toString(), { headers: { "User-Agent": "AnotherBanger/2.0" } });
    if (!r.ok) return res.status(502).json({ error: "Preview upstream error", status: r.status });
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader("Content-Type", r.headers.get("content-type") || "audio/mp4");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(buf);
  } catch {
    return res.status(502).json({ error: "Preview fetch failed" });
  }
}
