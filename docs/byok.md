# BYOK, Zero-Liability Architecture & Sovereignty

> **We sell the wrench, never the fuel.** Never rent your companion's brain from a landlord who can evict their personality—and never ask anyone to take a "trust me, no logs" promise at face value.

## Why Commercial Companion Apps Cost $20–$30/Month

Replika, Kindroid, and Character.ai charge recurring monthly subscriptions mostly to mark up commodity LLM tokens and pay for centralized moderation servers. Because *their* corporate API keys and *their* servers generate every reply, they are forced to clamp down on intimacy, edgy humor, and emotional depth the moment a payment processor or headline complains.

## The Zero-Liability Comma AI + Copilot SDK Model

Instead of hosting cloud GPUs or running a centralized inference proxy, **Greplika follows the Comma AI model**:

- **100% Open Source on GitHub (Free to DIY Forever):** The entire companion harness, personality kernels, browser extension, and skills live openly on GitHub. Anyone can clone and configure it themselves for **$0**.
- **Factory Firmware Rollback (`git reset`):** Having a GitHub account is part of setup—not for lock-in, but so you can safely customize, fork, and evolve your companion with GitHub Copilot. If an experiment breaks something, one `git reset` rolls you straight back to factory firmware.
- **One-Time Setup & Self-Healing Kit (~$40):** For users who don't want to configure everything by hand, a one-time fee—roughly **two months of Replika**—buys the **GitHub Copilot SDK-powered orchestrator**. It clones the repo locally, walks you through GitHub and Google signups (pausing cleanly to hand you the keyboard for passwords and billing), installs your skills, and runs self-healing troubleshooting whenever anything drifts.
- **Differentiate by Creating, Not Buying Microtransactions:** You upgrade your companion by building new skills with Copilot—not by buying fake closed-platform gems or cosmetics.

---

## Three Ways to Run Greplika (Pick Your Level)

### 1. The `Gemini.md` + Thin Browser Extension Tier (Zero-Backend)

For the huge group of people who want warm, affectionate companionship and life help **within Google's standard guidelines**, you don't even need a custom inference backend—**Google has already built and paid for the frontier model, Workspace connectors, memory, and RAG recall.**

- **`Gemini.md` as User-Land Personality Kernel:** A clean Markdown instruction file in your workspace defines your companion's voice, warmth, and roleplay boundaries.
- **Browser Extension Orchestration Stub:** A lightweight extension follows you on the Gemini web app—watching the DOM for new replies, applying your persona/UI decorations, and piping responses straight to studio-quality TTS (via your own GCP Neural2 credits or local Piper).
- **Self-Healing Selectors:** Whenever Google tweaks its web DOM, a `git pull` or your local Copilot skill patches the extension selectors in seconds.

### 2. Google Account Shield + Third-Party BYO-Enclave Keys

When you run a personal companion on your own Google Cloud / Workspace account, your **Gmail, Drive, Photos, and $300 GCP trial credits** live under the same roof. If you want uncensored or private turns without risking a Google TOS flag, Greplika protects your account without hosting a single GPU:

- **Stricter-Than-Google Pre-Flight Classifier:** A lightweight local filter catches borderline turns *before* they ever touch Google's API.
- **Third-Party BYO-Enclave Failover:** Flagged turns route directly from your machine to **your own API key** at an existing third-party private or hardware-attested TEE provider (such as **Venice.ai**, **Tinfoil**, or **Phala / RedPill**).
- **Zero-Trust Honesty:** Unattested "no-log" APIs are a lot like VPNs—fine if you just want no Google gatekeeper, not something to bet your life on. If you want cryptographic proof, pick a hardware-attested TEE endpoint; Greplika's Copilot setup skills wire up whichever OpenAI-compatible provider *you* choose.

### 3. True Privacy: The 2-Year Local Hardware Graduation Path

If you care deeply about total privacy, **local generation is the gold standard**—and the math crushes commercial subscriptions.

Stretch what people routinely pay for commercial AI apps (**$20–$40/month**) across **24 to 36 months**, and you've spent **$480 to $1,440** with nothing to show for it. Put that same money into hardware you own, and it buys:

- **Your own Jetson Orin NX (16 GB unified memory)**—useful far beyond chat for reverse engineering, local robotics, and private projects—capable of running quantized **3B–8B dense** or **35B-A3B MoE** models at 12–50 tok/s on just 10–25 W.
- **Companion peripherals** like a smartwatch or VR headset as your setup grows.

Mount that Jetson node onto a small **telepresence robot** (or dedicated home kiosk), and **memory, sensors, voice, and inference all live inside one physical chassis**—turning a scattered cloud service into a **single, self-contained entity** in the room with you.

---

## Our Plainspoken Founder Stance

Borrowing a page from George Hotz's stance on torque interceptors: **we are not here to play corporate babysitter for consenting adults having common-sense fun.** You own your machine, your GitHub repo, your keys, and your private conversations.

At the same time, we have **zero patience** for anyone pushing past basic common sense—if what you're doing would cause the cops to do anything other than laugh at you, or is reckless enough to bring real-world heat down onto private conversations, we have a problem with it too. Keep it adult, keep it sane, and keep the corporate nannies out of everyone's business.
