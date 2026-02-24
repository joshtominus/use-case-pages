/**
 * Marketing use cases — tagged by solution area for filter pills.
 * Taxonomy slugs match pill filters: seo, lead-management, content-marketing, etc.
 */
const SOLUTION_AREAS = [
  { slug: 'all', label: 'All Use Cases' },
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

const USE_CASES = [
  { id: 'uc-1', title: 'Rank tracking and keyword alerts', copy: 'Get notified when rankings change or keywords hit targets so you can act without running manual reports.', solutionArea: 'seo' },
  { id: 'uc-2', title: 'Site health and crawl alerts', copy: 'Automate monitoring so broken links, redirects, and index issues surface in one place and trigger follow-up tasks.', solutionArea: 'seo' },
  { id: 'uc-3', title: 'Lead routing and assignment', copy: 'Route and score leads automatically so the right rep gets notified and your CRM stays in sync with forms and ads.', solutionArea: 'lead-management' },
  { id: 'uc-4', title: 'Never let a lead go cold', copy: 'Trigger follow-up sequences when leads go idle, and keep contact data consistent across your tools.', solutionArea: 'lead-management' },
  { id: 'uc-5', title: 'Publish content across channels', copy: 'Schedule and publish to multiple channels from one workflow so your calendar and assets stay in sync.', solutionArea: 'content-marketing' },
  { id: 'uc-6', title: 'Repurpose content into new formats', copy: 'Turn blog posts into social snippets, newsletters, or briefs and push them to the right tools automatically.', solutionArea: 'content-marketing' },
  { id: 'uc-7', title: 'Trigger campaigns from signups', copy: 'When someone signs up or completes a form, add them to the right list and start a welcome or nurture series.', solutionArea: 'email-marketing' },
  { id: 'uc-8', title: 'Segment and sync email lists', copy: 'Keep lists in sync across tools and trigger campaigns by behavior so every message feels timely.', solutionArea: 'email-marketing' },
  { id: 'uc-9', title: 'Schedule and post everywhere', copy: 'Create once and publish to all social channels on a schedule without switching between apps.', solutionArea: 'social-media' },
  { id: 'uc-10', title: 'Capture engagement into your CRM', copy: 'Send comments, DMs, and mentions into your CRM or sheets so you can report and follow up in one place.', solutionArea: 'social-media' },
  { id: 'uc-11', title: 'Sync ad spend and conversions', copy: 'Pull spend and conversion data into your reporting stack on a schedule so dashboards stay current.', solutionArea: 'paid-advertising' },
  { id: 'uc-12', title: 'Alert on budget or performance', copy: 'Get notified when spend hits thresholds or performance drops so you can adjust without constant checking.', solutionArea: 'paid-advertising' },
  { id: 'uc-13', title: 'Register attendees into CRM', copy: 'When someone registers, add them to your CRM and email tool and tag by track or ticket type.', solutionArea: 'event-marketing' },
  { id: 'uc-14', title: 'Event reminders and follow-ups', copy: 'Send reminders and post-event surveys automatically so you focus on the event, not manual emails.', solutionArea: 'event-marketing' },
  { id: 'uc-15', title: 'Monitor mentions and sentiment', copy: 'Track brand mentions and sentiment, then notify the team and turn coverage into assets or reports.', solutionArea: 'brand-pr' },
  { id: 'uc-16', title: 'Press and social proof to assets', copy: 'When press or reviews go live, capture them into a central asset library or report automatically.', solutionArea: 'brand-pr' },
  { id: 'uc-17', title: 'Unified marketing dashboards', copy: 'Pull data from ads, web, and email into one report on a schedule so you always have the numbers.', solutionArea: 'marketing-analytics' },
  { id: 'uc-18', title: 'No more manual exports', copy: 'Automate exports from each source into your BI or sheets so reporting runs without copy-paste.', solutionArea: 'marketing-analytics' },
  { id: 'uc-19', title: 'Score and route demand', copy: 'Connect form and ad submissions to your CRM, score leads, and trigger nurture based on behavior.', solutionArea: 'demand-gen' },
  { id: 'uc-20', title: 'Top-of-funnel to pipeline', copy: 'Keep every touchpoint tied to pipeline by syncing attribution and activity into one view.', solutionArea: 'demand-gen' },
  { id: 'uc-21', title: 'Launch checklists in sync', copy: 'Keep launch tasks, feedback, and release notes in sync across teams and channels.', solutionArea: 'product-marketing' },
  { id: 'uc-22', title: 'Positioning and enablement updates', copy: 'Automate sharing of positioning docs and enablement updates so everyone stays on the same page.', solutionArea: 'product-marketing' },
  { id: 'uc-23', title: 'Co-marketing campaign tracking', copy: 'Track campaigns and sync partner leads and attribution so reporting stays light for partner ops.', solutionArea: 'partner-marketing' },
  { id: 'uc-24', title: 'Partner asset handoffs', copy: 'Automate reporting and asset handoffs with partners so co-marketing runs smoothly.', solutionArea: 'partner-marketing' },
  { id: 'uc-25', title: 'Meta tags and schema checks', copy: 'Validate meta titles, descriptions, and structured data across pages and get alerts when something breaks.', solutionArea: 'seo' },
  { id: 'uc-26', title: 'Backlink and competitor tracking', copy: 'Monitor backlink changes and competitor rankings so you can react without manual audits.', solutionArea: 'seo' },
  { id: 'uc-27', title: 'Content gap and opportunity reports', copy: 'Surface keyword and topic opportunities and push them into your content calendar automatically.', solutionArea: 'seo' },
  { id: 'uc-28', title: 'Lead enrichment and data append', copy: 'When a new lead arrives, enrich with firmographic and contact data so reps have context instantly.', solutionArea: 'lead-management' },
  { id: 'uc-29', title: 'Round-robin and territory assignment', copy: 'Assign leads by territory or round-robin so distribution stays fair and your CRM is always up to date.', solutionArea: 'lead-management' },
  { id: 'uc-30', title: 'Content approval and publishing workflows', copy: 'Move content through review steps and publish to the right channel when approved—no manual handoffs.', solutionArea: 'content-marketing' },
  { id: 'uc-31', title: 'Content performance to strategy docs', copy: 'Push top-performing content metrics into your strategy doc or sheet so planning stays data-driven.', solutionArea: 'content-marketing' },
  { id: 'uc-32', title: 'A/B test results and winner rollout', copy: 'When a test concludes, record the winner and trigger the rollout or next test without manual steps.', solutionArea: 'content-marketing' },
  { id: 'uc-33', title: 'Re-engagement and win-back campaigns', copy: 'Trigger win-back flows when subscribers go inactive so you re-engage without rebuilding lists by hand.', solutionArea: 'email-marketing' },
  { id: 'uc-34', title: 'Transactional and triggered emails', copy: 'Send confirmations, receipts, or post-action emails from one workflow so delivery is consistent.', solutionArea: 'email-marketing' },
  { id: 'uc-35', title: 'Unsubscribe and list hygiene', copy: 'Sync unsubscribes and bounces across tools so lists stay clean and compliance is automatic.', solutionArea: 'email-marketing' },
  { id: 'uc-36', title: 'Hashtag and trend monitoring', copy: 'Track hashtags and trends, then feed mentions into your CRM or a report for quick response.', solutionArea: 'social-media' },
  { id: 'uc-37', title: 'Influencer and UGC discovery', copy: 'Surface high-engagement posts or creators and add them to a brief or asset list for partnership.', solutionArea: 'social-media' },
  { id: 'uc-38', title: 'Social proof and reviews to ads', copy: 'When new reviews or testimonials land, push them into ad creative or landing pages automatically.', solutionArea: 'social-media' },
  { id: 'uc-39', title: 'Creative and copy versioning', copy: 'Keep ad creative and copy in sync across platforms and versions so launches stay consistent.', solutionArea: 'paid-advertising' },
  { id: 'uc-40', title: 'Conversion and ROAS reporting', copy: 'Aggregate conversion and ROAS by campaign or channel so stakeholders get one report on schedule.', solutionArea: 'paid-advertising' },
  { id: 'uc-41', title: 'Audience list sync across platforms', copy: 'Sync audience and suppression lists across ad platforms so targeting stays consistent.', solutionArea: 'paid-advertising' },
  { id: 'uc-42', title: 'Check-in and session reminders', copy: 'Send session or check-in reminders before the event so attendance and engagement stay high.', solutionArea: 'event-marketing' },
  { id: 'uc-43', title: 'Post-event nurture and feedback', copy: 'Trigger post-event surveys and nurture sequences so you capture feedback without manual emails.', solutionArea: 'event-marketing' },
  { id: 'uc-44', title: 'Speaker and session updates', copy: 'When agenda or speaker details change, update registration emails and event pages automatically.', solutionArea: 'event-marketing' },
  { id: 'uc-45', title: 'Crisis and alert monitoring', copy: 'Detect spikes in negative sentiment or volume and notify the right people so you respond fast.', solutionArea: 'brand-pr' },
  { id: 'uc-46', title: 'Award and submission tracking', copy: 'Track award deadlines and submissions and remind owners so nothing is missed.', solutionArea: 'brand-pr' },
  { id: 'uc-47', title: 'Spokesperson and quote library', copy: 'When new quotes or press go live, add them to a searchable library for sales and marketing.', solutionArea: 'brand-pr' },
  { id: 'uc-48', title: 'Attribution and touchpoint mapping', copy: 'Map touchpoints to conversion so attribution stays clear without manual tagging.', solutionArea: 'marketing-analytics' },
  { id: 'uc-49', title: 'Anomaly and threshold alerts', copy: 'Get notified when metrics spike, drop, or hit thresholds so you can investigate quickly.', solutionArea: 'marketing-analytics' },
  { id: 'uc-50', title: 'Scheduled report distribution', copy: 'Send weekly or monthly reports to stakeholders on a schedule so everyone stays aligned.', solutionArea: 'marketing-analytics' },
  { id: 'uc-51', title: 'Form and landing page to CRM', copy: 'Send every form and landing page submission to your CRM and trigger the right follow-up flow.', solutionArea: 'demand-gen' },
  { id: 'uc-52', title: 'Webinar and gated content follow-up', copy: 'When someone attends or downloads, add them to the right segment and start nurture automatically.', solutionArea: 'demand-gen' },
  { id: 'uc-53', title: 'MQL and SQL handoff automation', copy: 'When a lead hits MQL or SQL criteria, notify sales and update status so pipeline stays accurate.', solutionArea: 'demand-gen' },
  { id: 'uc-54', title: 'Competitive battle cards and updates', copy: 'When competitive intel or positioning changes, push updates to battle cards and enablement docs.', solutionArea: 'product-marketing' },
  { id: 'uc-55', title: 'Release notes and changelog distribution', copy: 'Publish release notes to the right channels and notify internal teams so everyone is in the loop.', solutionArea: 'product-marketing' },
  { id: 'uc-56', title: 'Customer feedback to roadmap', copy: 'Route feature requests and feedback into your roadmap or prioritization tool for product and PMM.', solutionArea: 'product-marketing' },
  { id: 'uc-57', title: 'Partner lead and MDF tracking', copy: 'Track partner-sourced leads and MDF usage so attribution and reporting are always current.', solutionArea: 'partner-marketing' },
  { id: 'uc-58', title: 'Co-branded campaign activation', copy: 'When a co-branded campaign goes live, sync assets and tracking so both sides see the same numbers.', solutionArea: 'partner-marketing' },
  { id: 'uc-59', title: 'Partner portal and asset requests', copy: 'Automate fulfillment of partner asset requests so they get what they need without manual tickets.', solutionArea: 'partner-marketing' },
  { id: 'uc-60', title: 'SERP and snippet monitoring', copy: 'Track SERP features and snippets so you can optimize for featured results and quick answers.', solutionArea: 'seo' },
];

const PILLS_CONTAINER = document.getElementById('pills');
const CARD_FILTER_BTN = document.getElementById('card-filter-btn');
const CARD_FILTER_MENU = document.getElementById('card-filter-menu');
const CARD_SORT_BTN = document.getElementById('card-sort-btn');
const CARD_SORT_MENU = document.getElementById('card-sort-menu');
const GRID_CONTAINER = document.getElementById('use-cases-grid');

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'views', label: 'Most views' },
  { value: 'runs', label: 'Most runs' },
  { value: 'favorited', label: 'Most starred' },
];

