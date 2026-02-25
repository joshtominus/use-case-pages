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
  {
    id: 'uc-1',
    title: 'Rank tracking and keyword alerts',
    copy: 'Get notified when rankings change or keywords hit targets so you can act without running manual reports.',
    solutionArea: 'seo',
    details: {
      intro: 'Get notified when rankings change or keywords hit targets so you can act without running manual reports. This use case helps SEO and content teams stay on top of SERP movements and take action quickly.',
      sections: [
        { title: 'What you get', items: ['Automatic rank checks for your target keywords at a schedule you choose', 'Alerts when positions change beyond a threshold (e.g. drop out of top 10)', 'Option to pipe data into Slack, email, or a spreadsheet for reporting'] },
        { title: 'How it works', items: ['Connect your rank-tracking or SEO tool (e.g. Ahrefs, SEMrush, or a custom source)', 'Trigger on a schedule or when the tool reports new data', 'Filter by keyword group, URL, or change magnitude and notify the right people'] },
        { title: 'Best for', items: ['SEO teams', 'Content strategists', 'Agencies managing multiple sites'] },
      ],
    },
  },
  {
    id: 'uc-2',
    title: 'Site health and crawl alerts',
    copy: 'Automate monitoring so broken links, redirects, and index issues surface in one place and trigger follow-up tasks.',
    solutionArea: 'seo',
    details: {
      intro: 'Automate monitoring so broken links, redirects, and index issues surface in one place and trigger follow-up tasks. Reduces the chance of issues going unnoticed until they impact traffic or conversions.',
      sections: [
        { title: 'What you get', items: ['Alerts when crawl or site-audit tools find new errors (broken links, redirect chains, index blobs)', 'Summary reports delivered to Slack, email, or a doc on a schedule', 'Optional creation of tasks or tickets when critical issues are found'] },
        { title: 'How it works', items: ['Trigger from your crawl/SEO platform when a crawl completes or when error count exceeds a threshold', 'Map findings into a consistent format (URL, issue type, severity)', 'Notify owners, post to a channel, or create follow-up tasks automatically'] },
      ],
    },
  },
  {
    id: 'uc-3',
    title: 'Lead routing and assignment',
    copy: 'Route and score leads automatically so the right rep gets notified and your CRM stays in sync with forms and ads.',
    solutionArea: 'lead-management',
    details: {
      intro: 'Route and score leads automatically so the right rep gets notified and your CRM stays in sync with forms and ads. Ensures no lead sits unassigned and that routing rules (round-robin, territory, score) are applied consistently.',
      sections: [
        { title: 'What you get', items: ['New leads from forms, ads, or other sources created as contacts/leads in your CRM', 'Automatic assignment by round-robin, territory, or lead score', 'Notifications in Slack or email to the assigned rep with key fields and link to the record'] },
        { title: 'How it works', items: ['Trigger when a form is submitted, a new row is added to a sheet, or an ad platform sends a lead', 'Enrich or score the lead (optional) using your CRM or another tool', 'Create or update the CRM record and assign owner; then notify the rep'] },
        { title: 'Best for', items: ['Sales ops', 'SDR teams', 'Marketing operations managing form-to-CRM flow'] },
      ],
    },
  },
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
const LEARN_MORE_MODAL = document.getElementById('learn-more-modal');
const LEARN_MORE_MODAL_CONTENT = document.getElementById('learn-more-modal-content');

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'views', label: 'Most views' },
  { value: 'runs', label: 'Most runs' },
  { value: 'favorited', label: 'Most starred' },
];

