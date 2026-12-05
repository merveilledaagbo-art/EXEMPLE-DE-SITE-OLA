/* =========================================================
   PÂTISSERIE OLA — Interactions JavaScript (app.js)
   ========================================================= */

// NUMÉRO WHATSAPP DE LA PÂTISSERIE (format international sans + ni espaces)
// Exemple Bénin : 22901XXXXXXXX — À remplacer par votre vrai numéro
const WHATSAPP_NUMBER = '2290100000000';

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------
  // 1. GESTION DU MENU MOBILE
  // -------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function toggleMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('hidden');
    if (iconOpen) iconOpen.classList.toggle('hidden');
    if (iconClose) iconClose.classList.toggle('hidden');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        toggleMenu();
      }
    });
  });

  // -------------------------------------------------------
  // 2. ANIMATIONS D'APPARITION AU DÉFILEMENT (.reveal)
  // -------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  }

  // -------------------------------------------------------
  // 3. FILTRES DU PORTFOLIO (Page creations.html)
  // -------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  if (filterButtons.length > 0 && cards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        // Mise à jour visuelle des boutons
        filterButtons.forEach((b) => {
          b.classList.remove('bg-cocoa', 'text-ivory', 'active');
          b.classList.add('bg-cream', 'text-cocoa');
        });
        btn.classList.add('bg-cocoa', 'text-ivory', 'active');
        btn.classList.remove('bg-cream', 'text-cocoa');

        const filterValue = btn.getAttribute('data-filter');

        cards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          if (filterValue === 'all' || cardCategory === filterValue) {
            card.classList.remove('hidden-card');
          } else {
            card.classList.add('hidden-card');
          }
        });
      });
    });
  }

  // -------------------------------------------------------
  // 4. PRÉ-REMPLISSAGE DU FORMULAIRE DEPUIS L'URL (Page contact.html)
  // -------------------------------------------------------
  const messageField = document.getElementById('message');
  if (messageField) {
    const params = new URLSearchParams(window.location.search);
    const selectedProduct = params.get('produit');
    if (selectedProduct) {
      messageField.value =
        `Bonjour Pâtisserie OLA, je souhaite commander une création inspirée du modèle "${selectedProduct}".\n` +
        `Nombre de parts souhaité : \n` +
        `Saveurs souhaitées : `;
    }
  }

  // -------------------------------------------------------
  // 5. ENVOI DU FORMULAIRE VERS WHATSAPP (Page contact.html)
  // -------------------------------------------------------
  const orderForm = document.getElementById('order-form');
  const formFeedback = document.getElementById('form-feedback');
  const whatsappLink = document.getElementById('whatsapp-prefill-link');

  if (orderForm && formFeedback && whatsappLink) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const category = document.getElementById('category').value;
      const date = document.getElementById('event-date').value || 'Non précisée';
      const message = document.getElementById('message').value.trim();

      const text =
        `Bonjour Pâtisserie OLA !%0A` +
        `*Nouvelle demande de devis*%0A` +
        `- Nom : ${encodeURIComponent(name)}%0A` +
        `- Tél : ${encodeURIComponent(phone)}%0A` +
        `- Type : ${encodeURIComponent(category)}%0A` +
        `- Date souhaitée : ${encodeURIComponent(date)}%0A` +
        `- Détails : ${encodeURIComponent(message)}`;

      whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      formFeedback.classList.remove('hidden');
      orderForm.reset();
    });
  }
});

// -------------------------------------------------------
// 6. FONCTIONS GLOBALES (LIGHTBOX & REDIRECTION COMMANDE)
// -------------------------------------------------------
function openLightbox(container) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const img = container.querySelector('img');
  if (!lightbox || !lightboxImg || !img) return;

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.remove('hidden');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.add('hidden');
  }
}

// Fermer la lightbox avec la touche Échap
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
  }
});

// Redirige vers contact.html en passant le nom du gâteau choisi
function selectProduct(productName) {
  window.location.href = `contact.html?produit=${encodeURIComponent(productName)}`;
}