/** Current filter and sort (used when re-rendering grid) */
let currentFilterSlug = 'all';
let currentSortKey = 'newest';

/** Base path for solution area pages (e.g. "" for same dir, or "marketing/" for subdir). */
const SOLUTION_PAGE_BASE = '';

function getAreaBySlug(slug) {
  return SOLUTION_AREAS.find((a) => a.slug === slug) || null;
}

function getSolutionAreaHref(slug) {
  if (slug === 'all') return SOLUTION_PAGE_BASE || './';
  return `${SOLUTION_PAGE_BASE}${slug}/`;
}

function renderPills() {
  if (!PILLS_CONTAINER) return;
  const pillAreas = SOLUTION_AREAS.filter((area) => area.slug !== 'all');
  PILLS_CONTAINER.innerHTML = pillAreas.map((area) => {
    const href = getSolutionAreaHref(area.slug);
    return `<a class="pill pill-link" href="${href}">${area.label}</a>`;
  }).join('');

  const pillsWrapper = PILLS_CONTAINER.closest('.pills-wrapper');
  const leftArrow = pillsWrapper?.querySelector('.pills-arrow--left');
  const rightArrow = pillsWrapper?.querySelector('.pills-arrow--right');
  const scrollStep = 200;

  function updateArrowState() {
    if (!PILLS_CONTAINER || !leftArrow || !rightArrow) return;
    const { scrollLeft, scrollWidth, clientWidth } = PILLS_CONTAINER;
    leftArrow.disabled = scrollLeft <= 0;
    rightArrow.disabled = scrollLeft >= scrollWidth - clientWidth - 2;
  }

  leftArrow?.addEventListener('click', (e) => {
    e.preventDefault();
    PILLS_CONTAINER.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });
  rightArrow?.addEventListener('click', (e) => {
    e.preventDefault();
    PILLS_CONTAINER.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });
  PILLS_CONTAINER.addEventListener('scroll', updateArrowState);
  updateArrowState();
}

