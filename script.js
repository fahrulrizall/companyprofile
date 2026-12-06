/* =========================================================
   Codart Solutions — Vanilla JS Interactivity
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons from CDN
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  initNavbar();
  initScrollReveal();
  initCounters();
  initPortfolioFilter();
  initProjectModal();
  initTestimonialSlider();
  initAccordion();
  initContactForm();
  initBackToTop();
});

/* ================= NAVBAR & MOBILE MENU ================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  // Sticky shadow on scroll
  const handleScroll = () => {
    if (window.scrollY > 16) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Active nav link highlight based on scroll position
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ================= SCROLL REVEAL ================= */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => revealObserver.observe(el));
}

/* ================= ANIMATED COUNTERS ================= */
function initCounters() {
  const counters = document.querySelectorAll('.stat-item__number[data-target]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => counterObserver.observe(el));
}

/* ================= PORTFOLIO FILTER ================= */
function initPortfolioFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
}

/* ================= PROJECT DETAIL MODAL ================= */
const PROJECTS_DATA = {
  nusantarapay: {
    category: 'Web App • Fintech',
    title: 'NusantaraPay Merchant Dashboard',
    client: 'Klien: PT NusantaraPay Digital Indonesia',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1100&q=80',
    challenge:
      'Merchant kesulitan memantau rekonsiliasi transaksi lintas kanal pembayaran secara real-time, menyebabkan keterlambatan pencairan dana hingga 2 hari kerja.',
    solution:
      'Kami membangun dashboard web berbasis arsitektur event-driven dengan analitik arus kas otomatis, deteksi anomali, dan sistem payout terintegrasi API perbankan.',
    impact: '+64% kecepatan settlement & 99.98% uptime saat puncak transaksi.',
    stack: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'Redis', 'AWS']
  },
  medikacloud: {
    category: 'Mobile App • Healthtech',
    title: 'MedikaCloud Telemedicine App',
    client: 'Klien: MedikaCloud Healthcare Group',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1100&q=80',
    challenge:
      'Pasien di kota tier-2 membutuhkan akses konsultasi dokter spesialis dan pengantaran obat resep yang aman, cepat, serta patuh terhadap enkripsi data medis.',
    solution:
      'Merancang dan mengembangkan aplikasi iOS & Android berbasis Flutter dengan fitur video call latensi rendah, e-prescription terenkripsi, dan pelacakan kurir apotek.',
    impact: '4.9★ rating pengguna dengan 120.000+ konsultasi sukses di tahun pertama.',
    stack: ['Flutter', 'Node.js', 'WebRTC', 'PostgreSQL', 'GCP']
  },
  karyalogistik: {
    category: 'Enterprise • Logistics ERP',
    title: 'KaryaLogistik Fleet & Warehouse ERP',
    client: 'Klien: PT KaryaLogistik Nusantara',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=80',
    challenge:
      'Pengelolaan 18 gudang dan 350 armada masih terpecah di berbagai spreadsheet sehingga sering terjadi selisih stok dan keterlambatan jadwal kirim.',
    solution:
      'Membangun sistem ERP kustom terpusat dengan integrasi GPS telematics, barcode scanning gudang, optimasi rute otomatis, dan modul invoicing terpadu.',
    impact: 'Penghematan 38% biaya operasional dan akurasi stok mencapai 99.4%.',
    stack: ['React', 'NestJS', 'Python', 'PostgreSQL', 'Docker']
  },
  eduverve: {
    category: 'UI/UX • Edutech',
    title: 'EduVerve Learning Platform Redesign',
    client: 'Klien: EduVerve Indonesia',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1100&q=80',
    challenge:
      'Tingkat penyelesaian kelas online stagnan di angka 28% akibat navigasi yang rumit dan pengalaman belajar mobile yang kurang ramah.',
    solution:
      'Melakukan riset mendalam terhadap 60+ pelajar, merancang ulang arsitektur informasi, menambahkan micro-gamification, serta menyusun 140+ komponen Design System di Figma.',
    impact: '+52% retensi siswa aktif dan peningkatan penyelesaian kursus menjadi 67%.',
    stack: ['Figma', 'Design System', 'User Research', 'Prototyping']
  },
  artharetail: {
    category: 'Web App • Omnichannel Retail',
    title: 'ArthaRetail Omnichannel Commerce',
    client: 'Klien: ArthaRetail Group',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=80',
    challenge:
      'Website e-commerce lama lambat di perangkat seluler dan stok tidak sinkron dengan sistem POS di 45 gerai fisik.',
    solution:
      'Mengembangkan storefront headless berkecepatan tinggi yang tersinkronisasi real-time dengan POS toko, mendukung fitur Click & Collect serta poin loyalitas terpadu.',
    impact: '3.2x kenaikan konversi checkout dengan waktu muat halaman < 1.2 detik.',
    stack: ['Next.js', 'GraphQL', 'Node.js', 'Elasticsearch', 'Cloudflare']
  },
  sinartech: {
    category: 'Mobile App • CleanTech IoT',
    title: 'SinarTech Smart Energy IoT',
    client: 'Klien: SinarTech Energy Solutions',
    image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=1100&q=80',
    challenge:
      'Pengguna panel surya rumahan dan industri membutuhkan cara mudah untuk memantau produksi listrik, kesehatan baterai, dan penghematan tagihan secara langsung.',
    solution:
      'Membangun aplikasi mobile IoT dengan protokol MQTT real-time, visualisasi grafik konsumsi energi harian, serta notifikasi prediktif pemeliharaan perangkat.',
    impact: '50.000+ perangkat aktif terhubung dengan latensi pembaruan data < 2 detik.',
    stack: ['React Native', 'MQTT', 'Go', 'TimescaleDB', 'AWS IoT']
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalClient = document.getElementById('modalClient');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalSolution = document.getElementById('modalSolution');
  const modalImpact = document.getElementById('modalImpact');
  const modalStack = document.getElementById('modalStack');

  const openModal = (projectId) => {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalClient.textContent = data.client;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;
    modalImpact.textContent = data.impact;

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openProject));
  });

  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* ================= TESTIMONIAL SLIDER ================= */
