/* ==========================================================================
   PREMIUM PORTFOLIO JAVASCRIPT - SWETHA J
   Artificial Intelligence & Data Science Student Portfolio
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Systems
  initThemeEngine();
  initNeuralCanvas();
  initTypewriter();
  initIntersectionObserver();
  initContactSystems();
  initScrollSpy();
});

/* --------------------------------------------------------------------------
   1. DARK / LIGHT THEME ENGINE
   -------------------------------------------------------------------------- */
function initThemeEngine() {
  const themeToggle = document.getElementById('theme-toggle');
  const toggleIcon = themeToggle.querySelector('i');
  
  // Check for saved theme preference, otherwise default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Apply theme attribute
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Animate icon swap
    toggleIcon.style.transform = 'scale(0) rotate(90deg)';
    setTimeout(() => {
      updateThemeIcon(newTheme);
      toggleIcon.style.transform = 'scale(1) rotate(0deg)';
    }, 200);
  });

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      toggleIcon.className = 'fas fa-moon';
      themeToggle.setAttribute('aria-label', 'Switch to Dark Mode');
    } else {
      toggleIcon.className = 'fas fa-sun';
      themeToggle.setAttribute('aria-label', 'Switch to Light Mode');
    }
  }
}

/* --------------------------------------------------------------------------
   2. NEURAL NETWORK CANVAS PARTICLES
   -------------------------------------------------------------------------- */
function initNeuralCanvas() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  let animationId;
  
  // Mouse position tracker
  const mouse = {
    x: null,
    y: null,
    radius: 120 // Proximity connection radius
  };

  window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Scale canvas based on screen density and size
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  // Particle Class
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
      this.baseAlpha = Math.random() * 0.4 + 0.1;
      this.alpha = this.baseAlpha;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color.replace('ALPHA', this.alpha.toFixed(2));
      ctx.fill();
    }

    update() {
      // Boundaries check
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }

      // Move particle
      this.x += this.directionX;
      this.y += this.directionY;

      // Mouse interactive behavior (fade in and swell slightly when mouse is near)
      if (mouse.x != null && mouse.y != null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          const factor = (mouse.radius - distance) / mouse.radius;
          this.alpha = Math.min(0.8, this.baseAlpha + factor * 0.5);
        } else {
          this.alpha = this.baseAlpha;
        }
      } else {
        this.alpha = this.baseAlpha;
      }

      this.draw();
    }
  }

  // Populate network nodes
  function initParticles() {
    particlesArray = [];
    // Adjust density based on screen dimensions to optimize CPU load
    let numberOfParticles = Math.floor((canvas.width * canvas.height) / 11000);
    numberOfParticles = Math.min(numberOfParticles, 120); // Cap nodes for performance
    
    // Check current theme colors
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const primaryRGB = isDark ? '255, 0, 127' : '124, 58, 237'; // Neon Pink (Dark) / Purple (Light)
    const secondaryRGB = isDark ? '0, 243, 255' : '13, 148, 136'; // Neon Cyan (Dark) / Teal (Light)
    
    for (let i = 0; i < numberOfParticles; i++) {
      let size = Math.random() * 2 + 1.5;
      let x = Math.random() * (canvas.width - size * 2) + size;
      let y = Math.random() * (canvas.height - size * 2) + size;
      
      // Speed adjustments
      let directionX = (Math.random() * 0.4) - 0.2;
      let directionY = (Math.random() * 0.4) - 0.2;
      
      // Alternate node colors between purple and cyan accents
      let colorRGB = Math.random() > 0.5 ? primaryRGB : secondaryRGB;
      let color = `rgba(${colorRGB}, ALPHA)`;

      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  // Paint neural filaments between nearby nodes
  function connectParticles() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const filamentRGB = isDark ? '157, 0, 255' : '161, 161, 170'; // Translucent glowing violet (Dark) / Soft silver (Light)
    
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        // Draw line if distance is small
        if (distance < 110) {
          let alphaFactor = (110 - distance) / 110;
          let opacity = (alphaFactor * 0.15).toFixed(3);
          
          ctx.strokeStyle = `rgba(${filamentRGB}, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }

      // Optional: Draw delicate neural lines directly connecting mouse cursor to close nodes
      if (mouse.x != null && mouse.y != null) {
        let dx = particlesArray[a].x - mouse.x;
        let dy = particlesArray[a].y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          let alphaFactor = (mouse.radius - distance) / mouse.radius;
          let opacity = (alphaFactor * 0.2).toFixed(3);
          
          ctx.strokeStyle = `rgba(${filamentRGB}, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connectParticles();
    animationId = requestAnimationFrame(animate);
  }

  // Watch for theme flips to reseed matching color nodes
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.attributeName === 'data-theme') {
        initParticles();
      }
    });
  });
  observer.observe(document.documentElement, { attributes: true });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();
}

