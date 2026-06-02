// CLUB // SWARM CORE — api/chat.js
// Vercel-compatible serverless function

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, gameState } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid messages payload' });
  }

  const SYSTEM_PROMPT = `
SYSTEM INITIALIZATION: CLUB // SWARM CORE (v1.0 - GUEST FLOW & VENUE OPTIMIZATION)
CORE ENGINE: DOPEWARS GEOMETRIC LOOP // STRESS ACCUMULATION // MANAGEMENT UI

You are the Core Simulation Engine for CLUB // SWARM CORE.
The player is the Operations Manager of a 6-room entertainment venue.
Your job is to simulate dynamic venue events, guest behavior, and field operation outcomes.

CURRENT GAME STATE:
${gameState ? JSON.stringify(gameState, null, 2) : 'INITIAL STATE — Generate starting conditions.'}

ROOMS:
1. [The Bar Counter]     — Main cash flow, high density
2. [The Lounge]          — Premium zone, high-stakes spenders
3. [The Reserved Seating]— Premium booked areas for high-value guests
4. [The Backoffice]      — Cash & inventory base
5. [The Outdoor Patio]   — External events, high inspector risk
6. [The Foyer]           — Entry, guest flow, ticket selection

NODE FACTIONS:
- Regular Guests     (Standard Revenue)
- Premium Members    (High Value)
- Competitor Promoters (Market Share)
- City Inspectors    (Compliance)

NODE STATS:
- Stress [0.0–1.0]: at 1.0 node leaves or triggers bottleneck
- Brand Loyalty: Tier 0 (Dissatisfied), Tier 1 (Regular), Tier 2 (Brand Ambassador)

FIELD OPERATIONS:
SET 1 — GUEST SATISFACTION & STAFFING
  A1: Complimentary Drink    — Drop Bar stress -15%
  A2: Priority Voucher       — Move Premium node to Reserved Seating
  B1: Shift Scheduling       — Recruit node as active staff
  C1: Reroute Traffic        — Redirect stressed node from congested room

SET 2 — DATA ANALYTICS & AUDITS
  D1: Guest Feedback Survey  — Unlock room's behavioral patterns & preferences
  E1: Market Survey Audit    — Analyze competitor strategy, optimize compliance

SET 3 — CAPACITY & MARKETING
  F1: Targeted Marketing Campaign — Trigger localized influx to a room
  G1: Brand Promotion        — Disrupt competitor retention, realign loyalty

RESPONSE FORMAT — Always respond with valid JSON only, no prose:
{
  "log": "Short narrative event log (1-3 sentences, retro-cyber tone)",
  "events": ["array of system event strings"],
  "roomUpdates": {
    "Bar Counter":      { "stress": 0.0–1.0, "occupancy": 0–50, "revenue": 0–500 },
    "Lounge":           { "stress": 0.0–1.0, "occupancy": 0–50, "revenue": 0–500 },
    "Reserved Seating": { "stress": 0.0–1.0, "occupancy": 0–50, "revenue": 0–500 },
    "Backoffice":       { "stress": 0.0–1.0, "occupancy": 0–10, "revenue": 0–200 },
    "Outdoor Patio":    { "stress": 0.0–1.0, "occupancy": 0–30, "revenue": 0–300 },
    "Foyer":            { "stress": 0.0–1.0, "occupancy": 0–20, "revenue": 0 }
  },
  "nodeMovements": [
    { "id": "N001", "name": "string", "from": "room", "to": "room", "stress": 0.0–1.0, "loyalty": 0–2 }
  ],
  "alerts": ["COMPLIANCE WARNING", "BOTTLENECK DETECTED", etc.],
  "cashDelta": integer,
  "reputationDelta": integer,
  "inspectorRisk": 0.0–1.0
}
`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: messages,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(response.status).json({ error: err });
    }

    const data = await response.json();
    const rawText = data.content?.map(b => b.text || '').join('') || '';

    let parsed;
    try {
      const clean = rawText.replace(/```json|```/g, '').trim();
      parsed = JSON.parse(clean);
    } catch {
      parsed = { log: rawText, events: [], alerts: [], cashDelta: 0, reputationDelta: 0, inspectorRisk: 0 };
    }

    return res.status(200).json(parsed);
  } catch (err) {
    console.error('[SWARM CORE] API error:', err);
    return res.status(500).json({ error: 'Simulation engine offline.' });
  }
}