/** Related blog posts for the carousel (image, title, description, url) */
const RELATED_BLOG_POSTS = [
  {
    image: 'https://placehold.co/320x180/f5f0eb/201515?text=Automation+tips',
    imageAlt: 'Automation tips',
    title: '5 ways to automate repetitive tasks',
    description: 'Save time by letting workflows handle the busywork. Here’s how to spot opportunities and get started.',
    url: '#',
  },
  {
    image: 'https://placehold.co/320x180/f5f0eb/201515?text=Getting+started',
    imageAlt: 'Getting started',
    title: 'Getting started with automation',
    description: 'A quick guide to building your first workflow and connecting your tools—no code required.',
    url: '#',
  },
  {
    image: 'https://placehold.co/320x180/f5f0eb/201515?text=Use+cases',
    imageAlt: 'Use cases',
    title: 'How teams use automation by role',
    description: 'See how marketing, sales, and operations teams put automation to work every day.',
    url: '#',
  },
  {
    image: 'https://placehold.co/320x180/f5f0eb/201515?text=Best+practices',
    imageAlt: 'Best practices',
    title: 'Best practices for reliable workflows',
    description: 'Keep your automations running smoothly with these tips on error handling and maintenance.',
    url: '#',
  },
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

  function updatePillsEdgeMask() {
    if (!PILLS_CONTAINER) return;
    const { scrollLeft, scrollWidth, clientWidth } = PILLS_CONTAINER;
    const atStart = scrollLeft <= 1;
    const atEnd = scrollWidth - clientWidth <= 1 || scrollLeft >= scrollWidth - clientWidth - 1;
    PILLS_CONTAINER.classList.toggle('pills--at-start', atStart);
    PILLS_CONTAINER.classList.toggle('pills--at-end', atEnd);
  }

  leftArrow?.addEventListener('click', (e) => {
    e.preventDefault();
    PILLS_CONTAINER.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });
  rightArrow?.addEventListener('click', (e) => {
    e.preventDefault();
    PILLS_CONTAINER.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });
  PILLS_CONTAINER.addEventListener('scroll', () => {
    updateArrowState();
    updatePillsEdgeMask();
  });
  window.addEventListener('resize', () => {
    updateArrowState();
    updatePillsEdgeMask();
  });
  updateArrowState();
  updatePillsEdgeMask();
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
        <div class="card-actions">
          <div class="card-ctas">
            <a href="#build/${uc.id}" class="btn btn-primary card-cta-primary" data-use-case-id="${uc.id}" title="Get help building this (sign in required if not logged in)">Build this</a>
            <a href="#${uc.id}/details" class="btn card-cta-secondary" data-use-case-id="${uc.id}">Learn more</a>
          </div>
          <button type="button" class="card-share-btn" aria-label="Share this use case" title="Share" data-use-case-id="${uc.id}">
            <svg class="card-share-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </button>
        </div>
      </article>
    `;
  });
  // Insert non-card blocks in ascending index order (for 4-col layout; CSS makes them responsive)
  const inserts = [
    { index: CTA_INSERT_INDEX, html: CTA_CARD_HTML },
    { index: DYNAMIC_MODULE_INSERT_INDEX, html: DYNAMIC_MODULE_HTML },
    { index: CONTENT_BLOCK_CENTER_INSERT_INDEX, html: CONTENT_BLOCK_CENTER_HTML },
    { index: CONTENT_BLOCK_2_INSERT_INDEX, html: CONTENT_BLOCK_2_HTML },
    { index: CONTENT_BLOCK_3_INSERT_INDEX, html: CONTENT_BLOCK_3_HTML },
    { index: APPS_CAROUSEL_INSERT_INDEX, html: getAppsCarouselBlockHTML() },
  ];
  inserts.forEach(({ index, html }) => cards.splice(index, 0, html));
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
  const contentBlocks = GRID_CONTAINER.querySelectorAll('.grid-content-block[data-solution-area="cta"]');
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
  contentBlocks.forEach((el) => {
    el.hidden = !showAll;
    el.style.display = showAll ? '' : 'none';
  });
}

/** Render use case details (intro + sections with bullets) to HTML. LLM-friendly structure. */
function renderDetailsHtml(details) {
  if (!details || !details.sections || !details.sections.length) return '';
  let html = '';
  if (details.intro) {
    html += `<p class="modal-copy-intro">${escapeHtml(details.intro)}</p>`;
  }
  details.sections.forEach((section) => {
    html += `<h3 class="modal-copy-heading">${escapeHtml(section.title)}</h3>`;
    if (section.items && section.items.length) {
      html += '<ul class="modal-copy-list">';
      section.items.forEach((item) => {
        html += `<li>${escapeHtml(item)}</li>`;
      });
      html += '</ul>';
    }
  });
  return html;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/** Deterministic template language: "When X happens in [App], do Y in [App]" */
const TEMPLATE_TRIGGERS = [
  'a new row is added',
  'rankings update',
  'a form is submitted',
  'a lead is created',
  'a campaign completes',
  'a file is uploaded',
  'a deal stage changes',
  'an event is scheduled',
];
const TEMPLATE_ACTIONS = [
  'post a summary to Slack',
  'create a lead in HubSpot',
  'send an email in Mailchimp',
  'add a row in Google Sheets',
  'create a task in Notion',
  'update a record in Airtable',
  'notify the team in Slack',
  'trigger a workflow',
];
const TEMPLATE_SOURCE_APPS = ['Google Sheets', 'Typeform', 'Ahrefs', 'HubSpot', 'Stripe', 'Calendly', 'Slack', 'Airtable'];
const TEMPLATE_DEST_APPS = ['Slack', 'HubSpot', 'Mailchimp', 'Google Sheets', 'Notion', 'Airtable', 'Salesforce', 'Zendesk'];

function getMockTemplatesForUseCase(uc) {
  const seed = parseInt(uc.id.replace(/\D/g, '') || '0', 10) % 100;
  return [0, 1, 2, 3].map((i) => {
    const n = seed + i;
    const trigger = TEMPLATE_TRIGGERS[n % TEMPLATE_TRIGGERS.length];
    const action = TEMPLATE_ACTIONS[n % TEMPLATE_ACTIONS.length];
    const sourceApp = TEMPLATE_SOURCE_APPS[(n + i) % TEMPLATE_SOURCE_APPS.length];
    const destApp = TEMPLATE_DEST_APPS[(n + i + 1) % TEMPLATE_DEST_APPS.length];
    const title = `When ${trigger} in ${sourceApp}, ${action} in ${destApp}`;
    return {
      id: `t-${uc.id}-${i}`,
      title,
      copy: `Trigger: ${sourceApp}. Action: ${destApp}.`,
    };
  });
}

function openLearnMoreModal(uc) {
  if (!LEARN_MORE_MODAL || !LEARN_MORE_MODAL_CONTENT) return;
  const areaSlug = uc.solutionArea;
  const areaLabel = getAreaBySlug(areaSlug)?.label || areaSlug;
  const proof = getMockSocialProof(uc.id);
  const templates = getMockTemplatesForUseCase(uc);
  const detailsHtml = uc.details ? renderDetailsHtml(uc.details) : '';
  const fallbackCopy = `<p class="modal-copy-intro">${escapeHtml(uc.copy)}</p><p class="modal-copy-intro">Explore the templates below to see how others have built this use case and adapt them to your stack.</p>`;
  const copyBlock = detailsHtml || fallbackCopy;
  LEARN_MORE_MODAL_CONTENT.innerHTML = `
    <div class="modal-content-inner card--${areaSlug}">
      <span class="card-pill">${areaLabel}</span>
      <h2 id="modal-title" class="modal-title">${escapeHtml(uc.title)}</h2>
      <div class="modal-copy">${copyBlock}</div>
      <div class="modal-social-proof" aria-label="Use case engagement">
        <span class="modal-metric"><svg class="modal-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> ${formatCount(proof.views)} views</span>
        <span class="modal-metric"><svg class="modal-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> ${formatCount(proof.runs)} runs</span>
        <span class="modal-metric"><svg class="modal-metric-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> ${formatCount(proof.favorited)} favorited</span>
      </div>
      <a href="#build/${uc.id}" class="btn btn-primary modal-build-cta">Build this</a>
      <p class="modal-carousel-title">Templates</p>
      <div class="modal-carousel-wrapper">
        <button type="button" class="modal-carousel-arrow modal-carousel-arrow--left" aria-label="Scroll templates left" title="Scroll left">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="modal-carousel-track" aria-label="Template cards">
          ${templates.map((t) => `
            <div class="modal-template-card">
              <h3 class="modal-template-card-title">${escapeHtml(t.title)}</h3>
              <p class="modal-template-card-copy">${escapeHtml(t.copy)}</p>
              <a href="#build/${t.id}" class="btn btn-primary modal-template-card-build">Build</a>
            </div>
          `).join('')}
        </div>
        <button type="button" class="modal-carousel-arrow modal-carousel-arrow--right" aria-label="Scroll templates right" title="Scroll right">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  `;
  LEARN_MORE_MODAL.hidden = false;
  LEARN_MORE_MODAL.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  initModalCarousel();
}

function initModalCarousel() {
  const wrapper = LEARN_MORE_MODAL_CONTENT?.querySelector('.modal-carousel-wrapper');
  const track = wrapper?.querySelector('.modal-carousel-track');
  const leftArrow = wrapper?.querySelector('.modal-carousel-arrow--left');
  const rightArrow = wrapper?.querySelector('.modal-carousel-arrow--right');
  if (!track || !leftArrow || !rightArrow) return;
  const scrollStep = 216;
  function updateCarouselState() {
    const { scrollLeft, scrollWidth, clientWidth } = track;
    const atStart = scrollLeft <= 1;
    const atEnd = scrollWidth - clientWidth <= 1 || scrollLeft >= scrollWidth - clientWidth - 1;
    track.classList.toggle('modal-carousel-track--at-start', atStart);
    track.classList.toggle('modal-carousel-track--at-end', atEnd);
    leftArrow.disabled = atStart;
    rightArrow.disabled = atEnd;
  }
  leftArrow.addEventListener('click', () => {
    track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });
  rightArrow.addEventListener('click', () => {
    track.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });
  track.addEventListener('scroll', updateCarouselState);
  window.addEventListener('resize', updateCarouselState);
  updateCarouselState();
}

function closeLearnMoreModal() {
  if (!LEARN_MORE_MODAL) return;
  LEARN_MORE_MODAL.hidden = true;
  LEARN_MORE_MODAL.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/** Share use case via Web Share API or copy link fallback */
function shareUseCase(uc) {
  const url = `${window.location.origin}${window.location.pathname}#${uc.id}`;
  const title = uc.title;
  const text = `${uc.title} – ${uc.copy}`;
  if (navigator.share) {
    navigator.share({ title, text, url }).catch(() => {});
  } else {
    navigator.clipboard.writeText(url).then(() => {
      if (typeof document.querySelector('.card-share-btn') !== 'undefined') {
        const btn = document.querySelector(`.card-share-btn[data-use-case-id="${uc.id}"]`);
        if (btn) {
          const prev = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied');
          setTimeout(() => btn.setAttribute('aria-label', prev), 2000);
        }
      }
    }).catch(() => {});
  }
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

/**
 * Grid insert indices for 4-column layout (wide viewport).
 * Row 1: 0–3 cards | Row 2: 4=CTA, 5–7 cards | Row 3: 8–11 cards | Row 4: 12=module (full)
 * Row 5–7: 13–23 cards | Row 7: 21, 22=center block, 23, 24 | Row 8: 25–27 cards
 * Row 9: 28–31 cards | Row 10: 32=block 2 (left 2-col), 33–35 | Row 11: 36, 37=block 3 (right 2-col), 38, 39
 * Row 12: 40–45 cards (44,45 fill row) | Row 13: 46=apps (full), 47… | CSS: full-width blocks at 3/2/1 col.
 */
const CTA_INSERT_INDEX = 4;
const DYNAMIC_MODULE_INSERT_INDEX = 12;
const CONTENT_BLOCK_CENTER_INSERT_INDEX = 22;
const CONTENT_BLOCK_2_INSERT_INDEX = 32;
const CONTENT_BLOCK_3_INSERT_INDEX = 37;
const APPS_CAROUSEL_INSERT_INDEX = 46;

/** App names for the apps carousel block (Zapier-style integrations) */
const APPS_FOR_CAROUSEL = [
  { name: 'Slack', initial: 'Sl' },
  { name: 'Gmail', initial: 'Gm' },
  { name: 'Google Sheets', initial: 'GS' },
  { name: 'HubSpot', initial: 'Hb' },
  { name: 'Salesforce', initial: 'Sf' },
  { name: 'Mailchimp', initial: 'Mc' },
  { name: 'Stripe', initial: 'St' },
  { name: 'Notion', initial: 'No' },
  { name: 'Airtable', initial: 'At' },
  { name: 'Asana', initial: 'As' },
  { name: 'Trello', initial: 'Tr' },
  { name: 'Dropbox', initial: 'Db' },
  { name: 'Zoom', initial: 'Zm' },
  { name: 'Calendly', initial: 'Cl' },
  { name: 'Typeform', initial: 'Tf' },
  { name: 'Intercom', initial: 'Ic' },
  { name: 'Zendesk', initial: 'Zd' },
  { name: 'Meta Ads', initial: 'Ma' },
  { name: 'Google Ads', initial: 'Ga' },
  { name: 'LinkedIn', initial: 'Li' },
];

function getAppsCarouselBlockHTML() {
  const itemHtml = (app, colorIndex) =>
    `<span class="content-block-apps-icon content-block-apps-icon--color-${colorIndex}" title="${app.name}" aria-hidden="true"><span class="content-block-apps-icon-initial">${app.initial}</span></span>`;
  const trackContent = [...APPS_FOR_CAROUSEL, ...APPS_FOR_CAROUSEL]
    .map((app, i) => itemHtml(app, i % APPS_FOR_CAROUSEL.length))
    .join('');
  return `
  <div class="grid-content-block grid-content-block--full grid-content-block-apps" data-solution-area="cta" aria-label="Apps we support">
    <div class="content-block-apps-carousel content-block-apps-carousel--left" aria-hidden="true">
      <div class="content-block-apps-carousel-track">${trackContent}</div>
    </div>
    <div class="content-block-apps-cta">
      <h2 class="content-block-apps-cta-title">Use cases for your stack</h2>
      <p class="content-block-apps-cta-copy">Find workflows built for the apps you already use. Connect your tools and run use cases tailored to your tech stack.</p>
      <a href="#filter-by-app" class="btn btn-primary content-block-apps-cta-btn">Browse use cases by app</a>
    </div>
    <div class="content-block-apps-carousel content-block-apps-carousel--right" aria-hidden="true">
      <div class="content-block-apps-carousel-track">${trackContent}</div>
    </div>
  </div>`;
}

/** Center-aligned 2-col block: 2 rows above first 2-col block; 3 columns of icon, header, body */
const CONTENT_BLOCK_CENTER_HTML =
  '<div class="grid-content-block grid-content-block--2col grid-content-block--2col-center" data-solution-area="cta" aria-label="Contextual content">' +
  '<div class="content-block-triple">' +
  '<div class="content-block-triple-grid">' +
  '<div class="content-block-triple-item">' +
  '<span class="content-block-triple-icon" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>' +
  '<h3 class="content-block-triple-heading">Leads</h3>' +
  '<p class="content-block-triple-text">Capture and route leads from forms, ads, and landing pages into your CRM automatically. Notify the right rep by territory or round-robin, and keep contact data in sync across tools—no manual handoffs or copy-paste.</p>' +
  '</div>' +
  '<div class="content-block-triple-item">' +
  '<span class="content-block-triple-icon" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></span>' +
  '<h3 class="content-block-triple-heading">Reports</h3>' +
  '<p class="content-block-triple-text">Keep dashboards and reports up to date by syncing data from your tools on a schedule or when events happen. Pull from ads, web, email, and CRM into one view so stakeholders get the numbers they need without manual exports.</p>' +
  '</div>' +
  '<div class="content-block-triple-item">' +
  '<span class="content-block-triple-icon" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>' +
  '<h3 class="content-block-triple-heading">Content</h3>' +
  '<p class="content-block-triple-text">Publish and schedule content across channels from one workflow so your calendar and assets stay in sync. Create once and push to social, email, and your CMS—or trigger posts when new blog or product launches go live.</p>' +
  '</div>' +
  '</div></div></div>';

/** Second content block: 2 columns wide, contextual copy for marketing automation (LLM-friendly structure) */
const CONTENT_BLOCK_2_HTML = `
  <div class="grid-content-block grid-content-block--2col" data-solution-area="cta" aria-label="Contextual content">
    <section class="content-block-inline" aria-labelledby="content-block-2-title">
      <h2 id="content-block-2-title" class="content-block-inline-title">How to get the most from marketing use cases</h2>
      <p class="content-block-inline-intro">Use cases are pre-built workflows that connect your marketing tools. They help you automate repetitive tasks so your team can focus on strategy and creativity.</p>
      <h3 class="content-block-inline-heading">What you can do with these use cases</h3>
      <ul class="content-block-inline-list">
        <li>Start from a template and customize triggers, filters, and actions to fit your stack.</li>
        <li>Run workflows on a schedule (e.g. daily reports) or in real time (e.g. new lead → CRM and Slack).</li>
        <li>Combine multiple apps in one workflow so data flows between your CRM, email tool, ads platform, and more.</li>
      </ul>
      <h3 class="content-block-inline-heading">Who this is for</h3>
      <p class="content-block-inline-para">Marketing ops, demand gen, and growth teams that want to reduce manual work and keep systems in sync without writing code.</p>
    </section>
  </div>
`;

/** Third content block: 2 columns wide, right-aligned, image + text layout */
const CONTENT_BLOCK_3_HTML = `
  <div class="grid-content-block grid-content-block--2col grid-content-block--2col-right" data-solution-area="cta" aria-label="Contextual content">
    <div class="content-block-with-media">
      <div class="content-block-with-media-text">
        <h2 id="content-block-3-title" class="content-block-inline-title">Scale your marketing without scaling headcount</h2>
        <p class="content-block-inline-intro">Automation handles the repeatable work so your team can own strategy, creative, and optimization. See how teams use connected workflows to move faster.</p>
        <ul class="content-block-inline-list">
          <li>Sync leads and campaigns across tools automatically.</li>
          <li>Trigger follow-ups and reports on a schedule or when events happen.</li>
          <li>Keep dashboards and spreadsheets updated without manual exports.</li>
        </ul>
      </div>
      <div class="content-block-with-media-figure">
        <img src="https://placehold.co/400x240/f5f0eb/201515?text=Marketing+automation" alt="Marketing teams using connected workflows" width="400" height="240" class="content-block-media-img" loading="lazy" />
      </div>
    </div>
  </div>
`;

function renderCards() {
  refreshGrid();
}

/** Render related blog cards into the carousel track */
function renderBlogCarousel() {
  const track = document.getElementById('blog-carousel-track');
  if (!track || !RELATED_BLOG_POSTS.length) return;
  track.innerHTML = RELATED_BLOG_POSTS.map(
    (post) => `
    <article class="blog-card">
      <a href="${escapeHtml(post.url)}" class="blog-card-link">
        <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" class="blog-card-img" width="320" height="180" loading="lazy" />
        <h3 class="blog-card-title">${escapeHtml(post.title)}</h3>
        <p class="blog-card-description">${escapeHtml(post.description)}</p>
      </a>
    </article>
  `
  ).join('');
}

/** Init blog carousel scroll and arrow state */
function initBlogCarousel() {
  const wrapper = document.querySelector('.blog-carousel-wrapper');
  const track = document.getElementById('blog-carousel-track');
  const leftArrow = wrapper?.querySelector('.blog-carousel-arrow--left');
  const rightArrow = wrapper?.querySelector('.blog-carousel-arrow--right');
  if (!track || !leftArrow || !rightArrow) return;
  const cardWidth = 360;
  const gap = 24;
  const scrollStep = cardWidth + gap;
  function updateState() {
    const { scrollLeft, scrollWidth, clientWidth } = track;
    const atStart = scrollLeft <= 1;
    const atEnd = scrollWidth - clientWidth <= 1 || scrollLeft >= scrollWidth - clientWidth - 1;
    track.classList.toggle('blog-carousel-track--at-start', atStart);
    track.classList.toggle('blog-carousel-track--at-end', atEnd);
    leftArrow.disabled = atStart;
    rightArrow.disabled = atEnd;
  }
  leftArrow.addEventListener('click', () => {
    track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });
  rightArrow.addEventListener('click', () => {
    track.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });
  track.addEventListener('scroll', updateState);
  window.addEventListener('resize', updateState);
  updateState();
}

function init() {
  renderPills();
  renderCardFilterMenu();
  renderSortMenu();
  renderCards();
  renderBlogCarousel();
  initBlogCarousel();
  if (GRID_CONTAINER) {
    GRID_CONTAINER.addEventListener('click', (e) => {
      const shareBtn = e.target.closest('.card-share-btn');
      if (shareBtn) {
        e.preventDefault();
        const id = shareBtn.getAttribute('data-use-case-id');
        const uc = USE_CASES.find((u) => u.id === id);
        if (uc) shareUseCase(uc);
        return;
      }
    });
  }
  if (LEARN_MORE_MODAL) {
    const overlay = LEARN_MORE_MODAL.querySelector('.modal-overlay');
    const closeBtn = LEARN_MORE_MODAL.querySelector('.modal-close');
    if (overlay) overlay.addEventListener('click', closeLearnMoreModal);
    if (closeBtn) closeBtn.addEventListener('click', closeLearnMoreModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && LEARN_MORE_MODAL && !LEARN_MORE_MODAL.hidden) closeLearnMoreModal();
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
