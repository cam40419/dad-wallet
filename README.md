# The Dad Wallet

A mobile-first Christmas coupon wallet, built with plain HTML, CSS and JavaScript. An illustrated collection of eight swipeable gift cards, local redemption tracking, undo, and an unlimited hugs pass.

## Quick start

No packages, backend, API keys, or build process required.

```bash
python -m http.server 8000
```

Open http://localhost:8000/ in a browser. Double-clicking index.html also works for most features, though serving over HTTP is recommended for development.

## Project files

- `index.html`: document structure, greeting, wallet and confirmation dialog.
- `styles.css`: layout, responsive design, typography, and print styles.
- `art.js` contains the original SVG illustrations. DM Sans and Caveat are hosted locally with their licenses.
- `coupons.js`: coupon definitions, titles, descriptions, colors and redemption rules.
- `wallet.js`: navigation, redemption, undo, local storage and link sharing.
- `.nojekyll`: lets GitHub Pages serve the static files without Jekyll.

## GitHub Pages

[Dad’s Wallet](https://cam40419.github.io/dad-wallet/) publishes from the root of main on every push.

## Customize

Modify the objects in coupons.js. Keep the `id` properties stable so an existing recipient's local redemption history remains associated with the right coupons. The `unlimited` property prevents a coupon from being consumed. Edit styles.css to change the appearance.


Keep the expandable gift list in index.html in sync with coupons.js. Bump asset versions when changing scripts or styles.

## Private scrapbook

The gift cards are public. Signed-out redemptions stay in this browser. Open Scrapbook to sign in and optionally merge local gifts. Signed-in redemptions update live. Reopen Scrapbook to refresh memories. Photos are compressed JPEG copies, with up to ten per entry. Keep your originals. Download a JSON backup from Account & backup and store it privately.

## Shared Firebase project

This site uses the existing mom-wallet-b3a44 project with a named Firebase app and separate data. Both sites share a GitHub Pages origin. Only publish trusted code on this origin.

1. In Authentication, keep your existing user and add Dad with email/password.
2. In Firestore Rules, merge the Dad rules in firestore.rules with the existing rules. This file includes the original Mom rules too. Preserve any additional project rules. Deploying Pages does not deploy rules.
3. In Firestore Data create dadWalletMembers. Add one document per authorized user with their Authentication UID as the document ID and member (boolean) set to true. Only add your own and Dad's UIDs. Membership is based on document existence. Delete a document to revoke access.
4. Open Scrapbook and sign in. Confirm Dad can see a test memory on his device. Redemptions use dadWalletGifts. Memories and photos use dadWalletMemories.

Never publish passwords, backups or admin keys.
