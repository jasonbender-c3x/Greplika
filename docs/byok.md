# BYOK, Account Shield & Local Sovereignty

> **Never rent your companion's brain from a landlord who can evict their personality—and never risk your primary Google account over a private conversation.**

## Why Commercial Companion Apps Cost $20–$30/Month

Replika, Kindroid, and Character.ai charge recurring monthly subscriptions mostly to mark up commodity LLM tokens and pay for centralized moderation servers. Worse, because *their* corporate API keys and *their* servers generate every reply, they are forced to clamp down on intimacy, edgy humor, and emotional depth the moment a payment processor or headline complains.

## The Greplika BYOK Base

At its core, Greplika is **100% open-source local-first client software**:

1. **You hold the keys:** Plug in your own Gemini API key, OpenRouter key, ElevenLabs key, or local Ollama/vLLM endpoint.
2. **Wholesale pricing (~4¢/request or less):** Pay providers directly at raw token cost—or run open-weight models locally for $0/token.
3. **90-Day Free Runway via GCP Credits:** Guided onboarding helps new users claim Google Cloud's standard **$300 / 90-day free trial credits**, meaning everyday cloud inference costs **$0** while you get settled.
4. **Honest Software Pricing:** The core repo is free forever. Optional convenience tiers—**≤$3/month** or a **$50 lifetime license**—support development without ever paywalling your companion's memory or soul.

---

## The Google Account Shield (Split-Routing Enclave)

When you run a personal companion on your own Google Cloud / Workspace account, your **Gmail, Drive, Photos, and $300 cloud credits** live under the same roof. The last thing you want is an edgy joke, late-night vent, or adult roleplay turn tripping an automated cloud TOS flag and putting your primary account at risk.

Greplika protects users with a **local pre-flight Account Shield**:

- **Stricter-Than-Google Pre-Flight Classifier:** Before a prompt ever touches Google's API, a lightweight local classifier inspects it with a *stricter* tripwire than Google's own filters.
- **Automatic Zero-Penalty Failover:** Everyday banter, calendar work, and coding stay on your free/wholesale Google tier. Any turn that trips the shield is transparently routed over SSL (**SSL in → SSL out**) to a standalone, zero-logging third-party GPU backend that won't penalize your account.
- **Prefix Caching Savings:** Because a large chunk of the system prompt stays identical across requests, **vLLM / SGLang prefix caching** slashes token compute cost and latency on the enclave backend.

### Two-Tier Enclave Options

Most users don't want to buy a home GPU on day one—they want Account Shield failover that just works:

| Tier | What It Is | Who It's For | Economics |
| :--- | :--- | :--- | :--- |
| **Private Enclave** *("Poor Man's Enclave")* | Non-attested, multi-provider scale-to-zero rented GPUs (RunPod, Modal, Vast.ai) running top open-weight models. **Zero prompt logging, no Google gatekeeper watching.** | 95% of users who want automatic Account Shield protection without managing local GPU hardware. | Billed at **actual wholesale GPU cost + a few dollars/mo**—designed so the base tier plus all upsells still beats Replika's **$20/month**. |
| **Secure Enclave** *(Hardware-Attested TEE)* | Confidential GPU VMs (NVIDIA Confidential Computing + AMD SEV-SNP / Intel TDX) with cryptographic attestation and end-to-end encryption where even the relay only sees ciphertext. | Privacy maximalists who want verifiable zero-knowledge inference. | Premium add-on for hardware-attested privacy. |

### Clean Architectural Separation

- **Open-Source Local Client (GitHub):** Users download, configure, and run Greplika on their own machines. Memory, diary entries, and personality kernels live on local disk.
- **Neutral Text-Only Compute Utility:** The optional Enclave backend is a standalone, zero-logging, text-only OpenAI-compatible inference pipe—no image generation, no stored chat histories, and no hosted persona lock-in.

---

## True Privacy: The 2-Year Local Hardware Graduation Path

If you care deeply about total privacy, **local generation is the gold standard**—and the math beats commercial subscriptions hands down.

Stretch what people routinely pay for commercial AI subscriptions (**$20–$40/month**) across **24 to 36 months**, and you've spent **$480 to $1,440** with nothing to show for it. Put that same money into hardware you own, and it buys:

- **Your own local Jetson Orin NX (16 GB unified memory)**—useful far beyond chat for reverse engineering, local robotics, and private side projects—capable of running quantized **3B–8B dense** or **35B-A3B MoE** models at 12–50 tok/s on just 10–25 W.
- **Companion peripherals** like a smartwatch or VR headset as your setup grows.

### One Chassis, One Entity

Mount that Jetson node onto a small **telepresence robot** (or dedicated home kiosk), and something subtle changes: **memory, sensors, voice, and inference all live inside one physical device.** Your companion stops being a scattered cloud service split across distant datacenters and becomes a **single, self-contained entity** sitting right in the room with you.

---

## Our Plainspoken Founder Stance

Borrowing a page from George Hotz's stance on torque interceptors: **we are not here to play corporate babysitter for consenting adults having common-sense fun.** You own your machine, your keys, and your private conversations.

At the same time, we have **zero patience** for anyone pushing past basic common sense—if what you're doing would cause the cops to do anything other than laugh at you, or is reckless enough to bring real-world heat down onto private conversations, we have a problem with it too. Keep it adult, keep it sane, and keep the corporate nannies out of everyone's business.
