document.addEventListener('DOMContentLoaded', () => {
  
  // 1. PRELOADER CONTROLLER
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 1200);
  });
  // Fallback for preloader
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
    }
  }, 3000);


  // 2. THEME SYNC LOGIC
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;
  
  // Retrieve theme or default to dark (which means no light class)
  const activeTheme = localStorage.getItem('theme') || 'dark';
  if (activeTheme === 'light') {
    htmlRoot.classList.add('light');
  } else {
    htmlRoot.classList.remove('light');
  }

  themeToggleBtn.addEventListener('click', () => {
    htmlRoot.classList.toggle('light');
    const newTheme = htmlRoot.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
  });


  // 3. RESPONSIVE NAVIGATION MOBILE DRAWER
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('nav-links');
  const navAnchorTags = document.querySelectorAll('.nav-links a');

  hamburger.addEventListener('click', () => {
    navLinksList.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    if (navLinksList.classList.contains('open')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  });

  navAnchorTags.forEach(anchor => {
    anchor.addEventListener('click', () => {
      navLinksList.classList.remove('open');
      const icon = hamburger.querySelector('i');
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    });
  });


  // 4. ANIMATED TYPING LOOP
  const roles = [
    'Computer Science Student',
    'Frontend Developer',
    'Java Developer',
    'Problem Solver'
  ];
  let roleIdx = 0;
  let textIdx = 0;
  let isDeleting = false;
  const typistElement = document.getElementById('typing-text');
  
  function runTypingLoop() {
    const currentWord = roles[roleIdx];
    
    if (isDeleting) {
      typistElement.textContent = currentWord.substring(0, textIdx - 1);
      textIdx--;
    } else {
      typistElement.textContent = currentWord.substring(0, textIdx + 1);
      textIdx++;
    }

    let delay = isDeleting ? 40 : 100;

    if (!isDeleting && textIdx === currentWord.length) {
      delay = 1800; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && textIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 500; // Break before typing next word
    }

    setTimeout(runTypingLoop, delay);
  }
  
  if (typistElement) {
    setTimeout(runTypingLoop, 1000);
  }


  // 5. CUSTOM POSITION FOLLOW CURSOR (DESKTOP ONLY)
  const cursorFollower = document.getElementById('cursor-follower');
  const cursorDot = document.getElementById('cursor-dot');
  
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  if (isTouchDevice) {
    if (cursorFollower) cursorFollower.style.display = 'none';
    if (cursorDot) cursorDot.style.display = 'none';
  } else {
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX;
      const y = e.clientY;
      
      // Update dot directly
      cursorDot.style.left = `${x}px`;
      cursorDot.style.top = `${y}px`;
      
      // Follower delayed/smoothed transition
      cursorFollower.animate({
        left: `${x}px`,
        top: `${y}px`
      }, { duration: 150, fill: 'forwards' });
    });
  }


  // 6. SCROLL TRACKERS (PROGRESS BAR & BACK-TO-TOP & HEADER SHADOW)
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;

    // A. Header scrolled background
    if (currentScroll > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // B. Progress Indicator Width
    if (totalHeight > 0) {
      const percentage = (currentScroll / totalHeight) * 100;
      progressBar.style.width = `${percentage}%`;
    }

    // C. Back To Top Visibility Toggle
    if (currentScroll > 600) {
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


  // 7. ACTIVE NAVIGATION ANCHOR LINK TRACKER
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120; // offset navbar height
      const sectionId = section.getAttribute('id');
      const navAnchor = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
      
      if (navAnchor) {
        if (currentScrollY > sectionTop && currentScrollY <= sectionTop + sectionHeight) {
          navAnchor.classList.add('active');
        } else {
          navAnchor.classList.remove('active');
        }
      }
    });
  });


  // 8. PROJECT DYNAMIC FILTERING
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from peers
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterVal === 'all' || cardCategory === filterVal) {
          card.style.display = 'flex';
          // Custom microfade transition
          card.animate([
            { opacity: 0, transform: 'scale(0.97)' },
            { opacity: 1, transform: 'scale(1)' }
          ], { duration: 300, fill: 'forwards' });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  // 9. SKILLS VALUE FILL INTERSECTION OBSERVER
  const skillsSection = document.getElementById('skills');
  const skillBars = document.querySelectorAll('.skill-bar');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillBars.forEach(bar => {
          const targetPercent = bar.getAttribute('data-level');
          bar.style.width = `${targetPercent}%`;
        });
        // Stop observing once loaded
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (skillsSection) {
    skillObserver.observe(skillsSection);
  }


  // 10. GLASSMORPHISM CONTACT FORM SUBMISSIONS (EMAILJS SKELETON)
  const contactForm = document.getElementById('contact-form');
  const successNotification = document.getElementById('success-notif');
  const errorNotification = document.getElementById('error-notif');
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Quick validation
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const subject = document.getElementById('form-subject').value;
    const message = document.getElementById('form-message').value;

    if (!name || !email || !subject || !message) return;

    // Loading State
    const textNode = submitBtn.querySelector('span');
    const iconNode = submitBtn.querySelector('i');
    
    const originalText = textNode.textContent;
    textNode.textContent = 'Sending Message...';
    iconNode.className = 'fa-solid fa-spinner fa-spin';
    submitBtn.disabled = true;

    successNotification.style.display = 'none';
    errorNotification.style.display = 'none';

    // Mock EmailJS trigger
    // Swap this with real credentials in production
    const serviceId = 'service_default';
    const templateId = 'template_contact';
    const publicKey = 'YOUR_EMAILJS_PUBLIC_KEY';

    if (publicKey === 'YOUR_EMAILJS_PUBLIC_KEY') {
      // Mock Success Callback for preview testing
      setTimeout(() => {
        textNode.textContent = originalText;
        iconNode.className = 'fa-solid fa-paper-plane';
        submitBtn.disabled = false;
        
        successNotification.style.display = 'flex';
        contactForm.reset();
        
        setTimeout(() => {
          successNotification.style.display = 'none';
        }, 5000);
      }, 1500);
    } else {
      // Real EmailJS Send
      emailjs.send(serviceId, templateId, {
        from_name: name,
        reply_to: email,
        subject: subject,
        message: message
      }, publicKey)
      .then(() => {
        textNode.textContent = originalText;
        iconNode.className = 'fa-solid fa-paper-plane';
        submitBtn.disabled = false;
        successNotification.style.display = 'flex';
        contactForm.reset();
        
        setTimeout(() => {
          successNotification.style.display = 'none';
        }, 5000);
      })
      .catch((err) => {
        console.error('EmailJS Error:', err);
        textNode.textContent = originalText;
        iconNode.className = 'fa-solid fa-paper-plane';
        submitBtn.disabled = false;
        errorNotification.style.display = 'flex';
        
        setTimeout(() => {
          errorNotification.style.display = 'none';
        }, 5000);
      });
    }
  });

});
