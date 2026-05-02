/* ============================================================
   NEXUS SOFTWARE — Main JavaScript
   ============================================================ */

// ── CONFIGURATION ────────────────────────────────────────────
const CONFIG = {
  whatsappNumber: '+94760785715', // Change to your WhatsApp number
  whatsappDefaultMsg: "Hello, I want to know more about your services",
  typingWords: ['Web Applications', 'Software Solutions', 'POS Systems', 'UI/UX Designs', 'Digital Products'],
};

// ── PAGE LOADER ──────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 600);
    }
  }, 1200);
});

// ── NAVBAR SCROLL EFFECT ─────────────────────────────────────
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }
});

// ── SCROLL TO TOP ────────────────────────────────────────────
const scrollTopEl = document.querySelector('.scroll-top');
if (scrollTopEl) {
  scrollTopEl.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── HAMBURGER MENU ───────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── ACTIVE NAV LINK ──────────────────────────────────────────
(function setActiveNav() {
  const links = document.querySelectorAll('.nav-links a, .mobile-nav a');
  const page = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// ── TYPING EFFECT ────────────────────────────────────────────
(function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const words = CONFIG.typingWords;
  let wordIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = words[wordIdx];
    if (deleting) {
      el.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        setTimeout(type, 400);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        deleting = true;
        setTimeout(type, 1600);
        return;
      }
    }
    setTimeout(type, deleting ? 60 : 90);
  }
  type();
})();

// ── COUNTER ANIMATION ────────────────────────────────────────
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 60;
  const update = () => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + suffix;
    if (current < target) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ── SCROLL REVEAL ────────────────────────────────────────────
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Counter trigger
        const counter = entry.target.querySelector('.stat-number[data-count]');
        if (counter) {
          const target = parseInt(counter.dataset.count);
          const suffix = counter.dataset.suffix || '';
          animateCounter(counter, target, suffix);
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => observer.observe(el));

  // Also observe stat numbers individually
  document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounter(el, parseInt(el.dataset.count), el.dataset.suffix || '');
        obs.unobserve(el);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
  });
})();

// ── PROJECT FILTER ───────────────────────────────────────────
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.style.transition = 'opacity 0.3s, transform 0.3s';
        if (match) {
          card.style.display = 'block';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });
})();

