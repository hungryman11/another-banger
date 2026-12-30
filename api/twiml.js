// Twilio Voice webhook stub — NOT yet connected to a Twilio number.
// When Isaac creates a Twilio account and number, point the number's Voice webhook here.
// It greets the caller and gathers speech, posting the transcript to /api/voice-answer.
export default function handler(req, res) {
  const base = `https://${req.headers.host}`;
  res.setHeader("Content-Type", "text/xml");
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Amy">Welcome to Groove Breakdown, your voice first producer coach. Ask me about a track's groove, kick pattern, log drums, harmony, or how to recreate it.</Say>
  <Gather input="speech" action="${base}/api/voice-answer" method="POST" speechTimeout="auto">
    <Say voice="Polly.Amy">What would you like to know?</Say>
  </Gather>
  <Say voice="Polly.Amy">I did not hear a question. Goodbye.</Say>
</Response>`);
}
