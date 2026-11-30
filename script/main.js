document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializa os ícones Lucide
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Controle do Menu Mobile
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function toggleMenu() {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      iconOpen.classList.add('hidden');
      iconClose.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (!mobileMenu.classList.contains('hidden')) {
        toggleMenu();
      }
    });
  });

  // 3. Animação de aparição suave ao rolar a página (Scroll Reveal)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 4. Filtro interativo dos cards do Portfólio
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-royal-900', 'text-white');
        b.classList.add('text-slate-600');
      });
      btn.classList.add('bg-royal-900', 'text-white');
      btn.classList.remove('text-slate-600');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // 5. Pré-seleciona a modalidade no formulário ao clicar nos botões de serviço
  const serviceSelectBtns = document.querySelectorAll('.service-select-btn');
  const modalitySelect = document.getElementById('modality');

  serviceSelectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedService = btn.getAttribute('data-service');
      if (modalitySelect && selectedService) {
        modalitySelect.value = selectedService;
      }
    });
  });

  // 6. Envio do formulário direto para o WhatsApp (44 99964-2229)
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const feedbackText = document.getElementById('feedback-text');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const WHATSAPP_NUMBER = '5544999642229';

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = document.getElementById('name').value.trim();
      const userPhoneVal = document.getElementById('whatsapp').value.trim();
      const modalityVal = document.getElementById('modality').value;
      const goalVal = document.getElementById('goal').value.trim();

      const messageLines = [
        `Olá, Teacher Camila! 👋`,
        `Vim pelo seu site e gostaria de agendar uma aula experimental de inglês.`,
        ``,
        `*Nome:* ${nameVal}`,
        `*WhatsApp:* ${userPhoneVal}`,
        `*Modalidade escolhida:* ${modalityVal}`
      ];

      if (goalVal) {
        messageLines.push(`*Meu objetivo:* ${goalVal}`);
      }

      const encodedMessage = encodeURIComponent(messageLines.join('\n'));
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

      feedbackText.textContent = `Perfeito, ${nameVal}! Abrimos o WhatsApp com os seus dados preenchidos (${modalityVal}) para você enviar direto para a Teacher Camila.`;
      
      contactForm.classList.add('hidden');
      formFeedback.classList.remove('hidden');

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      contactForm.reset();
      formFeedback.classList.add('hidden');
      contactForm.classList.remove('hidden');
    });
  }
});