# About OgaWork.ng 🇳🇬

OgaWork is a premium, high-performance Nigerian-focused local services marketplace platform built with React and Vite. It addresses standard local trade search, booking verification, and secure financial settlements tailored to the Nigerian context.

## Key Features

1. **Dual-Role Simulation Interface**
   - Seamless toggle between **Client mode** (e.g., Bayo Adesina booking services) and **Artisan mode** (e.g., Oga Tunde Balogun completing work).
   - Dynamic layouts, menu structures, and page headers contextualized depending on the active mode.

2. **Instant & Secure Local Financial Architecture**
   - **Direct Escrow Hold**: Booking an artisan locks the required Naira estimation from the client's wallet immediately.
   - **Artisan Payout Guarantee**: The moment the artisan accepts a booking request or claims an open job board posting, the locked budget is instantly credited to their withdrawable earnings.
   - **Automated Refund Guarantee**: If an artisan declines a request, the funds return directly to the client's wallet instantly.
   - **Bank Withdrawals**: Mock withdrawal flow supporting Nigerian commercial and digital banks (GTBank, Access Bank, OPay, Kuda, Moniepoint) validating 10-digit NUBAN numbers.

3. **Context-Aware Localized Chat Engine (Pidgin Bot)**
   - Smart chat interface that dynamically pairs clients and artisans based on booking connections.
   - Powered by a Pidgin-speaking bot contextually adapting to booking statuses (e.g. asking for price, traffic updates, or transaction confirmations in localized slang: *Afa!*, *No shaking*, *neat-neat*).

4. **VeriWork™ Profile Verification**
   - Built-in trust framework highlighting government ID verification (NIN/BVN), skills audits, and guarantor checks to simulate real-world service marketplace trust mechanics.

5. **Tailored Localized Jobs Feed**
   - Artisan-focused dashboard containing filtered leads by city sectors (Lagos / Abuja) and infrastructure preferences (Generator/Solar active backup options).

---

## Technical Stack & Design System
- **Frontend Core**: React (SPA), Vite.
- **State Management**: React `Context API` with active synchronization to `localStorage` for state preservation.
- **Design System**: Premium Dark Mode, glassmorphism, curated HSL color tokens (Emerald Green accent, gold alerts, and Obsidian backgrounds).
