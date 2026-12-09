# Run It Anywhere: From a 4 GB Laptop to a Private GPU Enclave

You don't need a $3,000 workstation to run Greplika. Because the harness is lightweight Node/Python + SQLite and inference can run over wholesale APIs or a rented GPU, Greplika scales from salvaged hardware up to a whole-house presence.

## Deployment Modes

| Mode | Hardware Needed | Monthly Cost | Best For |
| :--- | :--- | :--- | :--- |
| **Local Companion (API Brain)** | Any old **4 GB RAM** laptop, Linux box, or **$130 Chromebook** | **$0–$5/mo** (wholesale API or GCP free credits) | Everyday companionship + Workspace agency + voice |
| **Private Uncensored Enclave** | Rented cloud GPU (RunPod / Vast.ai / Azure) over SSL | Pay-as-you-go GPU hours | 100% uncensored open-weight models with total privacy |
| **Whole-House Kiosk Fleet** | Repurposed AIO touchscreens (HP TouchSmart, iMac, 42" IR) | Electricity only | Kitchen hub, smart mirror, multi-screen casting, ambient presence |
| **Physical Familiar** | Petoi Nybble/Bittle + ESP32-CAM or two-way mirror | One-time hardware | Giving your companion eyes, movement, and a spot on your desk |

## Privacy & Survival Rules

- **Your data is plain files:** Personality kernels are Markdown; memory is SQLite/PostgreSQL; logs are readable text. Back them up to a thumb drive or private Git repo and your companion can outlive any cloud vendor.
- **Power-loss resilient:** Pair with BIOS auto-power-on and a lightweight systemd/watchdog service so your companion comes right back online after a reboot.
- **Browser & Screen Isolation:** When Greplika browses the web for you, run it in an isolated container (`Xvfb` + KasmVNC) or via the local browser extension—never exposing raw debug ports on your personal browser.
