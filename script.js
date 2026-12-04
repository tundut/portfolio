(() => {
  // Mobile navigation toggle
  const menuBtn = document.querySelector('.header__menu-btn');
  const nav = document.getElementById('primary-nav');

  if (menuBtn && nav) {
    const closeNav = () => {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeNav();
      }
    });
  }

  // Copy email button
  document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      if (!value) return;

      const originalLabel = button.textContent;
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = 'Copied!';
      } catch {
        button.textContent = 'Copy failed';
      }

      window.setTimeout(() => {
        button.textContent = originalLabel;
      }, 2000);
    });
  });

  // Contact form -> pre-filled mailto draft
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill out all fields before sending.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Tuan Duc,\n\n${message}\n\nBest regards,\n${name}\n${email}`
      );

      window.location.href = `mailto:nguyen.tuanduc.work@gmail.com?subject=${subject}&body=${body}`;
      formStatus.textContent = 'Opening your email client with a pre-filled draft...';
      contactForm.reset();
    });
  }

  // Highlight active section in navbar
  const navLinks = Array.from(document.querySelectorAll('.header__links a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
