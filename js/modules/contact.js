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

  function initContactForm(studioEmail) {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    if (!contactForm || !formStatus) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const projectType = contactForm.projectType.value;
      const message = contactForm.message.value.trim();

      formStatus.className = 'form-status is-visible';

      if (!name || !emailPattern.test(email) || !message) {
        formStatus.classList.add('form-status--error');
        formStatus.textContent =
          'Please enter your name, a valid email address, and a brief note before sending.';

        if (!name) contactForm.name.focus();
        else if (!emailPattern.test(email)) contactForm.email.focus();
        else contactForm.message.focus();
        return;
      }

      formStatus.classList.add('form-status--success');
      formStatus.textContent = `Thanks, ${name}! Your "${projectType}" brief is ready. Since this is a static portfolio site, no server message was transmitted—feel free to reach out directly at ${studioEmail}.`;
      contactForm.reset();
    });
  }

  /**
   * Initializes direct email copy and contact form validation.
   */
  Portfolio.initContact = function initContact() {
    const studioEmailEl = document.getElementById('studio-email');
    const studioEmail = studioEmailEl ? studioEmailEl.textContent.trim() : 'hello@rafereyes.studio';

    initCopyEmail(studioEmail);
    initContactForm(studioEmail);
  };
})();
