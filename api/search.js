// Catalogue search proxy: Apple iTunes Search API (keyless, ~20 calls/min guidance).
// Returns promotional metadata + 30-second preview URLs with store links.
// Previews/artwork are promotional content per Apple terms; the client keeps the
// store link beside each result and analyses previews transiently, storing nothing.
export default async function handler(req, res) {
  const q = (req.query.q || "").toString().trim();
  if (!q) return res.status(400).json({ error: "Missing q" });
  const country = (req.query.country || "NG").toString().slice(0, 2).toUpperCase();
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=12&country=${country}`;
  try {
    const r = await fetch(url, { headers: { "User-Agent": "AnotherBanger/2.0 (Twilio Voice AI Hackathon)" } });
    if (!r.ok) return res.status(502).json({ error: "Catalogue upstream error", status: r.status });
    const d = await r.json();
    const results = (d.results || [])
      .filter((t) => t.previewUrl)
      .map((t) => ({
        title: t.trackName,
        artist: t.artistName,
        album: t.collectionName,
        artwork: (t.artworkUrl100 || "").replace("100x100", "200x200"),
        previewUrl: t.previewUrl,
        storeUrl: t.trackViewUrl,
        genre: t.primaryGenreName,
        releaseDate: t.releaseDate,
        source: "apple-itunes-preview",
      }));
    res.setHeader("Cache-Control", "public, max-age=300");
    return res.status(200).json({ results, attribution: "Preview and artwork via Apple iTunes Search API promotional content." });
  } catch (e) {
    return res.status(502).json({ error: "Catalogue search failed" });
  }
}
