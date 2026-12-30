# Producer Coach V2 vision

Recorded from Isaac Emokpaire, 30 Dec 2026. V2, not current MVP scope.

## Catalogue search
- Users search songs directly in the app and get technical production breakdowns without uploading files.
- Candidate APIs: Spotify and/or YouTube, whichever is free and legally usable. Verify current terms before building: Spotify has restricted audio-features/preview access for newer apps, and YouTube audio extraction raises Terms of Service issues. Safer sources to evaluate: licensed 30-second previews (e.g. iTunes/Deezer catalogue previews), user uploads, and metadata-only enrichment from Spotify/YouTube.
- Backend holds API credentials; no keys in the client.

## UI direction
- Minimal, techy, futuristic. Fade-out/fade-in transitions, glassy surfaces, restrained glow, small refined details.
- Breakdown feels like an instrument panel, not a report: waveform, drum grid, note view, sections timeline, voice coach present throughout.

## Teaching model
- The model learns from analysed tracks and teaches creation: "do this if you want this effect."
- Technical depth up to complex, layered production in the style of advanced pop producers (Isaac's reference: Jon Bellion-level beats), explained in layers.
- Progressive disclosure: beginner mode in plain language, producer mode with exact notes, patterns, processing chains and recreation steps. Production stays technical; the interface must not make it look intimidating.
- Recreation recipes per effect: groove, log drums, chord voicing, vocal chops, transitions, mix moves.

## Model roadmap
- V1 (live): browser signal processing heuristics, confidence labels.
- V2: pretrained stem separation + audio-to-MIDI transcription + music understanding models server-side, language-model explanation layer, catalogue search, teaching mode.
- Later: proprietary labelled dataset for Amapiano/Afrobeats production breakdowns as the moat; no training on copyrighted catalogue without rights.

## V2 build status — 30 Dec 2026
Isaac chose V2 as the Twilio submission candidate. Built: iTunes preview catalogue search via backend proxy with store attribution, futuristic instrument-panel UI, beginner/producer teaching toggle, per-effect recipes, sections timeline and chroma view. Spotify route is backend-credentials-ready, metadata-only, disabled without keys. Stem separation/transcription models remain future work and are not claimed. Not submitted.