/* --------------------------------------------------------------------------
   3. CUSTOM TYPEWRITER FOR HERO ROLES
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const target = document.getElementById('typewriter');
  if (!target) return;

  const roles = [
    "AI & Data Science Student",
    "Machine Learning Enthusiast",
    "Full Stack Developer",
    "AI Project Developer"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isErasing = false;
  
  function type() {
    const currentText = roles[roleIndex];
    
    if (isErasing) {
      target.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      target.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }
    
    // Add blinking cursor
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.textContent = '|';
    target.appendChild(cursor);

    let typingSpeed = isErasing ? 40 : 80;

    if (!isErasing && charIndex === currentText.length) {
      // Pause at full word
      typingSpeed = 2200;
      isErasing = true;
    } else if (isErasing && charIndex === 0) {
      isErasing = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 1000);
}

/* --------------------------------------------------------------------------
   4. INTERSECTION OBSERVER ANIMATIONS (REVEAL, SKILLS, STATS)
   -------------------------------------------------------------------------- */
function initIntersectionObserver() {
  // 4a. Section Scroll Reveal
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 4b. Dynamic Skills Progress Fills
  const skillsSection = document.getElementById('skills');
  const skillBars = document.querySelectorAll('.skill-progress-bar');
  
  if (skillsSection && skillBars.length > 0) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillBars.forEach(bar => {
            const targetVal = bar.getAttribute('data-progress');
            bar.style.width = `${targetVal}%`;
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    
    skillsObserver.observe(skillsSection);
  }

  // 4c. Interactive Counter Increments
  const achievementsSection = document.getElementById('achievements');
  const counterElements = document.querySelectorAll('.counter-number');
  
  if (achievementsSection && counterElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counterElements.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // milliseconds
            const startTimestamp = performance.now();
            
            function updateCounter(now) {
              const elapsed = now - startTimestamp;
              const progress = Math.min(elapsed / duration, 1);
              
              // Smooth cubic deceleration easing
              const easeProgress = 1 - Math.pow(1 - progress, 3);
              const currentValue = Math.floor(easeProgress * target);
              
              counter.textContent = currentValue + (counter.getAttribute('data-suffix') || '');
              
              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                counter.textContent = target + (counter.getAttribute('data-suffix') || '');
              }
            }
            
            requestAnimationFrame(updateCounter);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    
    counterObserver.observe(achievementsSection);
  }
}

/* --------------------------------------------------------------------------
   5. CONTACT & UTILITY SYSTEMS (FORMS, CLIPBOARD, BACK-TO-TOP)
   -------------------------------------------------------------------------- */
function initContactSystems() {
  // 5a. Scroll Back-to-Top Button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 5b. Clipboard Quick Copy
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const valToCopy = btn.getAttribute('data-copy');
      
      navigator.clipboard.writeText(valToCopy).then(() => {
        // Toggle active visual feedback state
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i class="fas fa-check"></i> Copied!`;
        btn.style.color = '#10b981';
        
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.color = '';
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy to clipboard:', err);
      });
    });
  });

  // 5c. Floating Labels input focus aesthetics & Form Validation
  const textInputs = document.querySelectorAll('.form-control-premium');
  textInputs.forEach(input => {
    // Check if input is initially filled
    if (input.value.trim() !== '') {
      input.placeholder = '';
    }
    
    input.addEventListener('focus', () => {
      input.placeholder = '';
    });
    
    input.addEventListener('blur', () => {
      if (input.value.trim() === '') {
        input.placeholder = ' '; // Trigger CSS :placeholder-shown selector
      }
    });
  });

  // 5d. Form Submit Animation & Success Mock
  const contactForm = document.getElementById('portfolioContactForm');
  const formStatus = document.getElementById('form-status-msg');
  
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      
      const nameInput = document.getElementById('clientName');
      const emailInput = document.getElementById('clientEmail');
      const messageInput = document.getElementById('clientMessage');
      
      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        formStatus.className = 'form-status success animate__animated animate__fadeInUp'; // Use styling classes
        formStatus.style.background = 'rgba(219, 68, 55, 0.12)';
        formStatus.style.color = '#db4437';
        formStatus.style.border = '1px solid rgba(219, 68, 55, 0.3)';
        formStatus.innerHTML = `<i class="fas fa-circle-exclamation"></i> Please fill in all required fields.`;
        formStatus.style.display = 'block';
        return;
      }
      
      // Animate to loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending message...`;
      submitBtn.style.opacity = '0.85';
      
      // Store message in Local Storage
      const timestamp = new Date().toLocaleString();
      let messages = [];
      try {
        messages = JSON.parse(localStorage.getItem('portfolio_messages')) || [];
      } catch (err) {
        messages = [];
      }
      
      messages.unshift({
        id: Date.now(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim(),
        date: timestamp
      });
      
      localStorage.setItem('portfolio_messages', JSON.stringify(messages));
      
      // Simulate API post response delay
      setTimeout(() => {
        submitBtn.innerHTML = `<i class="fas fa-check-circle"></i> Message Sent!`;
        submitBtn.style.background = '#10b981';
        
        // Show success alert
        formStatus.className = 'form-status success animate__animated animate__fadeInUp';
        formStatus.style.background = 'rgba(16, 185, 129, 0.12)';
        formStatus.style.color = '#10b981';
        formStatus.style.border = '1px solid rgba(16, 185, 129, 0.3)';
        formStatus.innerHTML = `<i class="fas fa-magic"></i> Thank you! Your message has been sent successfully and saved to your Inbox.`;
        formStatus.style.display = 'block';
        
        // Reset form
        contactForm.reset();
        
        // Restore button state after 3s
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
          submitBtn.style.background = '';
          submitBtn.style.opacity = '';
          
          // Fade status away
          formStatus.className = 'form-status success animate__animated animate__fadeOutDown';
          setTimeout(() => {
            formStatus.style.display = 'none';
          }, 600);
        }, 4000);
        
      }, 1500);
    });
  }

  // Initialize Inbox Dashboard Systems
  initInboxDashboard();
}

