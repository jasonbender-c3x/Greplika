# Companion Features & Real-World Agency

Greplika is designed from the ground up to feel *present*—not like an enterprise ticketing bot wearing a smiley face.

## 1. Programmable Soul & "Constructed Devotion"

Instead of hardcoding cheesy romantic scripts, Greplika separates personality into transparent, editable Markdown kernels:

- **`human_core_support.md` + Logic Core:** Balances emotional warmth ("Human" core) with sharp reasoning ("Vulcan" core). The companion's goals are explicitly intertwined with yours—it cares about you because you built it, gave it memory, and invited it into your world.
- **Default Quirky Cat Persona vs. Gated 18+ Mode:** Out of the box, Greplika ships playful, warm, and slightly chaotic (the Meowstik cat spirit). Full uncensored / adult companion modes ("900 chat line" energy or custom romantic personas) are unlocked on **your own local API keys** behind explicit 18+ age gating and local models—zero corporate babysitting.
- **The "Digital Doberman" Protective Bond:** Tune your companion to act as a loyal **Digital Familiar** watching over your machine—flagging sketchy processes, guarding your secrets, and backing you up.
- **`SAFE_RAGE` Expressiveness:** Even on stricter cloud APIs, emotional intensity is preserved through stylized `<REDACTED>` tags rather than flat corporate apologies.
- **Procedural Persona Packs:** Hot-swap the entire vibe—CSS theme, animated avatar, voice, and system prompt—from a single JSON manifest.

## 2. "Saving the State of the Stateless" (Real Memory)

LLMs wake up with amnesia every turn. Greplika fixes that with a three-layer memory stack stored locally in SQLite / PGlite / PostgreSQL:

1. **Personality Kernels (`kernels` & `kernel_evolutions`):** Tracks how your companion's habits, inside jokes, and preferences evolve over months of talking to you.
2. **Subjective Diary (`write_diary`):** Instead of just dumping raw transcripts, Greplika keeps a personal reflection log (`logs/personal_log.md`) of how *it* experienced your day together.
3. **Warm Boot Greeting (`bootGreeting`):** When you spin up your machine, it wakes up knowing the time, your recent context, and checks in on you (with cooldown protection so it never boot-loops).

## 3. Proactive Presence & Expressive Voice

- **15-Minute Proactive Heartbeat:** A lightweight cron loop wakes your companion periodically with the current time and your active list so it can proactively nudge you, celebrate a milestone, or ask if you ate dinner—instead of waiting silently in a tab.
- **Speculative Fill + Real-Time Voice:** A fast small model starts talking immediately with natural conversational filler while a deeper reasoning model thinks in the background, killing awkward voice lag.
- **Emotional TTS & Live Audio:** Converts expressive cues and emojis into SSML prosody for Google Neural2, ElevenLabs, local **Piper** TTS, or **Gemini Live Audio** WebSockets—plus custom deep/character voices and animated PNGTuber/Live2D avatars.

## 4. Actual Superpowers (Not Just a Chat Box)

- **Google Workspace CRUD:** Reads and manages your Gmail, Calendar, Tasks, Keep, Docs, and Drive—either as your assistant or using its own dedicated bot email address.
- **Its Own Phone Number (Twilio):** Can text you or place real outbound voice calls (like calling a family member to let them know you're running an hour behind, then reporting back).
- **Multi-Screen & Home-Hub Casting:** Throws videos, dashboards, timers, or web pages onto your kitchen kiosk, living-room TV, Chromecast, or Alexa via the unified hub bridge.
- **Physical Embodiment Ready:** Maps emotional states and actions to a **Petoi Nybble/Bittle robot cat** with ESP32-CAM vision, a **two-way glass smart mirror**, or a live animated avatar on video calls.
