/* ================================
   THE LITERARY HAVEN — JavaScript
   ================================ */

(function () {
  'use strict';

  /* ---- Navbar scroll effect ---- */
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ---- Hamburger menu ---- */
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---- Hero particles ---- */
  const particlesContainer = document.getElementById('hero-particles');
  const PARTICLE_COUNT = 30;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 3 + 1;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 20 + 12;
    p.style.cssText = `
      left: ${left}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    particlesContainer.appendChild(p);
  }

  /* ---- Books filter ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const bookCards = document.querySelectorAll('.book-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      bookCards.forEach(card => {
        if (filter === 'all' || card.dataset.genre === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fade-up 0.4s ease both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ---- Quote rotator ---- */
  const quotes = [
    {
      text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      author: "Jane Austen",
      source: "Pride and Prejudice, 1813"
    },
    {
      text: "To be, or not to be, that is the question: whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune, or to take arms against a sea of troubles.",
      author: "William Shakespeare",
      source: "Hamlet, 1601"
    },
    {
      text: "I am no bird; and no net ensnares me: I am a free human being with an independent will.",
      author: "Charlotte Brontë",
      source: "Jane Eyre, 1847"
    },
    {
      text: "Whatever our souls are made of, his and mine are the same; and Linton's is as different as a moonbeam from lightning, or frost from fire.",
      author: "Emily Brontë",
      source: "Wuthering Heights, 1847"
    },
    {
      text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness.",
      author: "Charles Dickens",
      source: "A Tale of Two Cities, 1859"
    },
    {
      text: "A man's most open actions have a secret side to them.",
      author: "Joseph Conrad",
      source: "A Set of Six, 1908"
    },
    {
      text: "We are all of us imaginative in some form or other, for images are the brood of desire.",
      author: "George Eliot",
      source: "Middlemarch, 1871"
    },
    {
      text: "In the beginning was the Word, and the Word was with the World, and the Word was the World.",
      author: "James Joyce",
      source: "Ulysses, 1922"
    },
    {
      text: "Examine for a moment an ordinary mind on an ordinary day. The mind receives a myriad impressions — trivial, fantastic, evanescent, or engraved with the sharpness of steel.",
      author: "Virginia Woolf",
      source: "Modern Fiction, 1919"
    },
    {
      text: "Do not be too moral. You may cheat yourself out of much life. Aim above morality.",
      author: "Henry David Thoreau",
      source: "A Week on the Concord, 1849"
    }
  ];

  let quoteIndex = 0;
  const quoteEl = document.getElementById('daily-quote');
  const authorEl = document.getElementById('quote-author');
  const sourceEl = document.getElementById('quote-source');

  function setQuote(idx) {
    const q = quotes[idx];
    [quoteEl, authorEl, sourceEl].forEach(el => { el.style.opacity = 0; });
    setTimeout(() => {
      quoteEl.textContent = q.text;
      authorEl.textContent = `— ${q.author}`;
      sourceEl.textContent = q.source;
      [quoteEl, authorEl, sourceEl].forEach(el => { el.style.opacity = 1; });
    }, 400);
  }

  // Set initial random quote
  quoteIndex = Math.floor(Math.random() * quotes.length);
  setQuote(quoteIndex);

  document.getElementById('next-quote-btn').addEventListener('click', () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    setQuote(quoteIndex);
  });

  // Auto-rotate every 12 seconds
  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    setQuote(quoteIndex);
  }, 12000);

  /* ---- Newsletter form ---- */
  const form = document.getElementById('newsletter-form');
  const successMsg = document.getElementById('newsletter-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('nl-email');
    if (!emailInput.value || !emailInput.checkValidity()) {
      emailInput.focus();
      emailInput.style.borderColor = '#c25a5a';
      setTimeout(() => { emailInput.style.borderColor = ''; }, 2000);
      return;
    }
    form.style.animation = 'fade-up 0.4s ease reverse both';
    setTimeout(() => {
      form.hidden = true;
      successMsg.hidden = false;
      successMsg.style.animation = 'fade-up 0.5s ease both';
    }, 350);
  });

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll(
    '.collection-card, .book-card, .author-node, .section-header, .newsletter-text, .newsletter-form-wrap'
  );
  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    const mod = i % 4;
    if (mod === 1) el.classList.add('reveal-delay-1');
    else if (mod === 2) el.classList.add('reveal-delay-2');
    else if (mod === 3) el.classList.add('reveal-delay-3');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  /* ---- Smooth active nav highlight on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--cream)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  /* ---- Collection card tilt effect ---- */
  document.querySelectorAll('.collection-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
      card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

})();
