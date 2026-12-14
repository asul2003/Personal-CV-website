(() => {
  'use strict';

  const Portfolio = (window.Portfolio = window.Portfolio || {});

  /**
   * Copies text to the clipboard using the Clipboard API with a textarea fallback.
   */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to legacy selection copy
      }
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    document.body.removeChild(tempInput);
    return copied;
  }

  function initCopyEmail(studioEmail) {
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyFeedback = document.getElementById('copy-feedback');
    if (!copyEmailBtn || !studioEmail) return;

    copyEmailBtn.addEventListener('click', async () => {
      const copied = await copyText(studioEmail);
      if (copyFeedback) {
        copyFeedback.textContent = copied
          ? 'Copied to clipboard — talk soon!'
          : `Email: ${studioEmail}`;
      }
    });
  }

  /**
   * Initializes direct email copy.
   */
  Portfolio.initContact = function initContact() {
    const studioEmailEl = document.getElementById('studio-email');
    const studioEmail = studioEmailEl ? studioEmailEl.textContent.trim() : 'hello@rafereyes.studio';

    initCopyEmail(studioEmail);
  };
})();
