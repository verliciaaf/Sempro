document.addEventListener('DOMContentLoaded', () => {
  // 1. Reading Progress Bar
  const progressFill = document.getElementById('progressFill');
  const updateProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (progressFill) {
      progressFill.style.width = `${pct}%`;
    }
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 2. Active Chapter Pill Highlighting
  const pills = document.querySelectorAll('.pill');
  const chapters = document.querySelectorAll('section[id^="bab-"]');
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          pills.forEach((pill) => {
            pill.classList.toggle('is-active', pill.dataset.target === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  chapters.forEach((ch) => chapterObserver.observe(ch));

  // 3. Subtle Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // 4. Winding Snaking Timeline Active Milestone (Bab 2)
  const snakeStops = document.querySelectorAll('.snake-stop');
  if (snakeStops.length) {
    const stopObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            snakeStops.forEach((s) => s.classList.remove('is-active'));
            entry.target.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );

    snakeStops.forEach((stop) => {
      stopObserver.observe(stop);
      stop.addEventListener('click', () => {
        snakeStops.forEach((s) => s.classList.remove('is-active'));
        stop.classList.add('is-active');
      });
    });
  }

  // 5. Problem Sub-topic Tabs (Bab 3)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.problem-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b.dataset.tab === target;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        const active = panel.id === `panel-${target}`;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
    });
  });

  // 6. Video Transcript Toggle (Bab 4)
  const transcriptBtn = document.getElementById('transcriptToggle');
  const transcriptBox = document.getElementById('videoTranscript');
  if (transcriptBtn && transcriptBox) {
    transcriptBtn.addEventListener('click', () => {
      const expanded = transcriptBtn.getAttribute('aria-expanded') === 'true';
      transcriptBtn.setAttribute('aria-expanded', String(!expanded));
      transcriptBox.hidden = expanded;
      transcriptBtn.textContent = expanded ? 'Baca Transkrip Deskriptif' : 'Tutup Transkrip';
    });
  }

  // 7. Subtle Cute Cat Companion Tooltip
  const catBtn = document.getElementById('catBtn');
  const catBubble = document.getElementById('catBubble');
  const catTips = [
    'Meow~ Klik titik 1–4 pada Peta Sejarah untuk menelusuri kisah kucing sejak era Batavia!',
    'Tahukah kamu? Sterilisasi (TNR) jauh lebih efektif menekan populasi dibanding pemindahan paksa.',
    'Di Bab 03, kamu bisa berpindah tab antara Overpopulasi, Street Feeding, dan Celah Hukum.'
  ];
  let tipIndex = 0;

  if (catBtn && catBubble) {
    catBtn.addEventListener('click', () => {
      const isHidden = catBubble.hidden;
      if (isHidden) {
        catBubble.textContent = catTips[tipIndex % catTips.length];
        tipIndex += 1;
        catBubble.hidden = false;
      } else {
        catBubble.hidden = true;
      }
    });
  }
});
