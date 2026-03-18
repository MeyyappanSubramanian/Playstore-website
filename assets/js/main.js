// ============================================================
// PLAYSTORE WEBSITE - Main JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  // ---- Theme Toggle ----
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('ps-theme') || 'light';
  applyTheme(savedTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('ps-theme', next);
    });
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggleBtns.forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
      }
    });
  }

  // ---- Dashboard Navigation ----
  // Simple dashboard navigation fix
  document.querySelectorAll('a[href="dashboard.html"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Dashboard link clicked');
      
      // Set access flag and navigate
      sessionStorage.setItem('dashboardAccess', 'true');
      window.location.href = 'dashboard.html';
    });
  });

  // ---- Back to Top ----
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Category Chips (filter) ----
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.addEventListener('click', function () {
      const parent = this.closest('.category-chips');
      if (parent) {
        parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      }
      this.classList.toggle('active');
    });
  });

  // ---- Newsletter Form ----
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        showToast('Subscribed! Thank you ');
        input.value = '';
      }
    });
  });

  // ---- Contact Form ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showToast('Message sent successfully! We\'ll get back to you soon.');
      contactForm.reset();
    });
  }

  // ---- Toast Notification ----
  function showToast(message) {
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toastContainer';
      toastContainer.style.cssText = 'position:fixed;bottom:5rem;right:1.5rem;z-index:9999;';
      document.body.appendChild(toastContainer);
    }
    const toast = document.createElement('div');
    toast.style.cssText = `
      background: #202124; color: white; padding: 0.75rem 1.25rem;
      border-radius: 8px; margin-top: 0.5rem; font-size: 0.9rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3); animation: fadeInUp 0.3s ease;
      border-left: 3px solid #01875f; max-width: 300px;
    `;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3500);
  }

  // ---- Set Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) {
      link.classList.add('active');
    }
  });

  // ---- Animate on Scroll (simple) ----
  const animateEls = document.querySelectorAll('.app-card, .feature-card, .blog-card, .pricing-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    animateEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(15px)';
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      observer.observe(el);
    });
  }

  // ---- Blog Search ----
  const blogSearch = document.getElementById('blogSearch');
  if (blogSearch) {
    blogSearch.addEventListener('input', function () {
      const q = this.value.toLowerCase();
      document.querySelectorAll('.blog-card-item').forEach(card => {
        const title = card.querySelector('.blog-title')?.textContent.toLowerCase() || '';
        card.style.display = title.includes(q) ? '' : 'none';
      });
    });
  }

  // ---- Countdown Timer (coming-soon page) ----
  const launchDate = new Date('2026-12-31T00:00:00');
  function updateCountdown() {
    const now = new Date();
    const diff = launchDate - now;
    if (diff <= 0) return;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val).padStart(2, '0'); };
    set('cd-days', days);
    set('cd-hours', hours);
    set('cd-mins', mins);
    set('cd-secs', secs);
  }
  if (document.getElementById('cd-days')) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ---- 3D Device Mouse Tracking ----
  const hero3dDevices = document.querySelector('.hero-3d-devices');
  if (hero3dDevices) {
    const deviceContainers = hero3dDevices.querySelectorAll('.device-container');
    
    hero3dDevices.addEventListener('mousemove', function(e) {
      const rect = hero3dDevices.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;
      
      const rotateY = (mouseX / rect.width) * 15; // Max 15 degrees
      const rotateX = -(mouseY / rect.height) * 15; // Max 15 degrees
      
      deviceContainers.forEach((device, index) => {
        const delay = index * 0.1;
        const offsetX = mouseX * (0.02 + index * 0.01);
        const offsetY = mouseY * (0.02 + index * 0.01);
        
        device.style.transform = `
          translateX(${offsetX}px) 
          translateY(${offsetY}px) 
          rotateX(${rotateX}deg) 
          rotateY(${rotateY}deg) 
          translateZ(${20 + index * 10}px)
        `;
        device.style.transition = `transform 0.3s ease ${delay}s`;
      });
    });
    
    hero3dDevices.addEventListener('mouseleave', function() {
      deviceContainers.forEach((device, index) => {
        device.style.transform = '';
        device.style.transition = 'transform 0.6s ease';
      });
    });

    // Ensure cursor doesn't interfere with other hero elements
    hero3dDevices.addEventListener('mouseenter', function() {
      document.body.style.cursor = 'default';
    });

    hero3dDevices.addEventListener('mouseleave', function() {
      document.body.style.cursor = '';
    });
  }

  // ---- App Install Button ----
  document.querySelectorAll('.btn-install').forEach(btn => {
    btn.addEventListener('click', function () {
      const orig = this.textContent;
      this.textContent = 'Installing...';
      this.disabled = true;
      setTimeout(() => {
        this.textContent = ' Installed';
        this.classList.add('btn-success');
        this.classList.remove('btn-primary');
      }, 1500);
    });
  });

  // Check if user should be redirected to dashboard after login
  if (sessionStorage.getItem('returnToDashboard')) {
    sessionStorage.removeItem('returnToDashboard');
    if (sessionStorage.getItem('isLoggedIn') || localStorage.getItem('isLoggedIn')) {
      window.location.href = 'dashboard.html';
    }
  }
});