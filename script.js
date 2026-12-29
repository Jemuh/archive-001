/*
 * ARCHIVE 001 — DECODER MODULE
 * The supplied clues are not yet a complete, verified cipher specification.
 * Configure decodeMessage() only after confirming the exact key-generation,
 * direction, indexing, and letter-shift rules. Do not silently guess.
 *
 * Easter egg: source comments are part of the archive. Not every clue is on-screen.
 */

const DECODER_CONFIG = {
  enabled: false, // Change to true only after implementing and testing the cipher.
  successPhrase: 'YOU HAVE FOUND WHAT WAS HIDDEN.'
};

/**
 * Replace this function with the actual cipher implementation.
 * Expected return: { ok: true, text: 'decoded message' }
 * or             : { ok: false, reason: 'explanation' }
 */
function decodeMessage(rawText) {
  if (!DECODER_CONFIG.enabled) {
    return {
      ok: false,
      reason: 'DECODER NOT CONFIGURED. The archive has the instruction text, but the complete cipher key and transformation rules have not been verified.'
    };
  }

  // TODO: Implement the verified cipher here. Never return the input as a fake decode.
  return { ok: false, reason: 'DECODER MODULE EMPTY. Add the verified cipher algorithm in script.js.' };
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
document.getElementById('decode-btn').addEventListener('click', () => {
  const raw = input.value;
  if (!raw.trim()) {
    output.textContent = 'ERROR: NO INPUT DETECTED.';
    bufferState.textContent = 'INPUT REQUIRED';
    return;
  }
  const result = decodeMessage(raw);
  if (result.ok) {
    output.textContent = result.text;
    bufferState.textContent = 'PROCESS COMPLETE';
    showScreen('final');
  } else {
    output.textContent = result.reason;
    bufferState.textContent = 'PROCESS HALTED';
  }
});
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
document.addEventListener('keydown', event => { if (event.key === 'Escape') modal.hidden = true; });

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
