// Twilio speech-result webhook stub — NOT yet connected.
// Receives SpeechResult from /api/twiml Gather and speaks a grounded, honest answer.
// Full version: pass the caller's track analysis ID so answers use real analysis data.
export default function handler(req, res) {
  const speech = String((req.body && req.body.SpeechResult) || "").toLowerCase();
  let answer = "Ask me about the groove, the kick pattern, the log drums, the harmony, or how to recreate the track.";
  if (speech.includes("log drum")) answer = "Log drums are pitch dropping sine bass hits that answer the kick off the beat. Their movement between chord roots is what makes the bass feel melodic instead of static.";
  else if (speech.includes("kick")) answer = "In Amapiano the kick is usually sparse and syncopated rather than four on the floor. The gaps leave room for shakers and log drums to create the bounce.";
  else if (speech.includes("groove")) answer = "The groove comes from contrast: continuous shaker motion on top, sparse kick hits underneath, and bass movement in the gaps.";
  else if (speech.includes("recreate") || speech.includes("remake")) answer = "Start with a sparse kick, add continuous shakers, then pitch dropping log drum bass answering off the beat, with simple warm chords underneath. Add brighter layers in sections.";
  const base = `https://${req.headers.host}`;
  res.setHeader("Content-Type", "text/xml");
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Amy">${answer}</Say>
  <Gather input="speech" action="${base}/api/voice-answer" method="POST" speechTimeout="auto">
    <Say voice="Polly.Amy">Ask another question, or hang up to finish.</Say>
  </Gather>
</Response>`);
}
