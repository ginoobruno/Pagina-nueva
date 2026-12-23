(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5492604409436';

  // Sticky header subtle shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const toggleHeaderShadow = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    toggleHeaderShadow();
    window.addEventListener('scroll', toggleHeaderShadow, { passive: true });
  }

  // Accessible mobile navigation drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      mobileMenu.hidden = true;
    };

    const openMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
      mobileMenu.hidden = false;
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && !mobileMenu.hidden) {
        closeMenu();
      }
    });
  }

  // Quick WhatsApp consultation form
  const form = document.getElementById('whatsappForm');
  const nombreInput = document.getElementById('nombre');
  const motivoSelect = document.getElementById('motivo');
  const nombreError = document.getElementById('nombreError');

  if (form && nombreInput && motivoSelect && nombreError) {
    nombreInput.addEventListener('input', () => {
      if (nombreInput.value.trim().length > 0) {
        nombreInput.classList.remove('is-invalid');
        nombreError.textContent = '';
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nombre = nombreInput.value.trim();
      const motivo = motivoSelect.value;

      if (!nombre) {
        nombreInput.classList.add('is-invalid');
        nombreError.textContent = 'Ingresá tu nombre para armar la consulta.';
        nombreInput.focus();
        return;
      }

      const mensaje = `Hola Berprot, soy ${nombre}. Quisiera consultar por: ${motivo}.`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Dynamic copyright year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
