# Digi Fuk

An interactive Next.js cigarette scene with two photo variety selectors. It uses a photorealistic cigarette cutout and keeps it vertical on desktop and mobile. On mobile, the filter sits above the bottom navigation area. A faint ember and upward smoke are visible by default. The page requests microphone access on mobile. Stronger sustained inhale-like sounds make the ember and smoke animations faster, with more frequent crackle sounds.

Two image circles at the upper-right switch to Mint and Girls flavour cutouts. Classic is the initial version.

Mint and Girls flavour show a ₹5 UPI checkout sheet. The sheet creates a QR code locally for `vivo7281@ptyes` and offers a UPI app link. The link does not automatically unlock the flavours or verify payment. A payment gateway with server-side confirmation is required for an enforced paywall.

The “Gift sutta to your friend” button opens the device share sheet and falls back to copying a link. Gift links open a short digital-only welcome card before the interactive scene. Campaign links include `utm_campaign=gift_sutta`.

Shared links use a Digi Fuk box image in their Open Graph preview at `https://digifuk.fun/opengraph-image.png`.

The selector thumbnails are real India product listing photos: [Gold Flake Indie Mint](https://www.suttakart.com/product/30750445/Indie-Mint-Pack-of-10-Sticks) and [ESSE Special Gold](https://blinkit.com/prn/esse-special-gold/prid/673880). The animated cigarette cutouts are generated interpretations, not exact photos of those products. “Girls flavour” is a UI label, not a verified product name or popularity ranking.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On mobile, the page asks for microphone access when it opens; tap **Enable Mic** if the browser requires a user gesture. On desktop, tap **Enable Mic** or the cigarette. Grant browser permission, wait for the brief room-sound calibration, then inhale audibly near the mic. A real phone opening the site over a local network needs HTTPS for microphone access.

Audio is analyzed in the browser and is not recorded or uploaded. Breath detection is approximate and can react to other sustained sounds.
