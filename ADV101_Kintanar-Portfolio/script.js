document.addEventListener('DOMContentLoaded', () => {

  // Mobile navigation
  const menuButton = document.querySelector('.menu-button');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  const setMenuState = (isOpen) => {
    if (!menuButton || !navLinks) return;

    navLinks.classList.toggle('open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
  };

  if (menuButton && navLinks) {

    menuButton.addEventListener('click', () => {
      const isOpen =
        menuButton.getAttribute('aria-expanded') !== 'true';

      setMenuState(isOpen);
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuState(false);
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) {
        setMenuState(false);
      }
    });
  }

  // Automatic footer year
  const footerText = document.querySelector('footer p');

  if (footerText) {
    footerText.textContent =
      `© ${new Date().getFullYear()} Francoiz Davey Kintanar`;
  }

  // Section animations
  const sections = document.querySelectorAll('section[id]');

  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    !prefersReducedMotion &&
    'IntersectionObserver' in window
  ) {

    const observer = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(({ isIntersecting, target }) => {

          if (!isIntersecting) return;

          target.animate(
            [
              {
                opacity: 0,
                transform: 'translateY(18px)'
              },
              {
                opacity: 1,
                transform: 'translateY(0)'
              }
            ],
            {
              duration: 650,
              easing: 'ease-out'
            }
          );

          observer.unobserve(target);

        });

      },
      {
        threshold: 0.12
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

  }

});
