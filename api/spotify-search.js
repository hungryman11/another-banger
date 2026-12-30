// Spotify metadata search — backend-held credentials architecture.
// Disabled until SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET are set in the
// deployment environment. Spotify closed audio-features, audio-analysis and
// preview URLs to new apps on 27 Nov 2024, so this route is metadata-only
// enrichment; analysable audio comes from licensed previews or user uploads.
export default async function handler(req, res) {
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !secret) {
    return res.status(501).json({
      error: "Spotify not configured",
      detail: "Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in the backend environment. Metadata only; no preview/audio-features for new Spotify apps.",
    });
  }
  const q = (req.query.q || "").toString().trim();
  if (!q) return res.status(400).json({ error: "Missing q" });
  try {
    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
      },
      body: "grant_type=client_credentials",
    });
    const { access_token } = await tokenRes.json();
    const r = await fetch(`https://api.spotify.com/v1/search?type=track&limit=10&q=${encodeURIComponent(q)}`, {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    const d = await r.json();
    const results = (d.tracks?.items || []).map((t) => ({
      title: t.name,
      artist: t.artists.map((a) => a.name).join(", "),
      album: t.album.name,
      artwork: t.album.images?.[1]?.url || t.album.images?.[0]?.url || "",
      storeUrl: t.external_urls.spotify,
      previewUrl: null,
      source: "spotify-metadata-only",
    }));
    return res.status(200).json({ results });
  } catch (e) {
    return res.status(502).json({ error: "Spotify search failed" });
  }
}