// ── WHATSAPP FLOATING BUTTON ─────────────────────────────────
(function initWhatsApp() {
  const btn = document.querySelector('.whatsapp-float');
  if (btn) {
    btn.addEventListener('click', () => {
      const msg = encodeURIComponent(CONFIG.whatsappDefaultMsg);
      window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`, '_blank');
    });
  }
})();

// ── CONTACT FORM → WHATSAPP ──────────────────────────────────
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();
    if (!name || !email || !message) return;

    const text = `*New Enquiry from ${name}*\nEmail: ${email}\n\n${message}`;
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    form.reset();
    showFormSuccess();
  });
})();

function showFormSuccess() {
  const msg = document.createElement('div');
  msg.style.cssText = `
    position:fixed;top:24px;right:24px;z-index:9999;
    background:linear-gradient(135deg,#4f46e5,#a855f7);
    color:white;padding:14px 24px;border-radius:12px;
    font-family:'DM Sans',sans-serif;font-size:0.9rem;font-weight:500;
    box-shadow:0 8px 24px rgba(79,70,229,0.35);
    animation:slideIn 0.4s ease;
  `;
  msg.textContent = '✓ Message sent to WhatsApp!';
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 4000);
}

// ── CHATBOT ───────────────────────────────────────────────────
(function initChatbot() {
  const btn = document.querySelector('.chat-float-btn');
  const win = document.querySelector('.chatbot-window');
  const closeBtn = document.querySelector('.chat-close');
  const input = document.querySelector('.chat-input');
  const sendBtn = document.querySelector('.chat-send');
  const messagesEl = document.querySelector('.chat-messages');
  if (!btn || !win) return;

  const responses = {
    greetings: ['hello','hi','hey','good morning','good afternoon','howdy'],
    services: ['service','services','what do you do','offer','provide','build','develop'],
    pricing: ['price','cost','pricing','how much','rate','budget','quote'],
    contact: ['contact','reach','phone','email','whatsapp','location','address'],
    about: ['about','company','team','who are you','experience','years'],
    projects: ['project','portfolio','work','example','previous','past'],
    pos: ['pos','point of sale','shop','retail','cashier'],
  };

  const answers = {
    greetings: "Hello! 👋 I'm ALONA AI Assistant. How can I help you today?",
    services: "We offer 5 core services:\n• Web Development\n• Software Development\n• POS System Development\n• UI/UX Design\n• System Development\n\nWould you like to know more about any of these?",
    pricing: "Our pricing depends on your project scope and requirements. We offer flexible packages for startups to enterprises. Please fill the contact form or reach us on WhatsApp for a free quote!",
    contact: "You can reach us via:\n📧 hello@nexussoftware.com\n📱 WhatsApp: +94 76 078 5715 \n📍 Matara, Sri Lanka\n\nOr use the contact form on our Contact page.",
    about: "ALONA Software is a Sri Lankan software company with 1+ years of experience. We've delivered 02+ projects for 100+ clients across industries. Our team specializes in cutting-edge digital solutions.",
    projects: "We have a diverse portfolio! Check out our Projects page to see our work across Web, Software, and UI categories. Each project showcases our commitment to quality.",
    pos: "Our POS systems are custom-built for retail, restaurants, and supermarkets. Features include inventory management, sales reports, multi-user support, and cloud backup. Want to learn more?",
    default: "That's a great question! For detailed information, please reach our team via the Contact page or WhatsApp. We're happy to assist you. 😊",
  };

  btn.addEventListener('click', () => {
    win.classList.toggle('open');
    const badge = btn.querySelector('.chat-badge');
    if (badge) badge.style.display = 'none';
  });
  if (closeBtn) closeBtn.addEventListener('click', () => win.classList.remove('open'));

  function addMsg(text, type) {
    const msg = document.createElement('div');
    msg.classList.add('chat-msg', type);
    msg.innerHTML = text.replace(/\n/g, '<br>');
    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping() {
    const el = document.createElement('div');
    el.classList.add('chat-typing');
    el.id = 'chat-typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return el;
  }

  function getReply(msg) {
    const lower = msg.toLowerCase();
    for (const [key, words] of Object.entries(responses)) {
      if (words.some(w => lower.includes(w))) {
        return answers[key];
      }
    }
    return answers.default;
  }

  function send() {
    const text = (input.value || '').trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    const typing = showTyping();
    setTimeout(() => {
      typing.remove();
      addMsg(getReply(text), 'bot');
    }, 1000 + Math.random() * 800);
  }

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
})();

// ── SMOOTH SCROLL FOR ANCHOR LINKS ──────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── DARK / LIGHT THEME TOGGLE ─────────────────
(function initTheme() {
  const saved = localStorage.getItem('alona-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('alona-theme', next);
      updateThemeIcon(next);
    });
  });
})();

function updateThemeIcon(theme) {
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.innerHTML = theme === 'dark'
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
    btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });
}

// ── IMAGE UPLOAD — WHY CHOOSE US ─────────────
(function initWhyChooseUpload() {
  document.querySelectorAll('.why-choose-img-upload input[type="file"]').forEach(input => {
    input.addEventListener('change', function() {
      const file = this.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = e => {
        const wrap = this.closest('.why-choose-img-upload');
        let img = wrap.querySelector('.wc-preview');
        if (!img) { img = document.createElement('img'); img.className='wc-preview'; wrap.appendChild(img); }
        img.src = e.target.result;
        img.style.display = 'block';
        const placeholder = wrap.querySelector('.why-choose-placeholder');
        if (placeholder) placeholder.style.display = 'none';
      };
      reader.readAsDataURL(file);
    });
  });
})();

// ── IMAGE UPLOAD — TEAM MEMBERS ──────────────
(function initTeamUpload() {
  document.querySelectorAll('.team-img-upload-wrap input[type="file"]').forEach(input => {
    input.addEventListener('change', function() {
      const file = this.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = e => {
        const wrap = this.closest('.team-img-upload-wrap');
        let img = wrap.querySelector('.uploaded-team-img');
        if (!img) { img = document.createElement('img'); img.className='uploaded-team-img'; wrap.appendChild(img); }
        img.src = e.target.result;
        const placeholder = wrap.querySelector('.team-img-placeholder');
        if (placeholder) placeholder.style.opacity = '0';
      };
      reader.readAsDataURL(file);
    });
  });
})();

// ── IMAGE UPLOAD — PROJECTS ──────────────────
(function initProjectUpload() {
  document.querySelectorAll('.project-img-upload-wrap input[type="file"]').forEach(input => {
    input.addEventListener('change', function() {
      const file = this.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = e => {
        const wrap = this.closest('.project-img-upload-wrap');
        let img = wrap.querySelector('.uploaded-proj-img');
        if (!img) { img = document.createElement('img'); img.className='uploaded-proj-img'; wrap.appendChild(img); }
        img.src = e.target.result;
        const placeholder = wrap.querySelector('.project-img-placeholder');
        if (placeholder) placeholder.style.opacity = '0';
      };
      reader.readAsDataURL(file);
    });
  });
})();

// ── LOGO IMAGE UPLOAD ─────────────────────────
(function initLogoUpload() {
  document.querySelectorAll('.logo-upload-wrap input[type="file"]').forEach(input => {
    input.addEventListener('change', function() {
      const file = this.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = e => {
        document.querySelectorAll('.logo-img-preview').forEach(img => {
          img.src = e.target.result;
          img.style.display = 'block';
        });
        document.querySelectorAll('.nav-logo-text-label').forEach(span => span.style.display = 'none');
      };
      reader.readAsDataURL(file);
    });
  });
})();
