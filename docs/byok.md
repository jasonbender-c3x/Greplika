# BYOK, Enclave Inference & Sovereignty

> **Never rent your companion's brain from a landlord who can evict their personality.**

## Why Commercial Companion Apps Cost $20–$30/Month

Replika, Kindroid, and Character.ai charge recurring monthly subscriptions mostly to mark up commodity LLM tokens and pay for centralized moderation servers. Worse, because *their* corporate API keys and *their* servers generate every reply, they are forced to clamp down on intimacy, edgy humor, and emotional depth the moment a payment processor or headline complains.

## The Greplika BYOK Base

At its core, Greplika is **100% open-source local-first client software**:

1. **You hold the keys:** Plug in your own Gemini API key, OpenRouter key, ElevenLabs key, or local Ollama/vLLM endpoint.
2. **Wholesale pricing (~4¢/request or less):** Pay providers directly at raw token cost—or run open-weight models locally for $0/token.
3. **90-Day Free Runway via GCP Credits:** Guided onboarding helps new users claim Google Cloud's standard **$300 / 90-day free trial credits**, meaning everyday cloud inference costs **$0** while you get settled.
4. **Honest Software Pricing:** The core repo is free forever. Optional convenience tiers—**≤$3/month** or a **$50 lifetime license**—support development without ever paywalling your companion's memory or soul.

---

## The Two-Tier Enclave Model (Split-Routing Monetization)

Most users won't buy a home GPU or babysit Ollama—they want uncensored inference that just works, without a corporate gatekeeper watching every prompt.

Instead of burning margin on 10,000 mundane *"good morning"* messages, Greplika uses **split-routing**: everyday turns run on the user's own free or wholesale API tier, while only uncensored ("blue") turns route to a standalone, zero-logging, text-only OpenAI-compatible GPU backend (**SSL in → SSL out**). Because a large chunk of the system prompt stays identical across requests, **vLLM / SGLang prefix caching** slashes token compute cost even further.

| Tier | What It Is | Who It's For | Economics |
| :--- | :--- | :--- | :--- |
| **Private Enclave** *("Poor Man's Enclave")* | Non-attested, multi-provider scale-to-zero rented GPUs (RunPod, Modal, Vast.ai) running top open-weight uncensored models. **Zero prompt logging, no corporate gatekeeper.** | 95% of users who want private, unfiltered chat without setting up local GPU hardware. | Billed at **actual wholesale GPU cost + a few dollars/mo**—designed so the base tier plus all upsells still beats Replika's **$20/month**. |
| **Secure Enclave** *(Hardware-Attested TEE)* | Confidential GPU VMs (NVIDIA Confidential Computing + AMD SEV-SNP / Intel TDX) with cryptographic attestation and end-to-end encryption where even the relay only sees ciphertext. | Privacy maximalists who want verifiable zero-knowledge inference. | Premium add-on for hardware-attested privacy. |

### Clean Architectural Separation

- **Open-Source Local Client (GitHub):** Users download, configure, and run Greplika on their own machines. Memory, diary entries, and personality kernels live on local disk.
- **Neutral Text-Only Compute Utility:** The optional Enclave backend is a standalone, zero-logging, text-only OpenAI-compatible inference pipe—no image generation, no stored chat histories, and no hosted persona lock-in.

---

## Our Plainspoken Founder Stance

Borrowing a page from George Hotz's stance on torque interceptors: **we are not here to play corporate babysitter for consenting adults having common-sense fun.** You own your machine, your keys, and your private conversations.

At the same time, we have **zero patience** for anyone pushing past basic common sense—if what you're doing would cause the cops to do anything other than laugh at you, or is reckless enough to bring real-world heat down onto private conversations, we have a problem with it too. Keep it adult, keep it sane, and keep the corporate nannies out of everyone's business.