function renderCardFilterMenu() {
  if (!CARD_FILTER_BTN || !CARD_FILTER_MENU) return;

  CARD_FILTER_MENU.innerHTML = SOLUTION_AREAS.map(
    (area) => `<button type="button" class="card-filter-option" role="option" data-solution-area="${area.slug}">${area.label}</button>`
  ).join('');

  function openMenu() {
    CARD_FILTER_MENU.hidden = false;
    CARD_FILTER_BTN.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    CARD_FILTER_MENU.hidden = true;
    CARD_FILTER_BTN.setAttribute('aria-expanded', 'false');
  }

  CARD_FILTER_BTN.addEventListener('click', (e) => {
    e.stopPropagation();
    if (CARD_SORT_MENU) {
      CARD_SORT_MENU.hidden = true;
      if (CARD_SORT_BTN) CARD_SORT_BTN.setAttribute('aria-expanded', 'false');
    }
    if (CARD_FILTER_MENU.hidden) openMenu();
    else closeMenu();
  });

  CARD_FILTER_MENU.addEventListener('click', (e) => e.stopPropagation());

  const currentLabelEl = document.getElementById('card-filter-current');

  CARD_FILTER_MENU.addEventListener('click', (e) => {
    const option = e.target.closest('.card-filter-option');
    if (!option) return;
    const slug = option.getAttribute('data-solution-area');
    currentFilterSlug = slug;
    CARD_FILTER_MENU.querySelectorAll('.card-filter-option').forEach((o) => o.classList.remove('card-filter-option--active'));
    option.classList.add('card-filter-option--active');
    if (currentLabelEl) currentLabelEl.textContent = option.textContent;
    closeMenu();
    refreshGrid();
  });

  document.addEventListener('click', () => closeMenu());

  // Mark "All" as active initially
  const firstOption = CARD_FILTER_MENU.querySelector('.card-filter-option');
  if (firstOption) firstOption.classList.add('card-filter-option--active');
}