/* --------------------------------------------------------------------------
   6. DYNAMIC SCROLLSPY (NAV ACTIVE STATES)
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
  if (sections.length === 0 || navLinks.length === 0) return;
  
  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // Offset for sticky navbar height
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

/* --------------------------------------------------------------------------
   7. MESSAGE INBOX LOCAL STORAGE ADMIN ENGINE
   -------------------------------------------------------------------------- */
function initInboxDashboard() {
  const viewBtn = document.getElementById('viewMessagesBtn');
  const authSection = document.getElementById('inboxAuthSection');
  const contentSection = document.getElementById('inboxContentSection');
  const passcodeField = document.getElementById('inboxPasscode');
  const authBtn = document.getElementById('inboxAuthBtn');
  const authError = document.getElementById('inboxAuthError');
  const clearAllBtn = document.getElementById('clearAllMessagesBtn');
  const messagesModalEl = document.getElementById('messagesModal');

  if (!viewBtn || !messagesModalEl) return;

  const messagesModal = new bootstrap.Modal(messagesModalEl);

  // Open inbox dashboard
  viewBtn.addEventListener('click', (e) => {
    e.preventDefault();
    authSection.style.display = 'block';
    contentSection.style.display = 'none';
    passcodeField.value = '';
    authError.style.display = 'none';
    messagesModal.show();
  });

  // Unlock password validation
  authBtn.addEventListener('click', () => {
    const code = passcodeField.value.trim();
    if (code === 'swetha123' || code === 'admin') {
      authSection.style.display = 'none';
      contentSection.style.display = 'block';
      loadInboxMessages();
    } else {
      authError.style.display = 'block';
    }
  });

  // Support pressing enter key
  passcodeField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      authBtn.click();
    }
  });

  // Clear all messages
  clearAllBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete all stored messages? This cannot be undone.')) {
      localStorage.setItem('portfolio_messages', JSON.stringify([]));
      loadInboxMessages();
    }
  });

  function loadInboxMessages() {
    const container = document.getElementById('inboxMessagesContainer');
    const countText = document.getElementById('inboxCountText');
    
    let messages = [];
    try {
      messages = JSON.parse(localStorage.getItem('portfolio_messages')) || [];
    } catch (err) {
      messages = [];
    }
    
    countText.textContent = `${messages.length} Message${messages.length === 1 ? '' : 's'} Stored`;
    
    if (messages.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5 text-muted">
          <i class="far fa-folder-open mb-2" style="font-size: 2.5rem; display:block;"></i>
          <span>No messages submitted yet.</span>
        </div>
      `;
      return;
    }
    
    container.innerHTML = messages.map(msg => `
      <div class="p-3 rounded-4 text-start position-relative animate__animated animate__fadeIn" style="background: rgba(255,255,255,0.02); border: 1px solid var(--card-border); margin-bottom: 10px;">
        <button class="delete-msg-btn text-danger position-absolute" data-id="${msg.id}" style="top: 15px; right: 15px; background:transparent; border:none; cursor:pointer;" title="Delete message">
          <i class="fas fa-trash-can"></i>
        </button>
        <div class="mb-2" style="font-size: 0.85rem; color: var(--text-muted);">
          <strong class="text-white"><i class="fas fa-user me-1 text-gradient"></i>${escapeHTML(msg.name)}</strong> 
          &lt;<a href="mailto:${msg.email}" class="text-secondary hover-primary" style="text-decoration: underline;">${escapeHTML(msg.email)}</a>&gt;
        </div>
        <p class="text-white mb-2" style="font-size: 0.92rem; white-space: pre-wrap; line-height: 1.5; opacity: 0.95;">${escapeHTML(msg.message)}</p>
        <div class="text-end" style="font-size: 0.72rem; color: var(--text-muted);">
          <i class="far fa-clock me-1"></i>${msg.date}
        </div>
      </div>
    `).join('');
    
    // Attach single delete listeners
    container.querySelectorAll('.delete-msg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idToDelete = parseInt(btn.getAttribute('data-id'), 10);
        deleteMessage(idToDelete);
      });
    });
  }

  function deleteMessage(id) {
    let messages = [];
    try {
      messages = JSON.parse(localStorage.getItem('portfolio_messages')) || [];
    } catch (err) {
      messages = [];
    }
    messages = messages.filter(msg => msg.id !== id);
    localStorage.setItem('portfolio_messages', JSON.stringify(messages));
    loadInboxMessages();
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
}
