# Brand DNA: Community Rapid Response Youths

Direction: "Dispatch" (chosen by the studio on 28 Nov 2026; Jacques asked for one strong direction per site).

## 1. Brief
- Who: Youth-led community organisation: young people trained to respond to local needs (emergency food, check-ins with seniors, first-aid-ready youth, community care).
- Visitors must: get help (food first), volunteer or join, give, contact.
- Personality: urgent, capable, youthful. Not: not alarmist, not childish.
- Roots: Response teams: hi-vis vests, radio dispatch, status boards, call logs; young people taking charge.
- Real assets: None yet (owner will send). Lines and the contact form stay hidden; the Contact page shows a short "being set up" note and links to Get Help. No logo or own photos yet (see PLACEHOLDERS.md).

## 2. Design system (tokens in `tailwind.config.ts`)
| Role | Colour | Meaning |
| --- | --- | --- |
| Graphite | `#121317 (2 #1C1E24, 3 #2A2D35)` | night shift: dominant dark |
| Signal | `#D4FF3A` | hi-vis lime: action and status (graphite text on it) |
| Radio | `#5B47FF` | links and highlights on paper; youth band |
| Paper | `#F1F1EB` | light background with 40 px grid |
| Steel | `#5E636E` | body text on light |

All text/background pairs used pass WCAG AA (checked 28 Nov 2026).

- Type: Unbounded 400/600/800 (wide display) + Instrument Sans 400–600 + Space Mono for status labels.
- Layout rhythm: Modular cards on a 40 px grid paper, generous rounded radius (24–32 px), alternating graphite/paper bands, horizontal snap gallery.
- Shape language: Rounded rectangles and pill buttons; HUD corner brackets (`.hud`) around photos and cards.
- Imagery: Groups of young people, delivery and packing scenes; photos framed like a viewfinder with a status caption.
- Motion: Pulsing status dot, radar rings, marquee band, staggered fade-up; all stop under reduced motion. (`prefers-reduced-motion` turns it off; content is never hidden without JavaScript).
- Signature moment: Dispatch board: "On call" status pill, radar (`Radar.tsx`), RR-01…04 stream codes, numbered call-log steps, HUD brackets.

## 3. Must not look like
Any other studio client. In particular: no Playfair/Inter, no navy+gold, no LDII serif/green, no Sankofa ink/red/gold, and none of the other two sites built the same day (NCCSD "Matchday", CRRY "Dispatch", Hope Arise "Daybreak").