function renderSortMenu() {
  if (!CARD_SORT_BTN || !CARD_SORT_MENU) return;

  CARD_SORT_MENU.innerHTML = SORT_OPTIONS.map(
    (opt) => `<button type="button" class="card-sort-option" role="option" data-sort="${opt.value}">${opt.label}</button>`
  ).join('');

  function openSortMenu() {
    CARD_SORT_MENU.hidden = false;
    CARD_SORT_BTN.setAttribute('aria-expanded', 'true');
  }

  function closeSortMenu() {
    CARD_SORT_MENU.hidden = true;
    CARD_SORT_BTN.setAttribute('aria-expanded', 'false');
  }

  CARD_SORT_BTN.addEventListener('click', (e) => {
    e.stopPropagation();
    if (CARD_FILTER_MENU) {
      CARD_FILTER_MENU.hidden = true;
      if (CARD_FILTER_BTN) CARD_FILTER_BTN.setAttribute('aria-expanded', 'false');
    }
    if (CARD_SORT_MENU.hidden) openSortMenu();
    else closeSortMenu();
  });

  CARD_SORT_MENU.addEventListener('click', (e) => e.stopPropagation());

  const currentSortLabelEl = document.getElementById('card-sort-current');

  CARD_SORT_MENU.addEventListener('click', (e) => {
    const option = e.target.closest('.card-sort-option');
    if (!option) return;
    const sortValue = option.getAttribute('data-sort');
    currentSortKey = sortValue;
    CARD_SORT_MENU.querySelectorAll('.card-sort-option').forEach((o) => o.classList.remove('card-sort-option--active'));
    option.classList.add('card-sort-option--active');
    const label = SORT_OPTIONS.find((o) => o.value === sortValue)?.label ?? sortValue;
    if (currentSortLabelEl) currentSortLabelEl.textContent = label;
    closeSortMenu();
    refreshGrid();
  });

  document.addEventListener('click', () => closeSortMenu());

  const activeSortOption = CARD_SORT_MENU.querySelector(`.card-sort-option[data-sort="${currentSortKey}"]`);
  if (activeSortOption) activeSortOption.classList.add('card-sort-option--active');
}

