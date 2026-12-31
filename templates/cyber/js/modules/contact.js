/**
 * Quick Contact Form handler.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  Portfolio.initContactForm = function initContactForm() {
    const contactForm = document.getElementById('quickContactForm');
    const formStatus = document.getElementById('formStatus');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value.trim() || '';
      const email = document.getElementById('contactEmail')?.value.trim() || '';
      const msg = document.getElementById('contactMessage')?.value.trim() || '';

      if (!name || !email || !msg) {
        Portfolio.sfx.playError();
        if (formStatus) {
          formStatus.className = 'form-status error';
          formStatus.textContent = 'Please fill in all fields before sending.';
        }
        return;
      }

      Portfolio.sfx.playVictory();
      if (formStatus) {
        formStatus.className = 'form-status success';
        formStatus.textContent = `Thank you, ${name}! Launching email client...`;
      }

      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
      setTimeout(() => {
        global.location.href = `mailto:slantzer3112@gmail.com?subject=${subject}&body=${body}`;
        contactForm.reset();
      }, 1000);
    });
  };
})(window);
