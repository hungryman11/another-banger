# Another Banger — Voice-first Producer Coach

Twilio Voice AI Hackathon MVP for Isaac Emokpaire (registered solo, deadline 26 Jan 2027 02:00 WAT). Concept approved 30 Dec 2026. **Not submitted yet.**

## What it does

Upload a track, or use the built-in Amapiano-style demo loop synthesised in the browser, and get:

- Waveform, duration, tempo estimate, key estimate, energy read
- A 16-step drum-grid heuristic from onset energy
- A timestamped production breakdown (structure, groove core, low-end movement, harmony, mix) with confidence labels: **detected / likely / possible**
- A step-by-step recreation recipe
- Voice Q&A: ask by microphone (where the browser supports speech recognition) or text; answers are spoken back with speech synthesis and grounded in the analysis

Lead niche: Amapiano/Afrobeats, where log drums, shakers and sparse kick placement are distinctive and generic tools are weakest.

## Architecture

- `index.html` — single-file web app. Client-side analysis with Web Audio API: demo synthesis via `OfflineAudioContext`, tempo via onset autocorrelation, key via Goertzel chroma + Krumhansl profiles, section energy, onset drum grid. Uploaded audio never leaves the browser.
- `api/twiml.js` — Twilio Voice webhook stub: greeting + `<Gather input="speech">`.
- `api/voice-answer.js` — Twilio speech-result stub: keyword-grounded spoken answers, then re-gathers.
- Deployed on Vercel as static site + serverless functions.

## Twilio status — honest

**Integration-ready, not yet connected.** No Twilio account, number or payment has been created (Isaac has never used Twilio). Browser voice is the live path in this MVP. The TwiML endpoints are real and deployable, but no phone number points at them.

### Next steps to real Twilio voice

1. Isaac creates a Twilio account (trial) and buys/provisions a Voice-capable number.
2. Point the number's Voice webhook to `https://<deployment>/api/twiml`.
3. Test a live call: greeting → speech gather → answer → re-gather.
4. Pass a track-analysis ID into the call (e.g. via a short code spoken by the caller) so phone answers use the caller's actual analysis instead of generic niche answers.
5. Optionally add Twilio Media Streams for real-time audio, and WhatsApp voice notes as an Africa-first channel.

## Honest limitations

- Tempo/key/drum grid are heuristics, not transcription. Sparse grooves can read half/double time; key is a recreation starting point.
- No stem separation: log drums, kick and bass cannot be isolated from a stereo mix with certainty. The app says so and labels inference.
- Speech recognition depends on browser support (Chrome-class browsers); typed Q&A always works. Speech synthesis is widely supported.
- Demo loop is an original synthesised loop, not a commercial track; no copyrighted audio is bundled.

## Demo script (90 seconds)

1. Open the live URL. Click **Use built-in demo loop**.
2. Point at the stats: 112 BPM region, key estimate, energy; show the drum grid.
3. Scroll the timestamped breakdown; note the confidence labels.
4. Click **Speak the breakdown** — hear the coach explain it.
5. Ask by voice or chip: “What are the log drums doing?” then “How would I recreate this?”
6. Close on the Twilio path: same coach, reachable by phone call via the TwiML webhooks once a number is connected.

## Run locally

Any static server, e.g. `npx serve .` — microphone and speech features need HTTPS or localhost.

## V2 (submission candidate, built 30 Dec 2026)

Isaac decided to submit V2 instead of V1. **Not submitted yet.**

- **Catalogue search:** Apple iTunes Search API via backend proxy (`api/search.js`), keyless, ~20 calls/minute guidance. Results show artwork, a store link beside each preview (Apple terms: previews/artwork are promotional content, proximate to a store badge/link, not for entertainment), and an Analyse button. 30-second previews are decoded and analysed transiently in the browser; nothing is stored or downloaded.
- **Why not Spotify/YouTube/Deezer audio:** Spotify closed audio-features, audio-analysis and preview URLs to new apps on 27 Nov 2024. YouTube API policies prohibit downloading/storing audiovisual content and separating audio components. Deezer's current developer terms reserve API access to expressly approved developers for non-commercial use, with 30-second extracts and no offline storage. `api/spotify-search.js` provides the backend-held-credentials architecture for Spotify metadata-only enrichment if keys are later supplied; it returns 501 until configured.
- **UI:** minimal futuristic instrument panel — glassy surfaces, fade transitions, restrained glow, waveform, drum grid, sections timeline, chroma note-energy view, voice coach present.
- **Teaching mode:** Beginner (plain language) / Producer (exact steps, patterns, processing) toggle over the same analysis, plus per-effect recreation recipes: groove, log-drum movement, warm chord bed, section lift, clean low end.
- **Still heuristic:** no stem separation or transcription model yet; confidence labels remain. Pretrained models are the next layer, not claimed here.
