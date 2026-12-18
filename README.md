# Time

A simple Next.js app that shows the current time and date in Poppins.

- By default it shows UK time (Europe/London) from a time server: the app's own `/api/time` endpoint, which returns the server's network-synced clock. The page corrects for the computer's clock being wrong and re-syncs every 5 minutes.
- A button switches to the computer's own clock and time zone ("System time")
- Buttons to switch between 12-hour and 24-hour time and to show or hide seconds
- A button to switch between light and dark mode
- Poppins (Regular, Medium, SemiBold, Bold) is bundled in `app/fonts` and loaded with `next/font/local`. Nothing is fetched from Google Fonts. The font is under the SIL Open Font License (`app/fonts/OFL.txt`).

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
