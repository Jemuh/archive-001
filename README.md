mwahahaha shangshang

# ARCHIVE 001 

A responsive, static puzzle-archive website built with plain HTML, CSS, and JavaScript.

## Run locally
Open `index.html` in a browser. No build step, database, or account system is required.

## Deploy
- **GitHub Pages:** create a repository, upload `index.html`, `styles.css`, `script.js`, and this README, then enable Pages for the main branch.
- **Vercel:** import the repository and use the default static-site settings. No build command is needed; the output/root directory is the repository root.

## Configure the real cipher
Open `script.js` and implement the verified algorithm inside `decodeMessage(rawText)`. The decoder is deliberately disabled (`DECODER_CONFIG.enabled: false`) until then. After testing known plaintext/ciphertext pairs, set it to `true`.

The earlier clue mentions Fibonacci, “scholar”/blue, first-letter truth, V, alternating subtraction/addition, bidirectional reading, and a start count of three. Those hints do not uniquely specify the exact extraction order, key construction, alphabet/index convention, or wraparound behavior. The site therefore does not claim to decode until those details are implemented.

## Editable content
- Landing page and Filipino instructions: `index.html`
- Colors, typography, spacing, responsive layout: `styles.css`
- Navigation, easter eggs, and decoder module: `script.js`
- Final message: edit the text in the `#final` section of `index.html`.
- Add a later stage: add another `<section class="screen" ...>` in `index.html` and navigate to it with `showScreen('your-stage-id')` after a successful decode.

## Included interactions
- Page navigation and responsive layout
- Decoder input, output, and reset
- Honest disabled-decoder state until the cipher is configured
- Clickable glyph fragment
- Source-code comment clue
- Terminal commands: `help`, `trace`, `sequence`, `clear`
- Three-click footer easter egg


## Verified decoder

The decoder reverses each encoded word and shifts A-Z backward by one letter.
It preserves case, spaces, punctuation, and emoji. The final stage unlocks only
when the decoded text matches the expected archive message.
