# VICE // SWARM CORE

**Venue operations simulator.** Gestisci un locale su 6 zone, bilancia guest flow, stress dei nodi e rischio ispettori.

## Stack
- `index.html` — UI monolitica (canvas radar + rooms grid + field ops)
- `api/chat.js` — Serverless handler (Vercel) → Claude Sonnet come simulation engine

## Rooms
| ID | Zona | Ruolo |
|----|------|-------|
| R1 | Bar Counter | Cash flow principale, alta densità |
| R2 | Lounge | Zona premium, high-spenders |
| R3 | Reserved Seating | Prenotazioni VIP, massimo revenue |
| R4 | Backoffice | Base operativa, inventario |
| R5 | Outdoor Patio | Eventi esterni, rischio ispettori elevato |
| R6 | Foyer | Ingresso, ticket flow |

## Factions
- **Regular Guests** — revenue standard
- **Premium Members** — alto valore, brand loyalty
- **Competitor Promoters** — erodono market share
- **City Inspectors** — compliance risk, game over se ignorati

## Node Stats
- `Stress [0.0–1.0]` — a 1.0 il nodo abbandona o genera bottleneck
- `Brand Loyalty` — Tier 0 (dissatisfied) → Tier 1 (regular) → Tier 2 (brand ambassador)

## Field Ops
| Op | Azione | Costo |
|----|--------|-------|
| A1 | Complimentary Drink | 50 |
| A2 | Priority Voucher | 80 |
| B1 | Shift Scheduling | 120 |
| C1 | Reroute Traffic | 60 |
| D1 | Guest Feedback Survey | 150 |
| E1 | Market Survey Audit | 200 |
| F1 | Targeted Marketing Campaign | 250 |
| G1 | Brand Promotion | 180 |

## Deploy (Vercel)
```bash
vercel --prod
```
`api/chat.js` viene rilevato automaticamente come serverless function.

## Roadmap VICE
- [ ] Rinomina contesto: CLUB → VICE
- [ ] Nuove factions: VIP Clientele / Underground Scene / Rival Venue / Authorities
- [ ] Mechanic: supply chain (alcolici, personale, licenze)
- [ ] Win condition: sopravvivi 7 notti senza perdere licenza o reputazione
- [ ] Mobile-first UI (room grid primario, canvas decorativo)