/** Returns USE_CASES sorted by current sort key (does not filter) */
function getSortedUseCases() {
  const list = [...USE_CASES];
  if (currentSortKey === 'newest') return list;
  const proof = (uc) => getMockSocialProof(uc.id);
  if (currentSortKey === 'views') return list.sort((a, b) => proof(b).views - proof(a).views);
  if (currentSortKey === 'runs') return list.sort((a, b) => proof(b).runs - proof(a).runs);
  if (currentSortKey === 'favorited') return list.sort((a, b) => proof(b).favorited - proof(a).favorited);
  return list;
}

/** Re-render grid with current sort, then apply filter visibility */
function refreshGrid() {
  if (!GRID_CONTAINER) return;
  const sorted = getSortedUseCases();
  const cards = sorted.map((uc) => {
    const areaSlug = uc.solutionArea;
    const proof = getMockSocialProof(uc.id);
    return `
      <article class="card card--${areaSlug}" data-solution-area="${areaSlug}" data-use-case-id="${uc.id}">
        <span class="card-pill">${getAreaBySlug(areaSlug)?.label || areaSlug}</span>
        <h2 class="card-title"><a href="#${uc.id}">${uc.title}</a></h2>
        <p class="card-copy">${uc.copy}</p>
        <div class="card-social-proof" aria-label="Use case engagement">
          <span class="card-metric" title="Users who viewed">
            <svg class="card-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${formatCount(proof.views)}
          </span>
          <span class="card-metric" title="Times this template has successfully run">
            <svg class="card-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            ${formatCount(proof.runs)}
          </span>
          <span class="card-metric" title="Favorited">
            <svg class="card-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            ${formatCount(proof.favorited)}
          </span>
        </div>
        <a href="#${uc.id}" class="card-link">Automate this →</a>
      </article>
    `;
  });
  cards.splice(CTA_INSERT_INDEX, 0, CTA_CARD_HTML);
  cards.splice(DYNAMIC_MODULE_INSERT_INDEX, 0, DYNAMIC_MODULE_HTML);
  GRID_CONTAINER.innerHTML = cards.join('');
  applyFilterVisibility();
  updateUseCaseCount();
}

/** Update the "X use cases" text above the grid based on current filter */
function updateUseCaseCount() {
  const el = document.getElementById('use-cases-count');
  if (!el) return;
  const count = currentFilterSlug === 'all'
    ? USE_CASES.length
    : USE_CASES.filter((uc) => uc.solutionArea === currentFilterSlug).length;
  el.textContent = count === 1 ? '1 use case' : `${count} use cases`;
}

/** Show/hide cards and module based on current filter (no re-render) */
function applyFilterVisibility() {
  if (!GRID_CONTAINER) return;
  const cards = GRID_CONTAINER.querySelectorAll('.card[data-solution-area]');
  const modules = GRID_CONTAINER.querySelectorAll('.grid-dynamic-module[data-solution-area="cta"]');
  const showAll = currentFilterSlug === 'all';
  cards.forEach((card) => {
    const slug = card.getAttribute('data-solution-area');
    const match = showAll || slug === currentFilterSlug;
    card.hidden = !match;
    card.style.display = match ? '' : 'none';
  });
  modules.forEach((el) => {
    el.hidden = !showAll;
    el.style.display = showAll ? '' : 'none';
  });
}


/** Format count for display (e.g. 1250 -> "1.2k", 95 -> "95") */
function formatCount(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(n);
}

/** Plausible mock social proof per use case (stable per id) */
function getMockSocialProof(useCaseId) {
  const str = useCaseId.replace(/\D/g, '') || '0';
  const seed = parseInt(str, 10) % 1000;
  return {
    views: 800 + (seed * 47) % 4200,
    runs: 200 + (seed * 31) % 3800,
    favorited: 10 + (seed * 7) % 180,
  };
}

