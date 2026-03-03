/**
 * Use cases landing page: Most Popular carousel (auto-scroll + drag).
 */
(function () {
  const SOLUTION_AREAS = [
    { slug: 'seo', label: 'SEO' },
    { slug: 'lead-management', label: 'Lead Management' },
    { slug: 'content-marketing', label: 'Content Marketing' },
    { slug: 'email-marketing', label: 'Email Marketing' },
    { slug: 'social-media', label: 'Social Media Marketing' },
    { slug: 'paid-advertising', label: 'Paid Advertising' },
    { slug: 'event-marketing', label: 'Event Marketing' },
    { slug: 'brand-pr', label: 'Brand and PR' },
    { slug: 'marketing-analytics', label: 'Marketing Analytics' },
    { slug: 'demand-gen', label: 'Demand Gen' },
    { slug: 'product-marketing', label: 'Product Marketing' },
    { slug: 'partner-marketing', label: 'Partner Marketing' },
  ];

  const POPULAR_USE_CASES = [
    { id: 'uc-1', title: 'I want to automate keyword research', copy: '', solutionArea: 'seo' },
    { id: 'uc-2', title: 'I want to automatically monitor site health and crawl issues', copy: '', solutionArea: 'seo' },
    { id: 'uc-3', title: 'I want to automate lead routing and assignment', copy: '', solutionArea: 'lead-management' },
    { id: 'uc-4', title: 'I want to keep leads engaged with follow-up automatically', copy: '', solutionArea: 'lead-management' },
    { id: 'uc-5', title: 'I want to publish content across channels automatically', copy: '', solutionArea: 'content-marketing' },
    { id: 'uc-6', title: 'I want to repurpose content into new formats automatically', copy: '', solutionArea: 'content-marketing' },
    { id: 'uc-7', title: 'I want to trigger campaigns from signups automatically', copy: '', solutionArea: 'email-marketing' },
    { id: 'uc-8', title: 'I want to segment and sync my email lists automatically', copy: '', solutionArea: 'email-marketing' },
    { id: 'uc-9', title: 'I want to schedule and post to social everywhere automatically', copy: '', solutionArea: 'social-media' },
    { id: 'uc-10', title: 'I want to capture social engagement in my CRM automatically', copy: '', solutionArea: 'social-media' },
    { id: 'uc-11', title: 'I want to automatically sync ad spend and conversion data', copy: '', solutionArea: 'paid-advertising' },
    { id: 'uc-12', title: 'I want to get alerts on ad budget and performance automatically', copy: '', solutionArea: 'paid-advertising' },
    { id: 'uc-13', title: 'I want to automatically sync event attendees to my CRM', copy: '', solutionArea: 'event-marketing' },
    { id: 'uc-14', title: 'I want to automate event reminders and follow-ups', copy: '', solutionArea: 'event-marketing' },
    { id: 'uc-15', title: 'I want to automatically monitor brand mentions and sentiment', copy: '', solutionArea: 'brand-pr' },
    { id: 'uc-16', title: 'I want to turn press and reviews into assets automatically', copy: '', solutionArea: 'brand-pr' },
    { id: 'uc-17', title: 'I want to build unified marketing dashboards automatically', copy: '', solutionArea: 'marketing-analytics' },
    { id: 'uc-18', title: 'I want to automate reporting and exports', copy: '', solutionArea: 'marketing-analytics' },
    { id: 'uc-19', title: 'I want to score and route demand automatically', copy: '', solutionArea: 'demand-gen' },
    { id: 'uc-20', title: 'I want to connect top-of-funnel to pipeline automatically', copy: '', solutionArea: 'demand-gen' },
    { id: 'uc-21', title: 'I want to keep launch checklists in sync automatically', copy: '', solutionArea: 'product-marketing' },
    { id: 'uc-22', title: 'I want to share positioning and enablement updates automatically', copy: '', solutionArea: 'product-marketing' },
    { id: 'uc-23', title: 'I want to track co-marketing campaigns automatically', copy: '', solutionArea: 'partner-marketing' },
    { id: 'uc-24', title: 'I want to automate partner asset handoffs', copy: '', solutionArea: 'partner-marketing' },
    { id: 'uc-25', title: 'I want to check meta tags and schema automatically', copy: '', solutionArea: 'seo' },
    { id: 'uc-26', title: 'I want to track backlinks and competitors automatically', copy: '', solutionArea: 'seo' },
    { id: 'uc-27', title: 'I want to surface content gaps and opportunities automatically', copy: '', solutionArea: 'seo' },
    { id: 'uc-28', title: 'I want to enrich leads with data automatically', copy: '', solutionArea: 'lead-management' },
    { id: 'uc-29', title: 'I want to assign leads by round-robin or territory automatically', copy: '', solutionArea: 'lead-management' },
    { id: 'uc-30', title: 'I want to automate content approval and publishing', copy: '', solutionArea: 'content-marketing' },
    { id: 'uc-31', title: 'I want to push content performance into strategy docs automatically', copy: '', solutionArea: 'content-marketing' },
    { id: 'uc-32', title: 'I want to automate A/B test results and rollout', copy: '', solutionArea: 'content-marketing' },
    { id: 'uc-33', title: 'I want to run re-engagement and win-back campaigns automatically', copy: '', solutionArea: 'email-marketing' },
    { id: 'uc-34', title: 'I want to send transactional and triggered emails automatically', copy: '', solutionArea: 'email-marketing' },
    { id: 'uc-35', title: 'I want to keep email lists clean and compliant automatically', copy: '', solutionArea: 'email-marketing' },
    { id: 'uc-36', title: 'I want to automatically monitor hashtags and trends', copy: '', solutionArea: 'social-media' },
    { id: 'uc-37', title: 'I want to discover influencers and UGC automatically', copy: '', solutionArea: 'social-media' },
    { id: 'uc-38', title: 'I want to use social proof and reviews in ads automatically', copy: '', solutionArea: 'social-media' },
    { id: 'uc-39', title: 'I want to keep ad creative and copy in sync automatically', copy: '', solutionArea: 'paid-advertising' },
    { id: 'uc-40', title: 'I want to report on conversions and ROAS automatically', copy: '', solutionArea: 'paid-advertising' },
    { id: 'uc-41', title: 'I want to automatically sync audience lists across ad platforms', copy: '', solutionArea: 'paid-advertising' },
    { id: 'uc-42', title: 'I want to send event check-in and session reminders automatically', copy: '', solutionArea: 'event-marketing' },
    { id: 'uc-43', title: 'I want to automate post-event nurture and feedback', copy: '', solutionArea: 'event-marketing' },
    { id: 'uc-44', title: 'I want to keep speaker and session info in sync automatically', copy: '', solutionArea: 'event-marketing' },
    { id: 'uc-45', title: 'I want to automatically monitor for crisis and alerts', copy: '', solutionArea: 'brand-pr' },
    { id: 'uc-46', title: 'I want to track awards and submissions automatically', copy: '', solutionArea: 'brand-pr' },
    { id: 'uc-47', title: 'I want to build a spokesperson and quote library automatically', copy: '', solutionArea: 'brand-pr' },
    { id: 'uc-48', title: 'I want to map attribution and touchpoints automatically', copy: '', solutionArea: 'marketing-analytics' },
    { id: 'uc-49', title: 'I want to get anomaly and threshold alerts automatically', copy: '', solutionArea: 'marketing-analytics' },
    { id: 'uc-50', title: 'I want to distribute reports on a schedule automatically', copy: '', solutionArea: 'marketing-analytics' },
  ];

  function getAreaBySlug(slug) {
    return SOLUTION_AREAS.find(function (a) { return a.slug === slug; }) || null;
  }

  function formatCount(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }

  /** Mock high numbers for "most popular" display */
  function getPopularProof(id) {
    const str = (id || '').replace(/\D/g, '') || '0';
    const seed = parseInt(str, 10) % 100;
    return {
      views: 12000 + seed * 200,
      runs: 8000 + seed * 150,
      favorited: 400 + seed * 20,
    };
  }

  /** Base path for links (build.html, #id): '' when hub is at root, '../' when at use-cases/ */
  const HUB_BASE = (function () {
    if (typeof window === 'undefined') return '../';
    const path = (window.location.pathname || '/').replace(/\/index\.html$/i, '').replace(/\/$/, '') || '/';
    return path === '/' ? '' : '../';
  })();

  function renderCard(uc) {
    const areaSlug = uc.solutionArea;
    const area = getAreaBySlug(areaSlug);
    const label = area ? area.label : areaSlug;
    const proof = getPopularProof(uc.id);
    const base = HUB_BASE;
    return (
      '<article class="card card--' + areaSlug + '" data-solution-area="' + areaSlug + '" data-use-case-id="' + uc.id + '">' +
      '<span class="card-pill">' + label + '</span>' +
      '<h2 class="card-title"><a href="' + base + '#' + uc.id + '">' + escapeHtml(uc.title) + '</a></h2>' +
      '<p class="card-copy">' + escapeHtml(uc.copy) + '</p>' +
      '<div class="card-social-proof" aria-label="Use case engagement">' +
      '<span class="card-metric" title="Users who viewed">' +
      '<svg class="card-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> ' + formatCount(proof.views) +
      '</span>' +
      '<span class="card-metric" title="Times this template has successfully run">' +
      '<svg class="card-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> ' + formatCount(proof.runs) +
      '</span>' +
      '<span class="card-metric" title="Favorited">' +
      '<svg class="card-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> ' + formatCount(proof.favorited) +
      '</span></div>' +
      '<div class="card-actions">' +
      '<div class="card-ctas">' +
      '<a href="' + base + 'build.html?prompt=' + encodeURIComponent('Help me build this automation: ' + uc.title) + '" class="btn btn-primary card-cta-primary" data-use-case-id="' + uc.id + '">Try this</a>' +
      '<a href="' + base + '#' + uc.id + '/details" class="btn card-cta-secondary" data-use-case-id="' + uc.id + '">Learn more</a>' +
      '</div>' +
      '</div></article>'
    );
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  var track = document.getElementById('popular-carousel-track');
  if (!track) return;

  var wrapper = track.closest('.popular-carousel-wrapper');
  var leftArrow = wrapper ? wrapper.querySelector('.popular-carousel-arrow--left') : null;
  var rightArrow = wrapper ? wrapper.querySelector('.popular-carousel-arrow--right') : null;
  var progressFill = document.getElementById('popular-carousel-progress-fill');
  var progressBar = document.getElementById('popular-carousel-progress');
  var progressThumb = document.getElementById('popular-carousel-progress-thumb');

  track.innerHTML = POPULAR_USE_CASES.map(renderCard).join('');

  function getCardWidth() {
    var first = track.querySelector('.card');
    if (!first) return 320;
    var gap = parseInt(getComputedStyle(track).gap, 10);
    return first.offsetWidth + (isNaN(gap) ? 24 : gap);
  }

  function getMaxScroll() {
    return Math.max(0, track.scrollWidth - track.clientWidth - 2);
  }

  function updateArrowState() {
    var scrollLeft = track.scrollLeft;
    var maxScroll = getMaxScroll();

    if (leftArrow) {
      if (scrollLeft <= 0) {
        leftArrow.classList.add('popular-carousel-arrow--hidden');
        leftArrow.setAttribute('aria-hidden', 'true');
      } else {
        leftArrow.classList.remove('popular-carousel-arrow--hidden');
        leftArrow.removeAttribute('aria-hidden');
      }
    }
    if (rightArrow) {
      if (maxScroll <= 0 || scrollLeft >= maxScroll) {
        rightArrow.classList.add('popular-carousel-arrow--hidden');
        rightArrow.setAttribute('aria-hidden', 'true');
      } else {
        rightArrow.classList.remove('popular-carousel-arrow--hidden');
        rightArrow.removeAttribute('aria-hidden');
      }
    }
    if (progressFill) {
      var pct = maxScroll <= 0 ? 100 : (scrollLeft / maxScroll) * 100;
      progressFill.style.width = pct + '%';
    }
    if (progressThumb) {
      var pctThumb = maxScroll <= 0 ? 100 : (scrollLeft / maxScroll) * 100;
      progressThumb.style.left = pctThumb + '%';
    }
    if (progressBar) {
      var pctRound = maxScroll <= 0 ? 100 : Math.round((scrollLeft / maxScroll) * 100);
      progressBar.setAttribute('aria-valuenow', pctRound);
    }
    track.classList.toggle('popular-carousel-track--at-start', scrollLeft <= 0);
    track.classList.toggle('popular-carousel-track--at-end', maxScroll <= 0 || scrollLeft >= maxScroll);
  }

  function progressBarToScrollLeft(progressBarRect, clientX) {
    var maxScroll = getMaxScroll();
    if (maxScroll <= 0) return 0;
    var x = clientX - progressBarRect.left;
    var ratio = Math.max(0, Math.min(1, x / progressBarRect.width));
    return ratio * maxScroll;
  }

  var progressBarDragging = false;

  function startProgressBarDrag(clientX) {
    if (!progressBar) return;
    progressBarDragging = true;
    progressBar.classList.add('progress-dragging');
    progressFill && progressFill.classList.add('popular-carousel-progress-fill--dragging');
    var rect = progressBar.getBoundingClientRect();
    track.scrollLeft = progressBarToScrollLeft(rect, clientX);
    track.style.scrollSnapType = 'none';
    stopAutoScroll();
  }

  function endProgressBarDrag() {
    if (!progressBarDragging) return;
    progressBarDragging = false;
    progressBar && progressBar.classList.remove('progress-dragging');
    progressFill && progressFill.classList.remove('popular-carousel-progress-fill--dragging');
    track.style.scrollSnapType = '';
    dragPauseUntil = Date.now() + DRAG_PAUSE_MS;
    startAutoScroll();
  }

  if (progressThumb) {
    progressThumb.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      startProgressBarDrag(e.clientX);
    });
    progressThumb.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      e.preventDefault();
      e.stopPropagation();
      startProgressBarDrag(e.touches[0].clientX);
    }, { passive: false });
  }

  if (progressBar) {
    progressBar.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      if (e.target === progressThumb) return;
      e.preventDefault();
      startProgressBarDrag(e.clientX);
    });
    progressBar.addEventListener('click', function (e) {
      if (progressBarDragging) return;
      if (e.target === progressThumb) return;
      var rect = progressBar.getBoundingClientRect();
      track.scrollLeft = progressBarToScrollLeft(rect, e.clientX);
    });
  }

  document.addEventListener('mousemove', function (e) {
    if (!progressBarDragging || !progressBar) return;
    var rect = progressBar.getBoundingClientRect();
    track.scrollLeft = progressBarToScrollLeft(rect, e.clientX);
  });

  document.addEventListener('mouseup', endProgressBarDrag);

  if (progressBar) {
    progressBar.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      e.preventDefault();
      startProgressBarDrag(e.touches[0].clientX);
    }, { passive: false });
  }
  document.addEventListener('touchmove', function (e) {
    if (!progressBarDragging || !progressBar || e.touches.length !== 1) return;
    var rect = progressBar.getBoundingClientRect();
    track.scrollLeft = progressBarToScrollLeft(rect, e.touches[0].clientX);
  }, { passive: true });
  document.addEventListener('touchend', endProgressBarDrag);
  document.addEventListener('touchcancel', endProgressBarDrag);

  leftArrow && leftArrow.addEventListener('click', function () {
    var cardWidth = getCardWidth();
    track.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  });
  rightArrow && rightArrow.addEventListener('click', function () {
    var cardWidth = getCardWidth();
    track.scrollBy({ left: cardWidth, behavior: 'smooth' });
  });
  track.addEventListener('scroll', updateArrowState);

  var autoScrollInterval = null;
  var AUTO_SCROLL_MS = 4500;
  var DRAG_PAUSE_MS = 3000;
  var isDragging = false;
  var dragStartX = 0;
  var dragStartScroll = 0;
  var dragPauseUntil = 0;

  function startAutoScroll() {
    if (autoScrollInterval) return;
    autoScrollInterval = setInterval(function () {
      if (isDragging || Date.now() < dragPauseUntil) return;
      var cardWidth = getCardWidth();
      var maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;
      var next = track.scrollLeft + cardWidth;
      if (next >= maxScroll - 2) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    }, AUTO_SCROLL_MS);
  }

  function stopAutoScroll() {
    if (autoScrollInterval) {
      clearInterval(autoScrollInterval);
      autoScrollInterval = null;
    }
  }

  function onDragStart(clientX) {
    isDragging = true;
    dragStartX = clientX;
    dragStartScroll = track.scrollLeft;
    track.style.scrollSnapType = 'none';
    stopAutoScroll();
  }

  function onDragMove(clientX) {
    if (!isDragging) return;
    var dx = dragStartX - clientX;
    track.scrollLeft = dragStartScroll + dx;
  }

  function onDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    track.style.scrollSnapType = '';
    dragPauseUntil = Date.now() + DRAG_PAUSE_MS;
    startAutoScroll();
  }

  track.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    onDragStart(e.clientX);
  });
  track.addEventListener('mousemove', function (e) {
    onDragMove(e.clientX);
  });
  track.addEventListener('mouseup', onDragEnd);
  track.addEventListener('mouseleave', onDragEnd);

  track.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    onDragStart(e.touches[0].clientX);
  }, { passive: true });
  track.addEventListener('touchmove', function (e) {
    if (e.touches.length !== 1) return;
    onDragMove(e.touches[0].clientX);
  }, { passive: true });
  track.addEventListener('touchend', onDragEnd);
  track.addEventListener('touchcancel', onDragEnd);

  updateArrowState();
  startAutoScroll();
})();