function initTestimonialSlider() {
  const slider = document.getElementById('testimonialSlider');
  if (!slider) return;

  const cards = slider.querySelectorAll('.testimonial-card');
  const dots = slider.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');

  let current = 0;
  let timer = null;

  const showSlide = (index) => {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => card.classList.toggle('is-active', i === current));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
  };

  const startAuto = () => {
    stopAuto();
    timer = setInterval(() => showSlide(current + 1), 6500);
  };

  const stopAuto = () => {
    if (timer) clearInterval(timer);
  };

  prevBtn?.addEventListener('click', () => {
    showSlide(current - 1);
    startAuto();
  });

  nextBtn?.addEventListener('click', () => {
    showSlide(current + 1);
    startAuto();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slide));
      startAuto();
    });
  });

  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  startAuto();
}

/* ================= FAQ ACCORDION ================= */
function initAccordion() {
  const items = document.querySelectorAll('.accordion__item');
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.accordion__trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ================= CONTACT FORM ================= */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const pills = document.querySelectorAll('#servicePills .pill-choice');
  const hiddenService = document.getElementById('selectedService');
  const statusEl = document.getElementById('formStatus');

  if (!form) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('is-selected'));
      pill.classList.add('is-selected');
      hiddenService.value = pill.dataset.value;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const service = hiddenService.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      statusEl.textContent = 'Mohon lengkapi nama, email, dan deskripsi proyek Anda.';
      statusEl.className = 'form-status is-error';
      return;
    }

    if (!emailRegex.test(email)) {
      statusEl.textContent = 'Format alamat email tidak valid. Mohon periksa kembali.';
      statusEl.className = 'form-status is-error';
      return;
    }

    statusEl.textContent = `Terima kasih, ${name}! Permintaan konsultasi layanan ${service} Anda telah diterima. Tim Codart Solutions akan menghubungi Anda dalam 1x24 jam kerja.`;
    statusEl.className = 'form-status is-success';
    form.reset();

    // Reset default pill selection
    pills.forEach((p, idx) => p.classList.toggle('is-selected', idx === 0));
    hiddenService.value = pills[0]?.dataset.value || 'Web Development';
  });
}

/* ================= BACK TO TOP ================= */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggle = () => {
    btn.classList.toggle('is-visible', window.scrollY > 500);
  };

  window.addEventListener('scroll', toggle, { passive: true });
  toggle();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