const CTA_CARD_HTML = `
  <article class="card card--cta" data-solution-area="cta">
    <div class="card-cta-content">
      <h2 class="card-cta-title">Start automating your marketing</h2>
      <p class="card-cta-copy">Connect your apps and run use cases in minutes. No code required.</p>
      <a href="#" class="btn btn-primary card-cta-btn">Sign up free</a>
    </div>
  </article>
`;

/** Module on 4th row spanning 2 rows — show only when "All Use Cases" is selected */
const DYNAMIC_MODULE_HTML = `
  <div class="grid-dynamic-module" data-solution-area="cta" aria-label="Dynamic content">
    <div class="grid-dynamic-module-slot">
      <section class="content-block" aria-labelledby="content-block-title">
        <h2 id="content-block-title" class="content-block-title">Problems marketing teams solve with automation</h2>
        <ol class="content-block-list">
          <li class="content-block-item">
            <span class="content-block-item-num">1</span>
            <div class="content-block-item-body">
              <h3 class="content-block-item-title">Lead handoff is slow and inconsistent</h3>
              <p class="content-block-item-problem">Copy-pasting from forms and CRM into Slack, then assigning by hand. Reps miss leads and follow-up lags.</p>
              <p class="content-block-item-automated"><strong>Automated:</strong> New leads automatically create CRM records and notify the right rep in Slack by territory or round-robin.</p>
            </div>
          </li>
          <li class="content-block-item">
            <span class="content-block-item-num">2</span>
            <div class="content-block-item-body">
              <h3 class="content-block-item-title">Campaign and funnel reporting takes hours</h3>
              <p class="content-block-item-problem">Pulling data from Ads, HubSpot, and Google Analytics into spreadsheets every week.</p>
              <p class="content-block-item-automated"><strong>Automated:</strong> Dashboards and reports update automatically when new conversions or form submissions happen.</p>
            </div>
          </li>
          <li class="content-block-item">
            <span class="content-block-item-num">3</span>
            <div class="content-block-item-body">
              <h3 class="content-block-item-title">Social and content go out on a hope and a prayer</h3>
              <p class="content-block-item-problem">Posting from multiple tools, checking calendars, and still missing optimal times.</p>
              <p class="content-block-item-automated"><strong>Automated:</strong> Schedule and publish across channels from one place; trigger posts from new blog or product launches.</p>
            </div>
          </li>
          <li class="content-block-item">
            <span class="content-block-item-num">4</span>
            <div class="content-block-item-body">
              <h3 class="content-block-item-title">Demo and contact requests fall through the cracks</h3>
              <p class="content-block-item-problem">Form submissions sit in email or a sheet until someone remembers to assign them.</p>
              <p class="content-block-item-automated"><strong>Automated:</strong> Inbound requests create tasks, assign owners, and send internal alerts and first-touch emails instantly.</p>
            </div>
          </li>
          <li class="content-block-item">
            <span class="content-block-item-num">5</span>
            <div class="content-block-item-body">
              <h3 class="content-block-item-title">Internal stakeholders are always asking for the same numbers</h3>
              <p class="content-block-item-problem">Repeating the same report builds for sales, leadership, and partners.</p>
              <p class="content-block-item-automated"><strong>Automated:</strong> Pre-built reports run on a schedule and post to Slack or email; one source of truth.</p>
            </div>
          </li>
          <li class="content-block-item">
            <span class="content-block-item-num">6</span>
            <div class="content-block-item-body">
              <h3 class="content-block-item-title">Onboarding new clients or campaigns is manual and error-prone</h3>
              <p class="content-block-item-problem">Checklists in docs, manual setup in each tool, easy to miss steps.</p>
              <p class="content-block-item-automated"><strong>Automated:</strong> Trigger onboarding sequences from a single event (e.g. deal won or campaign brief approved) across email, CRM, and project tools.</p>
            </div>
          </li>
        </ol>
      </section>
    </div>
  </div>
`;

const CTA_INSERT_INDEX = 4;
/** First cell of 4th row (0-based: row 1 = 0–3, row 2 = 4–7, row 3 = 8–11, row 4 = 12–15) */
const DYNAMIC_MODULE_INSERT_INDEX = 12;

function renderCards() {
  refreshGrid();
}

function init() {
  renderPills();
  renderCardFilterMenu();
  renderSortMenu();
  renderCards();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
