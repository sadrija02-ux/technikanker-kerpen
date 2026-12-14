// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// FAQ Accordion
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

// Inquiry Message Builder + Direct Mailto
const topicSelect = document.getElementById('topicSelect');
const modeSelect = document.getElementById('modeSelect');
const addressInput = document.getElementById('addressInput');
const b2bCheck = document.getElementById('b2bCheck');
const noteInput = document.getElementById('noteInput');
const messagePreview = document.getElementById('messagePreview');
const copyMsgBtn = document.getElementById('copyMsgBtn');
const copyFeedback = document.getElementById('copyFeedback');
const mailtoBtn = document.getElementById('mailtoBtn');

function updatePreview() {
  if (!topicSelect || !messagePreview || !mailtoBtn) return;
  const topic = topicSelect.value;
  const mode = modeSelect.value;
  const address = addressInput.value.trim();
  const isB2B = b2bCheck.checked;
  const note = noteInput.value.trim();

  let text = `Hallo Festpunkt-IT,\nich interessiere mich für: ${topic}.`;
  text += `\nTerminart: ${mode}`;
  if (isB2B) text += `\nKundentyp: Unternehmen / Gewerbe (B2B)`;
  if (address) text += `\nAdresse: ${address}`;
  if (note) text += `\nDetails: ${note}`;
  text += `\n\nWann hätten Sie einen Termin frei?`;

  messagePreview.textContent = text;
  const subjectPrefix = isB2B ? 'B2B-Anfrage' : 'Anfrage';
  const subject = encodeURIComponent(`${subjectPrefix}: ${topic} (${mode})`);
  const body = encodeURIComponent(text);
  mailtoBtn.href = `mailto:kontakt@festpunkt-it.de?subject=${subject}&body=${body}`;
}

if (topicSelect) {
  topicSelect.addEventListener('change', updatePreview);
  modeSelect.addEventListener('change', updatePreview);
  addressInput.addEventListener('input', updatePreview);
  b2bCheck.addEventListener('change', updatePreview);
  noteInput.addEventListener('input', updatePreview);
  updatePreview();
}

if (copyMsgBtn && messagePreview && copyFeedback) {
  copyMsgBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(messagePreview.textContent);
      copyFeedback.classList.add('is-visible');
      setTimeout(() => copyFeedback.classList.remove('is-visible'), 3500);
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents(messagePreview);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  });
}
