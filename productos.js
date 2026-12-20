/* ==========================================================================
   ESFERA — Fase 2: Sección de Productos y Modal de Detalle
   JavaScript puro · Sin dependencias externas
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = '593982692011';

  const PRODUCTOS = [
    {
      id: 'pro-match-v',
      indice: '01',
      disciplina: 'Fútbol',
      nombre: 'Pro Match V',
      precio: '$54.90',
      imagen: 'assets/prod-futbol-match.jpg',
      alt: 'Balón de fútbol profesional Pro Match V con paneles blanco marfil, carbón y costuras cobrizas',
      cutout: false,
      descripcion:
        'Balón oficial termosellado con vuelo estable y absorción mínima de agua. Calibrado para partidos exigentes en césped natural y sintético.',
      material: 'Cuero microfibra PU termosellado con cámara de butilo',
      tamanoPeso: 'Talla 5 · 430 g',
      presion: '0.8 bar',
      superficie: 'Césped natural & sintético',
    },
    {
      id: 'arena-pro-vii',
      indice: '02',
      disciplina: 'Básquet',
      nombre: 'Arena Pro VII',
      precio: '$49.90',
      imagen: 'assets/prod-basquet-pro.jpg',
      alt: 'Balón oficial de básquet Arena Pro VII en cuero compuesto terracota con canales negros profundos',
      cutout: false,
      descripcion:
        'Superficie granulada de alto agarre y canales profundos para máximo control en pases rápidos y lanzamientos de perímetro.',
      material: 'Cuero compuesto texturizado de alta densidad',
      tamanoPeso: 'Talla 7 · 620 g',
      presion: '0.55 bar',
      superficie: 'Coliseo & cancha dura',
    },
    {
      id: 'voley-air-master',
      indice: '03',
      disciplina: 'Vóley',
      nombre: 'Vóley Air Master',
      precio: '$44.90',
      imagen: 'assets/balon-voley.webp',
      alt: 'Balón de competencia de vóley Vóley Air Master en paneles marfil, azul pizarra y ámbar',
      cutout: true,
      descripcion:
        'Construcción aerodinámica de tacto suave que reduce la fatiga en recepciones continuas y ofrece precisión en cada saque.',
      material: 'Microfibra PU laminada de 18 paneles microperforados',
      tamanoPeso: 'Talla 5 · 270 g',
      presion: '0.30 bar',
      superficie: 'Pista interior & arena',
    },
    {
      id: 'sala-urban-iv',
      indice: '04',
      disciplina: 'Futsal',
      nombre: 'Sala Urban IV',
      precio: '$39.90',
      imagen: 'assets/prod-futsal-urban.jpg',
      alt: 'Balón de futsal Sala Urban IV mate en tonos grafito y marfil con líneas naranja cobrizo',
      cutout: false,
      descripcion:
        'Diseñado con rebote bajo controlado para transiciones veloces y dominio preciso en espacios reducidos de cemento o parqué.',
      material: 'PU mate resistente a la abrasión con cosido híbrido',
      tamanoPeso: 'Talla 4 · 420 g',
      presion: '0.6 bar',
      superficie: 'Coliseo & cemento',
    },
    {
      id: 'clasico-match-v',
      indice: '05',
      disciplina: 'Fútbol',
      nombre: 'Clásico Match V',
      precio: '$48.00',
      imagen: 'assets/balon-futbol.webp',
      alt: 'Balón de fútbol Clásico Match V con diseño editorial en microfibra y detalles cobrizos',
      cutout: true,
      descripcion:
        'Equilibrio entre suavidad al golpeo y durabilidad estructural para entrenamientos intensivos y torneos locales.',
      material: 'Cuero sintético microfibra con refuerzo multicapa',
      tamanoPeso: 'Talla 5 · 425 g',
      presion: '0.8 bar',
      superficie: 'Césped natural & sintético',
    },
    {
      id: 'coliseo-tour-vii',
      indice: '06',
      disciplina: 'Básquet',
      nombre: 'Coliseo Tour VII',
      precio: '$56.00',
      imagen: 'assets/balon-basquet.webp',
      alt: 'Balón de básquet Coliseo Tour VII en cuero compuesto terracota de competición',
      cutout: true,
      descripcion:
        'Edición de torneo con rebote uniforme y respuesta consistente incluso en sesiones prolongadas bajo humedad costera.',
      material: 'Cuero compuesto premium con cámara de látex',
      tamanoPeso: 'Talla 7 · 625 g',
      presion: '0.55 bar',
      superficie: 'Coliseo & madera',
    },
  ];

  const modal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalDiscipline = document.getElementById('modal-discipline');
  const modalIndex = document.getElementById('modal-index');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalDescription = document.getElementById('modal-description');
  const modalMaterial = document.getElementById('modal-material');
  const modalSizeWeight = document.getElementById('modal-size-weight');
  const modalPressure = document.getElementById('modal-pressure');
  const modalSurface = document.getElementById('modal-surface');
  const modalWhatsapp = document.getElementById('modal-whatsapp');
  const closeBtn = document.getElementById('modal-close');

  let lastTrigger = null;

  function buildWhatsAppUrl(product) {
    const mensaje = `Hola, me interesa el balón ${product.nombre} (${product.precio}). ¿Podrían darme más información?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  }

  function openModal(productId, triggerEl) {
    const product = PRODUCTOS.find((item) => item.id === productId);
    if (!product || !modal) return;

    lastTrigger = triggerEl || null;

    modalImg.src = product.imagen;
    modalImg.alt = product.alt;
    modalImg.classList.toggle('is-cutout', Boolean(product.cutout));

    modalIndex.textContent = product.indice;
    modalDiscipline.textContent = product.disciplina;
    modalTitle.textContent = product.nombre;
    modalPrice.textContent = product.precio;
    modalDescription.textContent = product.descripcion;
    modalMaterial.textContent = product.material;
    modalSizeWeight.textContent = product.tamanoPeso;
    modalPressure.textContent = product.presion;
    modalSurface.textContent = product.superficie;

    modalWhatsapp.href = buildWhatsAppUrl(product);
    modalWhatsapp.setAttribute(
      'aria-label',
      `Consultar por WhatsApp sobre el balón ${product.nombre}`
    );

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');

    if (closeBtn) {
      window.setTimeout(() => closeBtn.focus(), 40);
    }
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  // Abrir modal desde cualquier botón "Ver detalles"
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-product-id]');
    if (trigger) {
      openModal(trigger.getAttribute('data-product-id'), trigger);
      return;
    }

    if (event.target.closest('[data-close-modal]')) {
      closeModal();
    }
  });

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Actualizar enlace activo del menú superior al desplazarse entre Inicio y Productos
  const navLinks = {
    inicio: document.querySelectorAll('a[href="#inicio"].nav-link, a[href="#inicio"].mobile-nav-link'),
    productos: document.querySelectorAll('a[href="#productos"].nav-link, a[href="#productos"].mobile-nav-link'),
  };

  function setActiveNav(sectionKey) {
    Object.entries(navLinks).forEach(([key, links]) => {
      links.forEach((link) => {
        link.classList.toggle('is-active', key === sectionKey);
      });
    });
  }

  const productsSection = document.getElementById('productos');
  if (productsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav('productos');
          } else if (window.scrollY < productsSection.offsetTop - 220) {
            setActiveNav('inicio');
          }
        });
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0 }
    );

    observer.observe(productsSection);
  }
})();
