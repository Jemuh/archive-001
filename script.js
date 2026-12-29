/*
 * ARCHIVE 001 — DECODER MODULE
 * Cipher: reverse each whitespace-delimited word (including internal apostrophes
 * and hyphens, but keeping punctuation at the word edges), then shift A-Z back
 * by one. This reverses the supplied encryption: shift forward, then reverse.
 *
 * The success check uses a SHA-256 digest of the expected decoded message after
 * whitespace normalization. The expected plaintext itself is not stored here.
 * Source code is public, so this is a puzzle gate, not strong security.
 *
 * Easter egg: source comments are part of the archive. Not every clue is on-screen.
 */

const DECODER_CONFIG = {
  enabled: true,
  expectedPlaintextSha256: 'b4bfe40c6787a18f5172ef6b401009e72a502514452d4a001a94bf725d415443'
};

function shiftLetterBackward(char) {
  const code = char.charCodeAt(0);
  if (code >= 65 && code <= 90) return String.fromCharCode(((code - 65 + 25) % 26) + 65);
  if (code >= 97 && code <= 122) return String.fromCharCode(((code - 97 + 25) % 26) + 97);
  return char;
}

function decodeWord(word) {
  return [...word].reverse().map(shiftLetterBackward).join('');
}

/** Reverse each encoded word, then shift its letters one place backward. */
function decodeMessage(rawText) {
  if (!DECODER_CONFIG.enabled) {
    return { ok: false, reason: 'DECODER OFFLINE. The archive is not accepting input.' };
  }

  // Keep punctuation at word edges in place. Apostrophes and hyphens inside a
  // word travel with the reversed word, matching the supplied ciphertext.
  const text = rawText.replace(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g, decodeWord);
  return { ok: true, text };
}

async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function normalizeForVerification(value) {
  return value.replace(/\s+/g, ' ').trim();
}

const screens = [...document.querySelectorAll('.screen')];
function showScreen(id) {
  screens.forEach(screen => {
    const active = screen.id === id;
    screen.hidden = !active;
    screen.classList.toggle('active', active);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.go));
});

const input = document.getElementById('cipher-input');
const output = document.getElementById('output');
const bufferState = document.getElementById('buffer-state');
async function runTranslation() {
  const raw = input.value;
  if (!raw.trim()) {
    output.textContent = 'ERROR: NO INPUT DETECTED.';
    bufferState.textContent = 'INPUT REQUIRED';
    return;
  }

  const result = decodeMessage(raw);
  if (!result.ok) {
    output.textContent = result.reason;
    bufferState.textContent = 'PROCESS HALTED';
    return;
  }

  output.textContent = result.text;
  bufferState.textContent = 'DECRYPTION COMPLETE // VERIFYING';

  try {
    const digest = await sha256Hex(normalizeForVerification(result.text));
    if (digest === DECODER_CONFIG.expectedPlaintextSha256) {
      bufferState.textContent = 'MESSAGE VERIFIED // ACCESS GRANTED';
      document.querySelector('.terminal-foot span:nth-child(2)').textContent = 'ENCRYPTION: VERIFIED';
      showScreen('final');
    } else {
      bufferState.textContent = 'DECODED // MESSAGE NOT RECOGNIZED';
      output.textContent += '\n\n[ MESSAGE DECODED, BUT IT DOES NOT MATCH THE ARCHIVE RECORD. CHECK THE INPUT. ]';
    }
  } catch (error) {
    bufferState.textContent = 'VERIFICATION UNAVAILABLE';
    output.textContent += '\n\n[ SECURE VERIFICATION IS UNAVAILABLE IN THIS BROWSER. OPEN THE HTTPS PUBLISHED SITE AND TRY AGAIN. ]';
  }
}

const confirmModal = document.getElementById('confirm-modal');
const openTranslateConfirmation = () => { confirmModal.hidden = false; };
const closeTranslateConfirmation = () => { confirmModal.hidden = true; };
document.getElementById('translate-btn').addEventListener('click', openTranslateConfirmation);
document.getElementById('cancel-translate').addEventListener('click', closeTranslateConfirmation);
document.getElementById('keep-solving').addEventListener('click', closeTranslateConfirmation);
document.getElementById('confirm-translate').addEventListener('click', async () => {
  closeTranslateConfirmation();
  await runTranslation();
});
confirmModal.addEventListener('click', event => { if (event.target === confirmModal) closeTranslateConfirmation(); });

document.getElementById('reset-btn').addEventListener('click', () => {
  input.value = '';
  output.textContent = '_';
  bufferState.textContent = 'AWAITING INPUT';
  input.focus();
});

// Small archive fragment: available to curious visitors, not required to solve the main stage.
const modal = document.getElementById('glyph-modal');
document.getElementById('glyph').addEventListener('click', () => { modal.hidden = false; });
document.getElementById('close-modal').addEventListener('click', () => { modal.hidden = true; });
modal.addEventListener('click', event => { if (event.target === modal) modal.hidden = true; });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { modal.hidden = true; confirmModal.hidden = true; } });

// Optional terminal easter egg: enter commands in the message field and press Enter.
// Commands are intercepted only when the input exactly matches a command.
input.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.shiftKey) return;
  const command = input.value.trim().toLowerCase();
  const clues = {
    help: 'AVAILABLE COMMANDS: help / trace / sequence / clear',
    trace: 'TRACE: THE FIRST STEP WAS NOT THE FIRST LETTER. CHECK THE DIRECTION.',
    sequence: '03 05 08 13 21 34 // THE SEQUENCE IS A POINTER, NOT AN ANSWER.',
    clear: ''
  };
  if (Object.prototype.hasOwnProperty.call(clues, command)) {
    event.preventDefault();
    output.textContent = clues[command] || '_';
    bufferState.textContent = command === 'clear' ? 'BUFFER CLEARED' : 'COMMAND EXECUTED';
    input.value = '';
  }
});

// Inconspicuous footer passage: click the middle footer phrase three times.
const footerPhrase = document.querySelector('footer span:nth-child(2)');
let footerClicks = 0;
footerPhrase.style.cursor = 'default';
footerPhrase.addEventListener('click', () => {
  footerClicks++;
  if (footerClicks === 3) {
    footerPhrase.textContent = 'THE REVERSE IS ALSO A DIRECTION.';
    footerPhrase.style.color = 'var(--green)';
  }
});

function tick() {
  const now = new Date();
  document.getElementById('clock').textContent = [now.getHours(), now.getMinutes(), now.getSeconds()].map(n => String(n).padStart(2, '0')).join(':');
}
tick();
setInterval(tick, 1000);
