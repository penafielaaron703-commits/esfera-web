/* ==========================================================================
   ESFERA — Fase 3: Formulario de Contacto y Navegación de Secciones
   JavaScript puro · Sin dependencias externas
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = '593982692011';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Formulario de consulta
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const statusEl = document.getElementById('form-status');

  function showStatus(type, message, whatsappUrl) {
    if (!statusEl) return;

    statusEl.hidden = false;
    statusEl.className = `form-status is-${type}`;
    statusEl.textContent = message;

    if (whatsappUrl) {
      statusEl.append(' ');
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Enviar también por WhatsApp';
      statusEl.append(link);
    }
  }

  if (form && nameInput && emailInput && messageInput) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nombre = nameInput.value.trim();
      const correo = emailInput.value.trim();
      const mensaje = messageInput.value.trim();

      if (!nombre) {
        showStatus('error', 'Por favor ingresa tu nombre.');
        nameInput.focus();
        return;
      }

      if (!correo || !EMAIL_REGEX.test(correo)) {
        showStatus('error', 'Por favor ingresa un correo válido.');
        emailInput.focus();
        return;
      }

      if (!mensaje) {
        showStatus('error', 'Por favor escribe tu consulta.');
        messageInput.focus();
        return;
      }

      const textoWhatsApp = `Hola, soy ${nombre} (${correo}). Consulta: ${mensaje}`;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textoWhatsApp)}`;

      showStatus(
        'success',
        `Gracias, ${nombre}. Registramos tu consulta.`,
        whatsappUrl
      );
      form.reset();
    });
  }

  // Resaltado activo en menú superior y móvil para Quiénes Somos y Contáctanos
  const navMap = {
    inicio: document.querySelectorAll('a[href="#inicio"].nav-link, a[href="#inicio"].mobile-nav-link'),
    productos: document.querySelectorAll('a[href="#productos"].nav-link, a[href="#productos"].mobile-nav-link'),
    'quienes-somos': document.querySelectorAll('a[href="#quienes-somos"].nav-link, a[href="#quienes-somos"].mobile-nav-link'),
    contactanos: document.querySelectorAll('a[href="#contactanos"].nav-link, a[href="#contactanos"].mobile-nav-link'),
  };

  function setActiveNav(sectionId) {
    Object.entries(navMap).forEach(([key, links]) => {
      links.forEach((link) => {
        link.classList.toggle('is-active', key === sectionId);
      });
    });
  }

  const sections = ['inicio', 'productos', 'quienes-somos', 'contactanos']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible && (visible.target.id === 'quienes-somos' || visible.target.id === 'contactanos')) {
          setActiveNav(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );

    const aboutEl = document.getElementById('quienes-somos');
    const contactEl = document.getElementById('contactanos');
    if (aboutEl) observer.observe(aboutEl);
    if (contactEl) observer.observe(contactEl);
  }
})();
