/**
 * Marketing use cases — tagged by solution area for filter pills.
 * Taxonomy slugs match pill filters: seo, lead-management, content-marketing, etc.
 */

const PATH_SEGMENTS = (typeof window !== 'undefined' && window.location.pathname || '/').replace(/\/index\.html$/i, '').split('/').filter(Boolean);
function getBuildPageUrl(promptText) {
  // From root use build.html; from role/solution subdir (e.g. /marketing/, /seo/) use ../build.html
  const base = PATH_SEGMENTS.length >= 1 ? '../' : '';
  return base + 'build.html?prompt=' + encodeURIComponent(promptText || 'Help me build an automation.');
}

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
    title: 'I want to automate keyword research',
    copy: 'When my rank-tracking or SEO tool reports new data, check my target keywords and alert me in chat or email when positions change or hit my threshold—so I can act without running manual reports.',
    solutionArea: 'seo',
    details: {
      intro: 'When my rank-tracking or SEO tool reports new data, check my target keywords and alert me in chat or email when positions change or hit my threshold—so I can act without running manual reports. This use case helps SEO and content teams stay on top of SERP movements and take action quickly.',
      sections: [
        { title: 'What you get', items: ['Automatic rank checks for your target keywords at a schedule you choose', 'Alerts when positions change beyond a threshold (e.g. drop out of top 10)', 'Option to pipe data into Slack, email, or a spreadsheet for reporting'] },
        { title: 'How it works', items: ['Connect your rank-tracking or SEO tool (e.g. Ahrefs, SEMrush, or a custom source)', 'Trigger on a schedule or when the tool reports new data', 'Filter by keyword group, URL, or change magnitude and notify the right people'] },
        { title: 'Best for', items: ['SEO teams', 'Content strategists', 'Agencies managing multiple sites'] },
      ],
    },
  },
  {
    id: 'uc-2',
    title: 'I want to automatically monitor site health and crawl issues',
    copy: 'When my crawl or site-audit tool finishes a run, pull broken links, redirect chains, and index issues into one place and create a task or send an alert when critical issues appear so I can fix them before they impact traffic.',
    solutionArea: 'seo',
    details: {
      intro: 'When my crawl or site-audit tool finishes a run, pull broken links, redirect chains, and index issues into one place and create a task or send an alert when critical issues appear so I can fix them before they impact traffic. Reduces the chance of issues going unnoticed until they impact traffic or conversions.',
      sections: [
        { title: 'What you get', items: ['Alerts when crawl or site-audit tools find new errors (broken links, redirect chains, index blobs)', 'Summary reports delivered to Slack, email, or a doc on a schedule', 'Optional creation of tasks or tickets when critical issues are found'] },
        { title: 'How it works', items: ['Trigger from your crawl/SEO platform when a crawl completes or when error count exceeds a threshold', 'Map findings into a consistent format (URL, issue type, severity)', 'Notify owners, post to a channel, or create follow-up tasks automatically'] },
      ],
    },
  },
  {
    id: 'uc-3',
    title: 'I want to automate lead routing and assignment',
    copy: 'When a form, spreadsheet, or ad platform sends a new lead, create the contact in my CRM, score and assign by my rules (round-robin or territory), and notify the rep in chat or email so every lead is routed and no one is missed.',
    solutionArea: 'lead-management',
    details: {
      intro: 'When a form, spreadsheet, or ad platform sends a new lead, create the contact in my CRM, score and assign by my rules (round-robin or territory), and notify the rep in chat or email so every lead is routed and no one is missed. Ensures no lead sits unassigned and that routing rules are applied consistently.',
      sections: [
        { title: 'What you get', items: ['New leads from forms, ads, or other sources created as contacts/leads in your CRM', 'Automatic assignment by round-robin, territory, or lead score', 'Notifications in Slack or email to the assigned rep with key fields and link to the record'] },
        { title: 'How it works', items: ['Trigger when a form is submitted, a new row is added to a sheet, or an ad platform sends a lead', 'Enrich or score the lead (optional) using your CRM or another tool', 'Create or update the CRM record and assign owner; then notify the rep'] },
        { title: 'Best for', items: ['Sales ops', 'SDR teams', 'Marketing operations managing form-to-CRM flow'] },
      ],
    },
  },
  { id: 'uc-4', title: 'I want to keep leads engaged with follow-up automatically', copy: 'When a lead in my CRM has had no activity for X days, add them to a nurture sequence in my email platform and sync any updated contact fields back to my CRM so follow-up runs and data stays consistent.', solutionArea: 'lead-management' },
  { id: 'uc-5', title: 'I want to publish content across channels automatically', copy: 'When I approve or schedule a piece of content, publish it to my chosen social and blog channels on the set date and update my content calendar or project tool so everything goes out on time and the calendar stays accurate.', solutionArea: 'content-marketing' },
  { id: 'uc-6', title: 'I want to repurpose content into new formats automatically', copy: 'When a new blog post is published in my CMS, turn it into social snippets, email briefs, or newsletter sections and push each format to my social scheduler and email platform so I repurpose once and it lands in the right place.', solutionArea: 'content-marketing' },
  { id: 'uc-7', title: 'I want to trigger campaigns from signups automatically', copy: 'When someone submits my form or signs up on my landing page, create or update the contact in my CRM, add them to the right list in my email platform, and start the welcome or nurture sequence I chose so every signup gets the right series from day one.', solutionArea: 'email-marketing' },
  { id: 'uc-8', title: 'I want to segment and sync my email lists automatically', copy: 'When a contact’s segment or behavior changes in my CRM or on my site, sync that segment or tag to my email platform and trigger the matching campaign (e.g. nurture or win-back) so lists and sends stay in sync and messages are timely.', solutionArea: 'email-marketing' },
  { id: 'uc-9', title: 'I want to schedule and post to social everywhere automatically', copy: 'When I add a post to my content calendar or mark it approved, publish it to my connected social accounts on the scheduled time so I create once and it goes to every channel without opening each social app.', solutionArea: 'social-media' },
  { id: 'uc-10', title: 'I want to capture social engagement in my CRM automatically', copy: 'When my social listening or inbox tool gets a comment, DM, or mention, create or update the contact in my CRM and add a row to my spreadsheet or activity log so I can report and follow up from one place.', solutionArea: 'social-media' },
  { id: 'uc-11', title: 'I want to automatically sync ad spend and conversion data', copy: 'On a schedule I set, pull spend and conversion data from my ad platforms into my BI tool or spreadsheet so my dashboards and reports stay current without manual export.', solutionArea: 'paid-advertising' },
  { id: 'uc-12', title: 'I want to get alerts on ad budget and performance automatically', copy: 'When spend or performance in my ad platform crosses a threshold I set (e.g. budget cap or CPA spike), send an alert to my chat or email so I can adjust without checking the dashboard constantly.', solutionArea: 'paid-advertising' },
  { id: 'uc-13', title: 'I want to automatically sync event attendees to my CRM', copy: 'When someone registers in my event platform, create or update the contact in my CRM, add them to the right list in my email platform, and tag them by track or ticket type so I have one record and the right follow-up.', solutionArea: 'event-marketing' },
  { id: 'uc-14', title: 'I want to automate event reminders and follow-ups', copy: 'When the event date is approaching or has passed, send session and check-in reminders from my email platform, and after the event trigger a survey and add responses to my CRM or spreadsheet so I don’t send these manually.', solutionArea: 'event-marketing' },
  { id: 'uc-15', title: 'I want to automatically monitor brand mentions and sentiment', copy: 'When my listening or monitoring tool finds a brand mention or sentiment change, notify my team in chat or email and add the clip or link to my asset library or report so we can respond and reuse coverage.', solutionArea: 'brand-pr' },
  { id: 'uc-16', title: 'I want to turn press and reviews into assets automatically', copy: 'When a new press hit or review appears in my monitoring or review tool, save the link and snippet to my asset library or report template so sales and marketing always have the latest proof in one place.', solutionArea: 'brand-pr' },
  { id: 'uc-17', title: 'I want to build unified marketing dashboards automatically', copy: 'On a schedule I set, pull metrics from my ad platforms, analytics, and email platform into one report in my BI tool or spreadsheet so I always have a single, up-to-date view of the numbers.', solutionArea: 'marketing-analytics' },
  { id: 'uc-18', title: 'I want to automate reporting and exports', copy: 'When data is ready in each source (ads, web, email), export it into my BI tool or spreadsheet in the format I need so reporting runs on a schedule without copy-paste.', solutionArea: 'marketing-analytics' },
  { id: 'uc-19', title: 'I want to score and route demand automatically', copy: 'When a form or ad platform sends a new lead, create the contact in my CRM, run my scoring rules, assign the lead, and trigger the right nurture flow in my email platform so demand is scored and followed up by behavior.', solutionArea: 'demand-gen' },
  { id: 'uc-20', title: 'I want to connect top-of-funnel to pipeline automatically', copy: 'When a touchpoint or conversion happens (form, ad, email, event), sync it to my CRM and attribution or BI tool so every touchpoint is tied to pipeline and I have one view of attribution.', solutionArea: 'demand-gen' },
  { id: 'uc-21', title: 'I want to keep launch checklists in sync automatically', copy: 'When launch tasks, feedback, or release notes change in my project or doc tool, update the other linked docs and notify the right channel or team so launch checklists and release info stay in sync everywhere.', solutionArea: 'product-marketing' },
  { id: 'uc-22', title: 'I want to share positioning and enablement updates automatically', copy: 'When I publish or update a positioning or enablement doc, notify the right teams in chat or email and update the link in my wiki or knowledge base so everyone gets the latest version in one place.', solutionArea: 'product-marketing' },
  { id: 'uc-23', title: 'I want to track co-marketing campaigns automatically', copy: 'When a co-marketing campaign runs or a partner lead comes in, record it in my CRM or partner portal and sync attribution to my spreadsheet or BI tool so partner ops have current reporting without manual entry.', solutionArea: 'partner-marketing' },
  { id: 'uc-24', title: 'I want to automate partner asset handoffs', copy: 'When a partner campaign goes live or a handoff is due, send the agreed report from my BI or spreadsheet to the partner and add the asset to our shared folder or portal so handoffs and reporting happen on time.', solutionArea: 'partner-marketing' },
  { id: 'uc-25', title: 'I want to check meta tags and schema automatically', copy: 'When my SEO or crawl tool runs, check meta titles, descriptions, and schema across my pages and alert me in chat or email when something is missing or broken so I can fix it before it hurts rankings.', solutionArea: 'seo' },
  { id: 'uc-26', title: 'I want to track backlinks and competitors automatically', copy: 'On a schedule, pull backlink and competitor ranking data from my SEO tool into my spreadsheet or BI tool and alert me when changes pass my threshold so I can react without running manual audits.', solutionArea: 'seo' },
  { id: 'uc-27', title: 'I want to surface content gaps and opportunities automatically', copy: 'When my SEO or keyword tool surfaces new keyword or topic opportunities, add them as ideas or tasks to my content calendar or project tool so the content team can prioritize without switching tools.', solutionArea: 'seo' },
  { id: 'uc-28', title: 'I want to enrich leads with data automatically', copy: 'When a new lead is created in my CRM (from a form, ad, or event), call my enrichment provider and write firmographic and contact data back to the CRM record so reps see full context as soon as they open it.', solutionArea: 'lead-management' },
  { id: 'uc-29', title: 'I want to assign leads by round-robin or territory automatically', copy: 'When a new lead enters my CRM, apply my rules (territory or round-robin) and set the owner and any assignment fields so distribution stays fair and the CRM is always up to date.', solutionArea: 'lead-management' },
  { id: 'uc-30', title: 'I want to automate content approval and publishing', copy: 'When content is submitted for review, move it through my approval steps in my project or doc tool, and when it’s approved, publish to the right channel (blog, social, email) so it goes live without manual handoffs.', solutionArea: 'content-marketing' },
  { id: 'uc-31', title: 'I want to push content performance into strategy docs automatically', copy: 'On a schedule, pull top-performing content metrics from my analytics or CMS into my strategy doc or spreadsheet so planning and prioritization stay data-driven.', solutionArea: 'content-marketing' },
  { id: 'uc-32', title: 'I want to automate A/B test results and rollout', copy: 'When my A/B or experiment tool reports a winner, write the result to my doc or spreadsheet and trigger the rollout in my CMS or the next test so we ship the winner and keep testing without manual steps.', solutionArea: 'content-marketing' },
  { id: 'uc-33', title: 'I want to run re-engagement and win-back campaigns automatically', copy: 'When a subscriber in my email platform hasn’t opened or clicked for X days, add them to my win-back or re-engagement flow so I re-engage inactive subscribers without manually rebuilding lists.', solutionArea: 'email-marketing' },
  { id: 'uc-34', title: 'I want to send transactional and triggered emails automatically', copy: 'When a purchase, signup, or key action happens in my e‑commerce or CRM, send the matching transactional email (confirmation, receipt, follow-up) from my email platform so every customer gets the right message on time.', solutionArea: 'email-marketing' },
  { id: 'uc-35', title: 'I want to keep email lists clean and compliant automatically', copy: 'When someone unsubscribes or bounces in my email platform, update the contact in my CRM and any other email or ad tools so lists stay clean and compliant without manual sync.', solutionArea: 'email-marketing' },
  { id: 'uc-36', title: 'I want to automatically monitor hashtags and trends', copy: 'When my social listening tool finds a mention for my hashtag or trend, create or update the contact in my CRM and add a row to my report or spreadsheet so I can respond and report from one place.', solutionArea: 'social-media' },
  { id: 'uc-37', title: 'I want to discover influencers and UGC automatically', copy: 'When my social or listening tool surfaces a high-engagement post or creator, add them to my spreadsheet or project brief so I can reach out for UGC or partnership without hunting manually.', solutionArea: 'social-media' },
  { id: 'uc-38', title: 'I want to use social proof and reviews in ads automatically', copy: 'When a new review or testimonial appears in my review or survey tool, push the quote or asset to my ad platform and landing page tool so creative and pages stay fresh with social proof.', solutionArea: 'social-media' },
  { id: 'uc-39', title: 'I want to keep ad creative and copy in sync automatically', copy: 'When I update creative or copy in my primary asset or ad tool, push the new version to my other ad platforms so every channel runs the same creative and launches stay consistent.', solutionArea: 'paid-advertising' },
  { id: 'uc-40', title: 'I want to report on conversions and ROAS automatically', copy: 'On a schedule, pull conversion and ROAS from my ad platforms into one report in my BI tool or spreadsheet, by campaign and channel, so stakeholders get a single report on time.', solutionArea: 'paid-advertising' },
  { id: 'uc-41', title: 'I want to automatically sync audience lists across ad platforms', copy: 'When I update an audience or suppression list in one place (CRM, email platform, or master list), push it to my ad platforms so targeting and exclusions stay in sync everywhere.', solutionArea: 'paid-advertising' },
  { id: 'uc-42', title: 'I want to send event check-in and session reminders automatically', copy: 'When the event date is close, send session and check-in reminders from my email platform using the attendee list from my event platform so everyone knows when and where to show up.', solutionArea: 'event-marketing' },
  { id: 'uc-43', title: 'I want to automate post-event nurture and feedback', copy: 'When the event ends, trigger a survey from my email or survey tool and add responses to my CRM or spreadsheet, then start the post-event nurture flow so I capture feedback and follow up without manual emails.', solutionArea: 'event-marketing' },
  { id: 'uc-44', title: 'I want to keep speaker and session info in sync automatically', copy: 'When I update the agenda or speaker list in my event platform or doc, refresh the registration confirmation and event page so attendees and the site always see the latest details.', solutionArea: 'event-marketing' },
  { id: 'uc-45', title: 'I want to automatically monitor for crisis and alerts', copy: 'When my listening or monitoring tool detects a spike in negative sentiment or mention volume, send an alert to the right people in chat or email so we can respond before it becomes a crisis.', solutionArea: 'brand-pr' },
  { id: 'uc-46', title: 'I want to track awards and submissions automatically', copy: 'When an award deadline or submission date is in my spreadsheet or project tool, send a reminder to the owner in chat or email so we never miss a deadline.', solutionArea: 'brand-pr' },
  { id: 'uc-47', title: 'I want to build a spokesperson and quote library automatically', copy: 'When a new quote or press hit appears in my monitoring or doc tool, add it to my asset library or knowledge base with the right tags so sales and marketing can find and use it easily.', solutionArea: 'brand-pr' },
  { id: 'uc-48', title: 'I want to map attribution and touchpoints automatically', copy: 'When a touchpoint or conversion is recorded in my analytics or CRM, map it to the right campaign and channel in my attribution or BI tool so attribution stays clear without manual tagging.', solutionArea: 'marketing-analytics' },
  { id: 'uc-49', title: 'I want to get anomaly and threshold alerts automatically', copy: 'When a metric in my analytics or BI tool spikes, drops, or crosses a threshold I set, send an alert to my chat or email so I can investigate right away.', solutionArea: 'marketing-analytics' },
  { id: 'uc-50', title: 'I want to distribute reports on a schedule automatically', copy: 'On a schedule I set (e.g. weekly or monthly), build the report from my BI tool or spreadsheet and send it to the right stakeholders by email or chat so everyone stays aligned on the numbers.', solutionArea: 'marketing-analytics' },
  { id: 'uc-51', title: 'I want to send form and landing page leads to my CRM automatically', copy: 'When someone submits my form or lands on my gated page, create or update the contact in my CRM and trigger the right follow-up flow in my email or CRM so every lead is captured and nurtured.', solutionArea: 'demand-gen' },
  { id: 'uc-52', title: 'I want to automate webinar and gated content follow-up', copy: 'When someone attends my webinar or downloads gated content in my platform, add them to the right segment in my CRM and email platform and start the nurture sequence I chose so they get the right follow-up from day one.', solutionArea: 'demand-gen' },
  { id: 'uc-53', title: 'I want to automate MQL and SQL handoffs', copy: 'When a lead in my CRM hits my MQL or SQL criteria (score or behavior), update the status and owner, and notify the sales rep in chat or email so pipeline stays accurate and reps act fast.', solutionArea: 'demand-gen' },
  { id: 'uc-54', title: 'I want to keep competitive battle cards updated automatically', copy: 'When I update competitive intel or positioning in my doc or wiki, push those changes to my battle cards and enablement docs so sales and product always have the latest version.', solutionArea: 'product-marketing' },
  { id: 'uc-55', title: 'I want to distribute release notes and changelogs automatically', copy: 'When I publish or update release notes in my doc or product tool, post them to the right channels (internal wiki, email, chat) and notify the teams I choose so everyone sees the latest release.', solutionArea: 'product-marketing' },
  { id: 'uc-56', title: 'I want to route customer feedback to the roadmap automatically', copy: 'When a feature request or feedback comes in from my survey, support tool, or CRM, create or update the item in my roadmap or prioritization tool and tag it for product and PMM so nothing gets lost.', solutionArea: 'product-marketing' },
  { id: 'uc-57', title: 'I want to track partner leads and MDF automatically', copy: 'When a partner-sourced lead is created or MDF is used, record it in my CRM or partner portal and sync to my spreadsheet or BI tool so attribution and partner reporting are always current.', solutionArea: 'partner-marketing' },
  { id: 'uc-58', title: 'I want to activate co-branded campaigns automatically', copy: 'When a co-branded campaign is set live in my ad or campaign tool, sync the creative and tracking to the partner’s side and pull results into a shared report so both sides see the same numbers.', solutionArea: 'partner-marketing' },
  { id: 'uc-59', title: 'I want to fulfill partner asset requests automatically', copy: 'When a partner requests an asset (from my portal or form), find the right asset in my library, send it by email or add it to the partner portal, and log the handoff so partners get what they need without manual tickets.', solutionArea: 'partner-marketing' },
  { id: 'uc-60', title: 'I want to automatically monitor SERPs and snippets', copy: 'On a schedule, pull SERP feature and snippet data from my SEO tool into my spreadsheet or report and alert me when my pages gain or lose features so I can optimize for featured results.', solutionArea: 'seo' },
  { id: 'uc-61', title: 'I want to track keyword cannibalization automatically', copy: 'When my SEO tool finds overlapping or cannibalizing pages, add them to my spreadsheet and alert me in chat so I can consolidate or differentiate content.', solutionArea: 'seo' },
  { id: 'uc-62', title: 'I want to monitor core Web Vitals and UX metrics automatically', copy: 'When my analytics or SEO tool reports Core Web Vitals or UX scores, push the data to my BI tool and alert me when a page drops below my threshold so I can fix issues quickly.', solutionArea: 'seo' },
  { id: 'uc-63', title: 'I want to automate sitemap submission and index checks', copy: 'When I publish or update my sitemap, notify my search console or indexing tool and run a quick index check so new pages get discovered without manual submission.', solutionArea: 'seo' },
  { id: 'uc-64', title: 'I want to track featured snippet and PAA opportunities automatically', copy: 'When my SEO tool identifies featured snippet or PAA opportunities, add them to my content brief or project tool so the team can prioritize answer-focused content.', solutionArea: 'seo' },
  { id: 'uc-65', title: 'I want to sync SEO tasks to my project tool automatically', copy: 'When my crawl or audit tool creates a list of issues, create or update tasks in my project tool with URL and severity so dev and content can track fixes.', solutionArea: 'seo' },
  { id: 'uc-66', title: 'I want to get alerts when competitors change strategy automatically', copy: 'When my competitor-tracking or SEO tool detects big ranking or content changes, send a summary to my chat or email so I can react to market moves.', solutionArea: 'seo' },
  { id: 'uc-67', title: 'I want to build keyword clusters and topic maps automatically', copy: 'When my keyword or SEO tool updates clusters or topic data, push the map to my spreadsheet or content calendar so strategy stays aligned with search demand.', solutionArea: 'seo' },
  { id: 'uc-68', title: 'I want to validate redirects and 404s automatically', copy: 'When my crawl or monitoring tool finds new 404s or redirect chains, create tasks and notify the right owner so broken links get fixed before they hurt SEO.', solutionArea: 'seo' },
  { id: 'uc-69', title: 'I want to track local pack and map rankings automatically', copy: 'When my local SEO or rank-tracking tool reports local pack or map position changes, alert me and push data to my report so local visibility stays on the radar.', solutionArea: 'seo' },
  { id: 'uc-70', title: 'I want to automate image alt and file naming checks', copy: 'When my crawl or SEO tool finds images missing alt text or with weak file names, add them to a checklist in my project tool so we can fix at scale.', solutionArea: 'seo' },
  { id: 'uc-71', title: 'I want to monitor SEO ROI and conversion by landing page automatically', copy: 'On a schedule, pull organic traffic and conversion data by landing page from my analytics into my spreadsheet so we can see which pages drive pipeline.', solutionArea: 'seo' },
  { id: 'uc-72', title: 'I want to surface cannibalization and consolidation opportunities automatically', copy: 'When my SEO tool flags topic overlap or consolidation opportunities, add them to my content calendar with a priority so we can merge or differentiate.', solutionArea: 'seo' },
  { id: 'uc-73', title: 'I want to track international and hreflang coverage automatically', copy: 'When my SEO or crawl tool checks hreflang or international targeting, alert me when tags are missing or inconsistent so we stay compliant across locales.', solutionArea: 'seo' },
  { id: 'uc-74', title: 'I want to get weekly SEO score and trend summaries automatically', copy: 'On a schedule, pull SEO health or score data from my tool into a summary and send it to my chat or email so I stay on top of trends without logging in.', solutionArea: 'seo' },
  { id: 'uc-75', title: 'I want to automate internal linking suggestions', copy: 'When my SEO or content tool suggests internal links, add them as tasks or recommendations to my CMS or project tool so writers can implement without switching tools.', solutionArea: 'seo' },
  { id: 'uc-76', title: 'I want to track voice and featured snippet wins automatically', copy: 'When my rank-tracking or SEO tool reports position zero or voice result changes, push the data to my report and alert me so we can double down on winners.', solutionArea: 'seo' },
  { id: 'uc-77', title: 'I want to monitor domain authority and link growth automatically', copy: 'On a schedule, pull domain or link metrics from my SEO tool into my spreadsheet and alert me when growth or drops pass my threshold so I can investigate.', solutionArea: 'seo' },
  { id: 'uc-78', title: 'I want to sync lead status changes across tools automatically', copy: 'When a lead’s status or stage changes in my CRM, update the same in my email platform and any other tools so everyone sees the same pipeline state.', solutionArea: 'lead-management' },
  { id: 'uc-79', title: 'I want to trigger lead re-engagement when deals go stale automatically', copy: 'When a deal in my CRM has had no activity for X days, add the contact to a re-engagement flow in my email platform and notify the rep so we don’t lose pipeline.', solutionArea: 'lead-management' },
  { id: 'uc-80', title: 'I want to create tasks when high-value leads come in automatically', copy: 'When a new lead in my CRM meets my high-value criteria (score or source), create a task for the rep in my project tool and send a chat alert so they follow up fast.', solutionArea: 'lead-management' },
  { id: 'uc-81', title: 'I want to keep lead source and UTM data in sync automatically', copy: 'When a lead is created from a form or ad, write the source and UTM fields to my CRM and sync to my attribution tool so reporting stays accurate.', solutionArea: 'lead-management' },
  { id: 'uc-82', title: 'I want to notify the team when a lead hits a milestone automatically', copy: 'When a lead in my CRM hits a milestone (e.g. first meeting booked or demo completed), notify the team in chat and update the record so everyone stays in the loop.', solutionArea: 'lead-management' },
  { id: 'uc-83', title: 'I want to assign leads by industry or segment automatically', copy: 'When a new lead enters my CRM, use firmographic or form data to assign them to the right rep or team by industry or segment so distribution matches capacity.', solutionArea: 'lead-management' },
  { id: 'uc-84', title: 'I want to sync unsubscribes and preferences from email to CRM automatically', copy: 'When someone unsubscribes or updates preferences in my email platform, update the contact in my CRM and any suppression lists so we respect choices everywhere.', solutionArea: 'lead-management' },
  { id: 'uc-85', title: 'I want to run lead deduplication and merge checks automatically', copy: 'When a new lead is created or updated in my CRM, check for duplicates and create a merge task or merge automatically so we don’t double-count or double-email.', solutionArea: 'lead-management' },
  { id: 'uc-86', title: 'I want to push lead activity into a rep dashboard automatically', copy: 'When a lead has new activity (email open, page view, form submit), push the event to my BI tool or dashboard so reps see engagement without opening every tool.', solutionArea: 'lead-management' },
  { id: 'uc-87', title: 'I want to trigger nurture when a lead is disqualified automatically', copy: 'When a lead is marked disqualified or no-opportunity in my CRM, add them to a long-term nurture track in my email platform so we stay top of mind.', solutionArea: 'lead-management' },
  { id: 'uc-88', title: 'I want to score leads by engagement and fit automatically', copy: 'When a lead’s behavior or firmographic data updates, recalculate their score in my CRM and update the owner or segment so routing and prioritization stay current.', solutionArea: 'lead-management' },
  { id: 'uc-89', title: 'I want to create contacts from event check-ins automatically', copy: 'When someone checks in at my event in my event platform, create or update the contact in my CRM and tag them so we can follow up post-event.', solutionArea: 'lead-management' },
  { id: 'uc-90', title: 'I want to notify sales when a lead views pricing or key pages automatically', copy: 'When my tracking or analytics tool sees a lead view a key page (e.g. pricing), notify the rep in chat and log the activity in my CRM so they can time outreach.', solutionArea: 'lead-management' },
  { id: 'uc-91', title: 'I want to keep lead and contact data consistent across CRMs automatically', copy: 'When a contact is updated in one CRM or source of truth, sync the changes to my other tools so every system has the same name, email, and fields.', solutionArea: 'lead-management' },
  { id: 'uc-92', title: 'I want to route inbound requests by product or topic automatically', copy: 'When a form or chat submission comes in, use the topic or product selected to route to the right team or rep in my CRM and project tool so nothing gets missed.', solutionArea: 'lead-management' },
  { id: 'uc-93', title: 'I want to trigger win-back when churned customers return automatically', copy: 'When a churned or lapsed contact shows up again (e.g. form submit or event), add them to a win-back flow and notify the former owner so we can re-engage.', solutionArea: 'lead-management' },
  { id: 'uc-94', title: 'I want to sync lead and account data between CRM and marketing platform automatically', copy: 'When a lead or account is created or updated in my CRM, sync the record to my marketing or attribution platform so campaigns and reporting stay in sync.', solutionArea: 'lead-management' },
  { id: 'uc-95', title: 'I want to turn blog posts into LinkedIn articles automatically', copy: 'When I publish a new post in my CMS, create or update the matching LinkedIn article and notify the author so distribution stays consistent without copy-paste.', solutionArea: 'content-marketing' },
  { id: 'uc-96', title: 'I want to schedule content based on performance data automatically', copy: 'When my analytics or CMS reports top-performing topics or times, push those insights to my content calendar so we can plan the next pieces data-driven.', solutionArea: 'content-marketing' },
  { id: 'uc-97', title: 'I want to notify stakeholders when content is published automatically', copy: 'When content is published in my CMS, send the link and summary to the right channel or email list so stakeholders can share or review without checking the site.', solutionArea: 'content-marketing' },
  { id: 'uc-98', title: 'I want to add new content to my newsletter queue automatically', copy: 'When a new post is published and tagged for newsletter, add it to my email platform’s content block or queue so the next send stays fresh.', solutionArea: 'content-marketing' },
  { id: 'uc-99', title: 'I want to update internal links when new content goes live automatically', copy: 'When new content is published, suggest or add internal links from and to relevant existing pages in my CMS so we strengthen the content graph over time.', solutionArea: 'content-marketing' },
  { id: 'uc-100', title: 'I want to pull content ideas from search and social automatically', copy: 'When my keyword or social tool surfaces trending topics or questions, add them as ideas to my content calendar or project tool so we can prioritize by demand.', solutionArea: 'content-marketing' },
  { id: 'uc-101', title: 'I want to run content expiration and refresh checks automatically', copy: 'When my CMS or SEO tool flags outdated or expiring content, create refresh tasks in my project tool and notify owners so we keep content accurate.', solutionArea: 'content-marketing' },
  { id: 'uc-102', title: 'I want to distribute gated content and lead magnets automatically', copy: 'When I publish a new gated asset (eBook, template), add it to my landing page and form options and notify the demand team so campaigns can use it right away.', solutionArea: 'content-marketing' },
  { id: 'uc-103', title: 'I want to sync content calendar with campaign calendar automatically', copy: 'When I add or move items on my content calendar, update the campaign or launch calendar in my project tool so marketing and content stay aligned.', solutionArea: 'content-marketing' },
  { id: 'uc-104', title: 'I want to push content metrics into a shared report automatically', copy: 'On a schedule, pull views, engagement, and conversion by content from my analytics into a shared report so the team can see what’s working.', solutionArea: 'content-marketing' },
  { id: 'uc-105', title: 'I want to trigger content creation tasks from keyword gaps automatically', copy: 'When my SEO or keyword tool finds a content gap, create a brief or task in my project tool and assign to the right writer so we fill gaps systematically.', solutionArea: 'content-marketing' },
  { id: 'uc-106', title: 'I want to repurpose webinars into clips and quotes automatically', copy: 'When a webinar recording is ready, push it to my asset library and create clip or quote tasks for social and sales so we reuse the content without manual editing.', solutionArea: 'content-marketing' },
  { id: 'uc-107', title: 'I want to keep content and brand guidelines in sync automatically', copy: 'When I update brand or content guidelines in my wiki, notify content and design and update any linked checklists so everyone uses the latest standards.', solutionArea: 'content-marketing' },
  { id: 'uc-108', title: 'I want to schedule content by persona and stage automatically', copy: 'When I tag content by persona or stage in my CMS, sync that metadata to my email and campaign tools so we can target the right content to the right audience.', solutionArea: 'content-marketing' },
  { id: 'uc-109', title: 'I want to get alerts when content underperforms or spikes automatically', copy: 'When a piece of content’s traffic or engagement crosses a threshold (spike or drop), alert the owner in chat or email so we can promote or fix it.', solutionArea: 'content-marketing' },
  { id: 'uc-110', title: 'I want to build content roundups and digests automatically', copy: 'On a schedule, pull top content by topic or team from my CMS into a roundup template and send it to my email or chat so we can share the best of what we published.', solutionArea: 'content-marketing' },
  { id: 'uc-111', title: 'I want to sync email engagement back to my CRM automatically', copy: 'When a contact opens, clicks, or unsubscribes in my email platform, update the record and activity in my CRM so sales and marketing see the same engagement.', solutionArea: 'email-marketing' },
  { id: 'uc-112', title: 'I want to trigger flows when someone downloads a resource automatically', copy: 'When someone downloads a gated asset in my form or CMS, add them to the right list in my email platform and start the nurture flow I chose so they get the right follow-up.', solutionArea: 'email-marketing' },
  { id: 'uc-113', title: 'I want to run sunset and re-permission campaigns automatically', copy: 'When a contact hasn’t engaged for X months, add them to a sunset or re-permission flow so we stay compliant and keep the list engaged.', solutionArea: 'email-marketing' },
  { id: 'uc-114', title: 'I want to keep email and ad audiences in sync automatically', copy: 'When I update a segment or list in my email platform, push it to my ad platform as an audience or suppression list so targeting and exclusions stay aligned.', solutionArea: 'email-marketing' },
  { id: 'uc-115', title: 'I want to send personalized send-time emails automatically', copy: 'When my email platform determines the best send time for a contact, schedule the send for that time so we maximize opens without manual testing.', solutionArea: 'email-marketing' },
  { id: 'uc-116', title: 'I want to trigger post-purchase or onboarding series automatically', copy: 'When a purchase or signup is recorded in my e‑commerce or CRM, start the matching post-purchase or onboarding sequence in my email platform so every customer gets the right journey.', solutionArea: 'email-marketing' },
  { id: 'uc-117', title: 'I want to A/B test subject lines and log results automatically', copy: 'When my email platform finishes an A/B test, write the winner and metrics to my spreadsheet or doc so we can use learnings for the next campaign.', solutionArea: 'email-marketing' },
  { id: 'uc-118', title: 'I want to add webinar registrants to a series automatically', copy: 'When someone registers for my webinar in my event platform, add them to the pre- and post-webinar email series in my email tool so they get reminders and follow-up.', solutionArea: 'email-marketing' },
  { id: 'uc-119', title: 'I want to sync email bounces and invalid addresses across tools automatically', copy: 'When my email platform marks an address as bounce or invalid, update or remove it in my CRM and ad tools so we don’t waste sends or budget.', solutionArea: 'email-marketing' },
  { id: 'uc-120', title: 'I want to trigger milestone and celebration emails automatically', copy: 'When a customer hits a milestone (e.g. first year, usage tier) in my CRM or product, send a celebration or thank-you email from my email platform so we nurture loyalty.', solutionArea: 'email-marketing' },
  { id: 'uc-121', title: 'I want to run preference center and survey flows automatically', copy: 'When someone clicks a preference or survey link in an email, update their profile in my email platform and CRM and trigger the next email in the flow so we respect choices.', solutionArea: 'email-marketing' },
  { id: 'uc-122', title: 'I want to distribute daily or weekly digest emails automatically', copy: 'On a schedule, pull the top content or updates from my CMS or analytics into a digest template and send it to the right list so subscribers get a consistent roundup.', solutionArea: 'email-marketing' },
  { id: 'uc-123', title: 'I want to trigger cart and browse abandonment emails automatically', copy: 'When my e‑commerce or tracking tool reports cart or browse abandonment, trigger the matching recovery email from my email platform so we win back lost conversions.', solutionArea: 'email-marketing' },
  { id: 'uc-124', title: 'I want to keep email and social audiences aligned automatically', copy: 'When I build a segment in my email platform (e.g. engaged last 30 days), sync it to my social or ad platform so we can retarget or exclude consistently.', solutionArea: 'email-marketing' },
  { id: 'uc-125', title: 'I want to run lifecycle and stage-based campaigns automatically', copy: 'When a contact’s lifecycle stage changes in my CRM, add them to the right email track (e.g. trial, customer, advocate) so messaging matches where they are.', solutionArea: 'email-marketing' },
  { id: 'uc-126', title: 'I want to send event-triggered and behavior-based emails automatically', copy: 'When a contact does a key action (e.g. visits pricing, uses a feature), trigger the right email from my email platform so we send at the right moment.', solutionArea: 'email-marketing' },
  { id: 'uc-127', title: 'I want to schedule and publish Reels and short-form video automatically', copy: 'When I add a Reel or short-form clip to my content calendar, publish it to my connected social accounts on the scheduled time so I create once and it goes live everywhere.', solutionArea: 'social-media' },
  { id: 'uc-128', title: 'I want to capture social DMs and comments in a shared inbox automatically', copy: 'When a DM or comment comes in on my social accounts, add it to my shared inbox or CRM so the team can respond from one place.', solutionArea: 'social-media' },
  { id: 'uc-129', title: 'I want to track social share of voice and share counts automatically', copy: 'On a schedule, pull share of voice or share counts from my social listening tool into my report so we can see how we compare to competitors.', solutionArea: 'social-media' },
  { id: 'uc-130', title: 'I want to push UGC and mentions into my asset library automatically', copy: 'When my listening or social tool finds UGC or a brand mention, save the asset and link to my library and notify the team so we can reuse or respond.', solutionArea: 'social-media' },
  { id: 'uc-131', title: 'I want to run social contests and entry collection automatically', copy: 'When someone enters my contest (comment, form, or hashtag), add them to my CRM or spreadsheet and send a confirmation so we can run and judge contests at scale.', solutionArea: 'social-media' },
  { id: 'uc-132', title: 'I want to sync social proof to my website and ads automatically', copy: 'When a new review or testimonial is posted on social, push it to my website widget or ad creative so we keep social proof fresh everywhere.', solutionArea: 'social-media' },
  { id: 'uc-133', title: 'I want to schedule LinkedIn and Twitter threads automatically', copy: 'When I write a thread in my doc or scheduler, publish it to LinkedIn and Twitter on the set time so I don’t have to post manually on each platform.', solutionArea: 'social-media' },
  { id: 'uc-134', title: 'I want to track influencer and partner post performance automatically', copy: 'When an influencer or partner posts, pull their post metrics into my spreadsheet or report so we can measure campaign and partnership ROI.', solutionArea: 'social-media' },
  { id: 'uc-135', title: 'I want to get alerts when a post goes viral or gets negative sentiment automatically', copy: 'When my social tool detects a spike in engagement or negative sentiment on a post, alert the team in chat so we can amplify or respond.', solutionArea: 'social-media' },
  { id: 'uc-136', title: 'I want to repost and reshare top content automatically', copy: 'When my analytics or social tool identifies top-performing posts, add them to a reshare queue so we can repost on a schedule without manual selection.', solutionArea: 'social-media' },
  { id: 'uc-137', title: 'I want to keep social bios and links updated across platforms automatically', copy: 'When I update my bio or link in one place (e.g. link-in-bio tool), push the change to my connected social profiles so we stay consistent.', solutionArea: 'social-media' },
  { id: 'uc-138', title: 'I want to run social listening reports and trend summaries automatically', copy: 'On a schedule, pull listening and trend data from my social tool into a summary and send it to my team so we stay on top of conversation.', solutionArea: 'social-media' },
  { id: 'uc-139', title: 'I want to add social followers to my CRM when they engage automatically', copy: 'When a social follower engages (comment, DM, or mention), create or update their contact in my CRM and tag the source so we can nurture them.', solutionArea: 'social-media' },
  { id: 'uc-140', title: 'I want to distribute press and blog links on social automatically', copy: 'When a new press hit or blog post is published, create social posts and add them to my scheduler so we promote new content without manual posting.', solutionArea: 'social-media' },
  { id: 'uc-141', title: 'I want to track social ad creative performance and refresh automatically', copy: 'When my ad platform reports creative fatigue or performance drop, alert the team and suggest refreshing creative so we keep performance strong.', solutionArea: 'social-media' },
  { id: 'uc-142', title: 'I want to run employee advocacy and content sharing programs automatically', copy: 'When I publish content for advocacy, push it to my employee advocacy tool or channel so employees can share with one click.', solutionArea: 'social-media' },
  { id: 'uc-143', title: 'I want to sync offline conversions to my ad platform automatically', copy: 'When a conversion is recorded in my CRM (e.g. deal won), send it to my ad platform so we can optimize for pipeline and closed revenue.', solutionArea: 'paid-advertising' },
  { id: 'uc-144', title: 'I want to run budget pacing and alert when spend is off track automatically', copy: 'When my ad spend is ahead or behind pace for the month, send an alert to my chat or email so I can adjust before we over- or under-deliver.', solutionArea: 'paid-advertising' },
  { id: 'uc-145', title: 'I want to push lead form submissions to my ad platform automatically', copy: 'When a lead form is submitted on my site or landing page, send the conversion to my ad platform so we get credit and can optimize.', solutionArea: 'paid-advertising' },
  { id: 'uc-146', title: 'I want to sync creative and copy tests across ad accounts automatically', copy: 'When I launch an A/B test in one ad account, replicate the test structure in my other accounts so we can scale learnings.', solutionArea: 'paid-advertising' },
  { id: 'uc-147', title: 'I want to get alerts when ROAS or CPA crosses thresholds automatically', copy: 'When ROAS or CPA in my ad platform crosses a threshold I set, send an alert so I can pause, scale, or optimize without watching the dashboard.', solutionArea: 'paid-advertising' },
  { id: 'uc-148', title: 'I want to build and refresh lookalike audiences automatically', copy: 'When I have a new seed list (e.g. converters or high-value leads) in my CRM, create or refresh the lookalike in my ad platform so targeting stays fresh.', solutionArea: 'paid-advertising' },
  { id: 'uc-149', title: 'I want to report on cross-platform ad spend and performance automatically', copy: 'On a schedule, pull spend and performance from all my ad platforms into one report so I can see the full picture and reallocate budget.', solutionArea: 'paid-advertising' },
  { id: 'uc-150', title: 'I want to sync negative keywords and block lists across campaigns automatically', copy: 'When I update my negative keyword or block list in one place, push it to my ad platforms so we don’t waste spend on bad traffic.', solutionArea: 'paid-advertising' },
  { id: 'uc-151', title: 'I want to trigger creative refresh when frequency gets high automatically', copy: 'When ad frequency or impression share passes my threshold, alert the team and suggest rotating creative so we avoid fatigue.', solutionArea: 'paid-advertising' },
  { id: 'uc-152', title: 'I want to map ad campaigns to pipeline and revenue automatically', copy: 'When a deal is closed in my CRM, attribute it back to the ad campaign in my attribution tool so we can report on ad-driven revenue.', solutionArea: 'paid-advertising' },
  { id: 'uc-153', title: 'I want to run seasonal and event-based budget rules automatically', copy: 'When a date or event trigger hits (e.g. Black Friday), adjust budgets or bids in my ad platform so we scale for key moments.', solutionArea: 'paid-advertising' },
  { id: 'uc-154', title: 'I want to sync product feed and inventory to shopping campaigns automatically', copy: 'When my product feed or inventory updates, push the changes to my shopping or catalog campaigns so ads show the right products and availability.', solutionArea: 'paid-advertising' },
  { id: 'uc-155', title: 'I want to get daily ad performance digests automatically', copy: 'On a schedule, pull yesterday’s spend, conversions, and top/bottom performers and send a digest to my email or chat so I start the day informed.', solutionArea: 'paid-advertising' },
  { id: 'uc-156', title: 'I want to pause underperforming campaigns and alert automatically', copy: 'When a campaign’s performance drops below my threshold, pause it and send an alert so I can fix creative, targeting, or budget before we waste more.', solutionArea: 'paid-advertising' },
  { id: 'uc-157', title: 'I want to scale winning ad sets within budget caps automatically', copy: 'When an ad set is performing above target, increase budget up to a cap I set so we scale winners without blowing the total budget.', solutionArea: 'paid-advertising' },
  { id: 'uc-158', title: 'I want to sync first-party audiences to my ad platform automatically', copy: 'When I update a segment in my CRM or email platform, push it to my ad platform as a custom audience so we can target and exclude consistently.', solutionArea: 'paid-advertising' },
  { id: 'uc-159', title: 'I want to sync event registrations to my email sequences automatically', copy: 'When someone registers for my event, add them to the pre-event email track in my email platform and tag by event so they get reminders and updates.', solutionArea: 'event-marketing' },
  { id: 'uc-160', title: 'I want to create calendar invites for event sessions automatically', copy: 'When I publish the event agenda, generate calendar invites for each session and add them to the confirmation email so attendees can add to their calendar.', solutionArea: 'event-marketing' },
  { id: 'uc-161', title: 'I want to track no-shows and send follow-up automatically', copy: 'When the event ends, compare registrants to check-ins and send a follow-up email with the recording or materials to no-shows so we don’t lose them.', solutionArea: 'event-marketing' },
  { id: 'uc-162', title: 'I want to keep event landing page and registration form in sync automatically', copy: 'When I update the event name, date, or venue in my event platform, refresh the landing page and form so attendees always see the latest info.', solutionArea: 'event-marketing' },
  { id: 'uc-163', title: 'I want to run post-event NPS and feedback surveys automatically', copy: 'When the event is over, trigger an NPS or feedback survey from my survey tool and push responses to my CRM or spreadsheet so we can improve.', solutionArea: 'event-marketing' },
  { id: 'uc-164', title: 'I want to add event attendees to a post-event nurture track automatically', copy: 'When someone attends my event, add them to the post-event nurture sequence in my email platform and tag by track or topic so we follow up with relevance.', solutionArea: 'event-marketing' },
  { id: 'uc-165', title: 'I want to sync event no-shows and cancellations to my CRM automatically', copy: 'When someone cancels or doesn’t show, update their record in my CRM and trigger a win-back or feedback email so we can re-engage later.', solutionArea: 'event-marketing' },
  { id: 'uc-166', title: 'I want to send session and speaker reminders before the event automatically', copy: 'When the event is X days away, send a reminder with the agenda and speaker list from my email platform so attendees are prepared.', solutionArea: 'event-marketing' },
  { id: 'uc-167', title: 'I want to build event reports and attendance summaries automatically', copy: 'When the event ends, pull registration, check-in, and survey data into a report and send it to stakeholders so we can measure success.', solutionArea: 'event-marketing' },
  { id: 'uc-168', title: 'I want to run waitlist and overflow management for events automatically', copy: 'When an event sells out, add new signups to a waitlist in my CRM and notify them when a spot opens so we don’t lose demand.', solutionArea: 'event-marketing' },
  { id: 'uc-169', title: 'I want to sync event sponsors and exhibitors to a portal automatically', copy: 'When I add or update a sponsor or exhibitor in my event platform, update the partner portal or sheet so they have the right assets and deadlines.', solutionArea: 'event-marketing' },
  { id: 'uc-170', title: 'I want to send personalized session recommendations automatically', copy: 'When someone registers, use their track or interests to send a personalized session list and add it to their confirmation so they get the most from the event.', solutionArea: 'event-marketing' },
  { id: 'uc-171', title: 'I want to track event ROI and pipeline from attendees automatically', copy: 'When an attendee becomes a lead or customer in my CRM, attribute them to the event so we can report on event-driven pipeline and revenue.', solutionArea: 'event-marketing' },
  { id: 'uc-172', title: 'I want to run pre-event engagement and countdown campaigns automatically', copy: 'When the event is scheduled, start a countdown or engagement series in my email platform so we build excitement and reduce no-shows.', solutionArea: 'event-marketing' },
  { id: 'uc-173', title: 'I want to keep event badges and check-in lists updated automatically', copy: 'When the attendee list or badge data changes in my event platform, push updates to my badge or check-in tool so we’re ready on the day.', solutionArea: 'event-marketing' },
  { id: 'uc-174', title: 'I want to distribute event recordings and slides after the event automatically', copy: 'When recordings or slides are ready, send them to attendees via my email platform and add links to my asset library so we extend the event’s value.', solutionArea: 'event-marketing' },
  { id: 'uc-175', title: 'I want to track media mentions and coverage automatically', copy: 'When my monitoring tool finds a new mention or article, save it to my asset library and notify the team so we can share and track coverage.', solutionArea: 'brand-pr' },
  { id: 'uc-176', title: 'I want to run press release distribution and tracking automatically', copy: 'When I publish a press release, distribute it through my PR tool and track pickups so we can report on reach and share with leadership.', solutionArea: 'brand-pr' },
  { id: 'uc-177', title: 'I want to build a media and influencer contact list automatically', copy: 'When I identify a new journalist or influencer, add them to my CRM or sheet with tags and source so we can build relationships over time.', solutionArea: 'brand-pr' },
  { id: 'uc-178', title: 'I want to track brand sentiment and share of voice automatically', copy: 'On a schedule, pull sentiment and share of voice from my listening tool into my report so we can see how the brand is perceived.', solutionArea: 'brand-pr' },
  { id: 'uc-179', title: 'I want to run award and recognition submissions automatically', copy: 'When an award deadline is approaching, send a reminder to the owner and pull the latest assets into a folder so we submit on time.', solutionArea: 'brand-pr' },
  { id: 'uc-180', title: 'I want to sync spokesperson availability to a calendar automatically', copy: 'When my spokesperson updates their availability in my calendar or sheet, sync it to the PR or booking tool so media requests get the right options.', solutionArea: 'brand-pr' },
  { id: 'uc-181', title: 'I want to distribute press kits and media assets automatically', copy: 'When I update the press kit or key assets, push them to my media room or portal so journalists and partners always have the latest.', solutionArea: 'brand-pr' },
  { id: 'uc-182', title: 'I want to track competitor mentions and comparison coverage automatically', copy: 'When my monitoring tool finds competitor or comparison mentions, add them to my report and notify the team so we can respond or learn.', solutionArea: 'brand-pr' },
  { id: 'uc-183', title: 'I want to run executive thought leadership and quote approval automatically', copy: 'When a quote or thought leadership piece is drafted, route it to the right exec for approval and then push to the PR or content tool so we ship on brand.', solutionArea: 'brand-pr' },
  { id: 'uc-184', title: 'I want to build a crisis comms and response playbook automatically', copy: 'When a crisis keyword or volume is detected, trigger the right playbook and notify the crisis team so we respond with the right message and channel.', solutionArea: 'brand-pr' },
  { id: 'uc-185', title: 'I want to track analyst relations and Gartner mentions automatically', copy: 'When my monitoring tool finds analyst or Gartner mentions, add them to my AR report and notify the AR lead so we can nurture analyst relationships.', solutionArea: 'brand-pr' },
  { id: 'uc-186', title: 'I want to run influencer and creator partnership tracking automatically', copy: 'When an influencer posts or delivers, track reach and engagement and push to my report so we can measure partnership ROI.', solutionArea: 'brand-pr' },
  { id: 'uc-187', title: 'I want to sync brand guidelines and logos to all channels automatically', copy: 'When I update brand guidelines or logos in my asset library, notify teams and update linked tools so everyone uses the latest brand assets.', solutionArea: 'brand-pr' },
  { id: 'uc-188', title: 'I want to run reputation monitoring and response workflows automatically', copy: 'When a negative or sensitive mention is found, route it to the right owner and create a response task so we answer in a timely way.', solutionArea: 'brand-pr' },
  { id: 'uc-189', title: 'I want to build a press and media coverage report automatically', copy: 'On a schedule, pull all press and media coverage from my monitoring tool into a report and send it to leadership so they see the latest.', solutionArea: 'brand-pr' },
  { id: 'uc-190', title: 'I want to track podcast and interview appearances automatically', copy: 'When a podcast or interview goes live, add it to my asset library and share the link with the team so we can promote and reuse.', solutionArea: 'brand-pr' },
  { id: 'uc-191', title: 'I want to build funnel and conversion reports automatically', copy: 'On a schedule, pull funnel and conversion data from my analytics and CRM into one report so we can see where we lose people and what converts.', solutionArea: 'marketing-analytics' },
  { id: 'uc-192', title: 'I want to sync marketing and sales metrics to a dashboard automatically', copy: 'When new data is available in my analytics or CRM, update my BI dashboard so marketing and sales always see the same numbers.', solutionArea: 'marketing-analytics' },
  { id: 'uc-193', title: 'I want to run cohort and retention analysis automatically', copy: 'On a schedule, pull cohort and retention data from my product or analytics tool into my report so we can see how behavior changes over time.', solutionArea: 'marketing-analytics' },
  { id: 'uc-194', title: 'I want to track campaign performance by channel and tactic automatically', copy: 'When campaigns run, pull performance by channel and tactic from my ad and analytics tools into one view so we can compare and optimize.', solutionArea: 'marketing-analytics' },
  { id: 'uc-195', title: 'I want to get alerts when conversion rates drop automatically', copy: 'When my analytics or BI tool detects a drop in conversion rate, send an alert so we can investigate and fix before it impacts goals.', solutionArea: 'marketing-analytics' },
  { id: 'uc-196', title: 'I want to map marketing touchpoints to closed revenue automatically', copy: 'When a deal closes in my CRM, attribute touchpoints from my attribution tool and push to my report so we can see what drives revenue.', solutionArea: 'marketing-analytics' },
  { id: 'uc-197', title: 'I want to run A/B test result logging and rollout automatically', copy: 'When an A/B test concludes in my tool, log the winner and metrics to my doc or spreadsheet and trigger the rollout so we scale learnings.', solutionArea: 'marketing-analytics' },
  { id: 'uc-198', title: 'I want to build executive and board-ready summaries automatically', copy: 'On a schedule, pull the key metrics from my BI or analytics into a one-page summary and send it to leadership so they have the latest at a glance.', solutionArea: 'marketing-analytics' },
  { id: 'uc-199', title: 'I want to track LTV and CAC by segment automatically', copy: 'When new revenue or cost data is available, calculate LTV and CAC by segment in my BI tool so we can see which segments are profitable.', solutionArea: 'marketing-analytics' },
  { id: 'uc-200', title: 'I want to sync UTM and campaign tagging across tools automatically', copy: 'When I create a campaign or UTM structure in one tool, push it to my analytics and ad platforms so we tag consistently and report accurately.', solutionArea: 'marketing-analytics' },
  { id: 'uc-201', title: 'I want to run anomaly detection on key metrics automatically', copy: 'When my BI or analytics tool detects an anomaly in a key metric, send an alert with the change so we can investigate quickly.', solutionArea: 'marketing-analytics' },
  { id: 'uc-202', title: 'I want to build pipeline and revenue forecasting reports automatically', copy: 'On a schedule, pull pipeline and revenue data from my CRM into my forecast report so we can track against target and adjust.', solutionArea: 'marketing-analytics' },
  { id: 'uc-203', title: 'I want to track content and channel ROI in one view automatically', copy: 'When attribution or analytics data is ready, pull content and channel ROI into one report so we can see what drives results.', solutionArea: 'marketing-analytics' },
  { id: 'uc-204', title: 'I want to run data quality and completeness checks automatically', copy: 'When data is synced or updated, run checks for completeness and quality and alert if something is missing or wrong so we fix before reporting.', solutionArea: 'marketing-analytics' },
  { id: 'uc-205', title: 'I want to distribute KPI and goal tracking to the team automatically', copy: 'On a schedule, pull KPI and goal progress from my BI tool and send to the right team channel so everyone knows where we stand.', solutionArea: 'marketing-analytics' },
  { id: 'uc-206', title: 'I want to sync webinar and event leads to my demand waterfall automatically', copy: 'When someone registers or attends my webinar or event, add them to my demand waterfall or funnel view in my BI tool so we can track demand by source.', solutionArea: 'demand-gen' },
  { id: 'uc-207', title: 'I want to run lead scoring and routing by intent automatically', copy: 'When a lead’s intent or behavior updates, recalculate their score and route them to the right rep or flow so we prioritize and follow up by intent.', solutionArea: 'demand-gen' },
  { id: 'uc-208', title: 'I want to track campaign influence on pipeline automatically', copy: 'When a deal moves in my CRM, pull campaign touchpoints from my attribution tool so we can report on which campaigns influence pipeline.', solutionArea: 'demand-gen' },
  { id: 'uc-209', title: 'I want to trigger demand gen campaigns from account signals automatically', copy: 'When an account in my CRM shows buying signals (e.g. job change, funding), trigger the right campaign in my email or ad platform so we engage at the right time.', solutionArea: 'demand-gen' },
  { id: 'uc-210', title: 'I want to sync form and landing page submissions to my funnel automatically', copy: 'When someone submits a form or lands on a gated page, add them to my funnel report and trigger the right nurture so we track and follow up.', solutionArea: 'demand-gen' },
  { id: 'uc-211', title: 'I want to run account-based campaigns and sync to CRM automatically', copy: 'When I add or update target accounts in my ABM tool, sync the list to my CRM and ad platform so we run coordinated account-based campaigns.', solutionArea: 'demand-gen' },
  { id: 'uc-212', title: 'I want to track MQL and SQL conversion rates by source automatically', copy: 'When leads convert to MQL or SQL in my CRM, attribute by source and push to my report so we can see which sources convert best.', solutionArea: 'demand-gen' },
  { id: 'uc-213', title: 'I want to trigger sales alerts when high-intent leads come in automatically', copy: 'When a lead hits high-intent criteria (e.g. pricing page, demo request), notify sales in chat and update the record so they can prioritize.', solutionArea: 'demand-gen' },
  { id: 'uc-214', title: 'I want to run nurture and drip by segment and stage automatically', copy: 'When a lead’s segment or stage changes, add them to the right nurture track in my email platform so we send the right message at the right time.', solutionArea: 'demand-gen' },
  { id: 'uc-215', title: 'I want to sync webinar and gated content engagement to my CRM automatically', copy: 'When someone attends or engages with gated content, update their record in my CRM and trigger the next step so we move them down the funnel.', solutionArea: 'demand-gen' },
  { id: 'uc-216', title: 'I want to build demand gen and pipeline reports automatically', copy: 'On a schedule, pull demand gen and pipeline metrics from my CRM and attribution into one report so we can see full-funnel performance.', solutionArea: 'demand-gen' },
  { id: 'uc-217', title: 'I want to run lead and account matching and deduplication automatically', copy: 'When a new lead or account is created, match and merge with existing records so we don’t double-count or double-touch.', solutionArea: 'demand-gen' },
  { id: 'uc-218', title: 'I want to track campaign spend and pipeline by channel automatically', copy: 'When spend or pipeline data updates, pull it by channel into my report so we can see efficiency and ROI by channel.', solutionArea: 'demand-gen' },
  { id: 'uc-219', title: 'I want to trigger demo and trial requests to sales automatically', copy: 'When someone requests a demo or trial, create the task in my CRM and notify the right rep so we respond fast.', solutionArea: 'demand-gen' },
  { id: 'uc-220', title: 'I want to run lead recycling and re-engagement automatically', copy: 'When a lead goes stale or is disqualified, add them to a recycling or long-term nurture flow so we don’t lose them forever.', solutionArea: 'demand-gen' },
  { id: 'uc-221', title: 'I want to keep product and feature docs in sync with releases automatically', copy: 'When a release or feature ships, update the product docs and knowledge base and notify the team so everyone has the latest.', solutionArea: 'product-marketing' },
  { id: 'uc-222', title: 'I want to run competitive and win-loss analysis automatically', copy: 'When a deal is won or lost in my CRM, trigger a survey or update the competitive tracker so we can analyze win-loss and competitor mentions.', solutionArea: 'product-marketing' },
  { id: 'uc-223', title: 'I want to distribute product updates and release notes to customers automatically', copy: 'When I publish release notes, send them to the right customer segments via my email platform and post to my help center so everyone is informed.', solutionArea: 'product-marketing' },
  { id: 'uc-224', title: 'I want to sync GTM and launch checklists across teams automatically', copy: 'When a launch or GTM task is completed, update the checklist and notify the next owner so we move through launches without dropping steps.', solutionArea: 'product-marketing' },
  { id: 'uc-225', title: 'I want to run sales enablement and training completion tracking automatically', copy: 'When a rep completes training or enablement in my LMS, update their record in my CRM and notify enablement so we can track completion.', solutionArea: 'product-marketing' },
  { id: 'uc-226', title: 'I want to build a competitive intel and battle card library automatically', copy: 'When I add or update competitive intel, push it to the battle card and enablement library so sales always has the latest.', solutionArea: 'product-marketing' },
  { id: 'uc-227', title: 'I want to track product usage and adoption by segment automatically', copy: 'When product usage or adoption data is available, pull it by segment into my report so we can see who’s engaged and who needs attention.', solutionArea: 'product-marketing' },
  { id: 'uc-228', title: 'I want to run customer feedback and NPS collection automatically', copy: 'When a customer hits a trigger (e.g. 90 days, support ticket closed), send an NPS or feedback survey and push responses to my CRM or spreadsheet.', solutionArea: 'product-marketing' },
  { id: 'uc-229', title: 'I want to keep pricing and packaging docs updated automatically', copy: 'When I update pricing or packaging in my doc or wiki, push the change to sales and customer-facing assets so we stay consistent.', solutionArea: 'product-marketing' },
  { id: 'uc-230', title: 'I want to run persona and use case content updates automatically', copy: 'When I update persona or use case content, notify the right teams and update the linked enablement so everyone has the latest messaging.', solutionArea: 'product-marketing' },
  { id: 'uc-231', title: 'I want to track feature requests and roadmap input automatically', copy: 'When a feature request comes in from support or sales, add it to my roadmap or prioritization tool and tag the source so product can prioritize.', solutionArea: 'product-marketing' },
  { id: 'uc-232', title: 'I want to run sales and customer communications for outages automatically', copy: 'When an outage or incident is declared, trigger the right comms to sales and customers so we communicate proactively.', solutionArea: 'product-marketing' },
  { id: 'uc-233', title: 'I want to build product and GTM performance reports automatically', copy: 'On a schedule, pull product and GTM metrics into a report and send to stakeholders so we can see how launches and products perform.', solutionArea: 'product-marketing' },
  { id: 'uc-234', title: 'I want to sync positioning and messaging to all customer-facing content automatically', copy: 'When I update positioning or messaging in my wiki, push it to the places that need it so we speak with one voice.', solutionArea: 'product-marketing' },
  { id: 'uc-235', title: 'I want to run beta and early access program management automatically', copy: 'When someone signs up for beta or early access, add them to the right list and trigger onboarding so we run programs at scale.', solutionArea: 'product-marketing' },
  { id: 'uc-236', title: 'I want to track partner pipeline and co-sell deals automatically', copy: 'When a partner-sourced or co-sell deal is created in my CRM, attribute it to the partner and sync to my partner portal so we can report and compensate.', solutionArea: 'partner-marketing' },
  { id: 'uc-237', title: 'I want to run partner onboarding and certification tracking automatically', copy: 'When a partner completes onboarding or certification, update their record and trigger the next step so we scale partner enablement.', solutionArea: 'partner-marketing' },
  { id: 'uc-238', title: 'I want to sync partner leads and MDF to a shared report automatically', copy: 'When a partner lead is created or MDF is used, add it to the shared partner report so both sides see the same pipeline and spend.', solutionArea: 'partner-marketing' },
  { id: 'uc-239', title: 'I want to distribute partner assets and go-to-market kits automatically', copy: 'When I update the partner GTM kit or assets, push them to the partner portal and notify partners so they have the latest.', solutionArea: 'partner-marketing' },
  { id: 'uc-240', title: 'I want to run partner campaign and co-brand performance tracking automatically', copy: 'When a partner campaign runs, pull performance from both sides into one report so we can measure co-marketing ROI.', solutionArea: 'partner-marketing' },
  { id: 'uc-241', title: 'I want to track partner referrals and influence on revenue automatically', copy: 'When a deal is attributed to a partner in my CRM, push the data to my partner report so we can track referral and influence revenue.', solutionArea: 'partner-marketing' },
  { id: 'uc-242', title: 'I want to run partner request and asset fulfillment workflows automatically', copy: 'When a partner requests an asset or support, create a task and route it to the right owner so we fulfill on time.', solutionArea: 'partner-marketing' },
  { id: 'uc-243', title: 'I want to sync partner and channel lists across systems automatically', copy: 'When I update the partner or channel list in one system, sync it to my CRM and partner portal so we have one source of truth.', solutionArea: 'partner-marketing' },
  { id: 'uc-244', title: 'I want to run partner incentive and MDF claim tracking automatically', copy: 'When a partner submits an MDF or incentive claim, route it for approval and track in my spreadsheet so we can process and report.', solutionArea: 'partner-marketing' },
  { id: 'uc-245', title: 'I want to build partner performance and tier reports automatically', copy: 'On a schedule, pull partner performance and tier data into a report and share with partner managers so we can manage and grow partners.', solutionArea: 'partner-marketing' },
  { id: 'uc-246', title: 'I want to run partner communications and newsletter distribution automatically', copy: 'When I publish partner news or updates, send them to the right partner segment via my email platform so we keep partners informed.', solutionArea: 'partner-marketing' },
  { id: 'uc-247', title: 'I want to track partner training and enablement completion automatically', copy: 'When a partner completes training in my LMS, update their record and trigger the next step so we can scale enablement.', solutionArea: 'partner-marketing' },
  { id: 'uc-248', title: 'I want to sync partner deal registration and conflict checks automatically', copy: 'When a partner registers a deal, check for conflicts in my CRM and update the deal so we protect and attribute correctly.', solutionArea: 'partner-marketing' },
  { id: 'uc-249', title: 'I want to run partner satisfaction and NPS surveys automatically', copy: 'When a partner hits a trigger (e.g. program renewal), send a satisfaction or NPS survey and push responses to my CRM so we can improve.', solutionArea: 'partner-marketing' },
  { id: 'uc-250', title: 'I want to distribute co-branded and partner campaign creative automatically', copy: 'When co-branded creative is approved, push it to the partner portal and ad platforms so both sides can run the campaign.', solutionArea: 'partner-marketing' }
];

/** Contextual copy for solution-area landing pages (no pills, no filter). Slug must match SOLUTION_AREAS. */
const SOLUTION_AREA_PAGE_COPY = {
  seo: {
    label: 'SEO Automations & Use Cases',
    title: 'Automate your SEO workflows',
    tagline: 'Monitor rankings, track backlinks, check technical SEO, and surface content opportunities—so you can act on what matters without manual audits.',
    intro: 'Connect your SEO and rank-tracking tools to automate keyword checks, site health alerts, and content gap analysis. Browse the use cases below to get started.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What SEO use cases can I automate?', a: 'You can automate rank monitoring and alerts, site crawl and technical checks, backlink and competitor tracking, meta and schema validation, content gap and opportunity surfacing, and SERP feature monitoring. Each use case connects your SEO tools to notifications, spreadsheets, or your team chat.' },
      { q: 'Do I need to connect my SEO tools to browse?', a: 'No. You can browse use cases without signing in. When you’re ready to run one, you’ll connect your rank-tracking or SEO tool and set your thresholds and schedules.' },
    ],
  },
  'lead-management': {
    label: 'Lead Management Automations & Use Cases',
    title: 'Automate lead capture and follow-up',
    tagline: 'Route and assign leads, enrich contact data, and keep nurture sequences running so no lead slips through the cracks.',
    intro: 'Connect your forms, CRM, and email tools to automate lead routing, scoring, enrichment, and idle-lead follow-up. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What lead management use cases can I automate?', a: 'You can automate lead routing and assignment (round-robin or territory), lead enrichment, assigning leads by round-robin or territory, and keeping leads engaged with follow-up sequences. Each use case connects your CRM, forms, and email platform.' },
      { q: 'Can I use this with my CRM?', a: 'Yes. These use cases work with any CRM or form tool that can send and receive data. When you build a workflow, you’ll connect your apps and map the fields you use for leads and owners.' },
    ],
  },
  'content-marketing': {
    label: 'Content Marketing Automations & Use Cases',
    title: 'Automate content creation and distribution',
    tagline: 'Publish across channels, repurpose content, run approval workflows, and push performance data into strategy—so content runs without constant handoffs.',
    intro: 'Connect your CMS, calendar, and social tools to automate publishing, repurposing, approval flows, and content performance reporting. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What content marketing use cases can I automate?', a: 'You can automate cross-channel publishing, repurposing content into new formats, content approval and publishing, pushing performance into strategy docs, and A/B test results and rollout. Each use case connects your CMS, social scheduler, and project or doc tools.' },
      { q: 'Do I need a content calendar?', a: 'Many use cases work with or without a dedicated calendar. You can trigger from your CMS, project tool, or a simple spreadsheet—whatever your team uses to plan and ship content.' },
    ],
  },
  'email-marketing': {
    label: 'Email Marketing Automations & Use Cases',
    title: 'Automate email campaigns and list hygiene',
    tagline: 'Trigger welcome and nurture flows from signups, segment and sync lists, run win-backs, and keep unsubscribes and bounces in sync across tools.',
    intro: 'Connect your forms, email platform, and CRM to automate signup flows, list segmentation, transactional emails, and list hygiene. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What email use cases can I automate?', a: 'You can automate campaigns triggered from signups, list segmentation and syncing, scheduling and posting (with social), re-engagement and win-back campaigns, transactional and triggered emails, and keeping lists clean and compliant across tools.' },
      { q: 'Will this work with my email provider?', a: 'These use cases are designed to work with any email or marketing automation platform that can send and receive contact and list data. Connect your provider when you build the workflow.' },
    ],
  },
  'social-media': {
    label: 'Social Media Marketing Automations & Use Cases',
    title: 'Automate social publishing and engagement',
    tagline: 'Schedule and publish everywhere, capture mentions in your CRM, monitor hashtags and trends, and turn reviews into ad creative—without switching apps.',
    intro: 'Connect your social and listening tools to automate posting, engagement capture, trend monitoring, and social proof for ads. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What social media use cases can I automate?', a: 'You can automate cross-channel scheduling and posting, capturing social engagement in your CRM, monitoring hashtags and trends, discovering influencers and UGC, and using social proof and reviews in ads. Each use case connects your social and listening tools.' },
      { q: 'Can I post to multiple networks from one workflow?', a: 'Yes. Many use cases let you publish to multiple social accounts from a single workflow, so you create once and distribute everywhere on your schedule.' },
    ],
  },
  'paid-advertising': {
    label: 'Paid Advertising Automations & Use Cases',
    title: 'Automate ad reporting and audience sync',
    tagline: 'Sync spend and conversion data, get budget and performance alerts, keep creative and audiences in sync across platforms—so reporting and targeting stay current.',
    intro: 'Connect your ad platforms and BI or spreadsheet to automate reporting, alerts, and audience list syncing. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What paid advertising use cases can I automate?', a: 'You can automate syncing ad spend and conversion data, budget and performance alerts, conversion and ROAS reporting, keeping ad creative and copy in sync across platforms, and syncing audience and suppression lists. Each use case connects your ad and reporting tools.' },
      { q: 'Which ad platforms are supported?', a: 'Use cases are built to work with any ad platform that exposes spend, conversion, and audience data. When you build a workflow, you’ll connect the platforms you use and map the metrics you care about.' },
    ],
  },
  'event-marketing': {
    label: 'Event Marketing Automations & Use Cases',
    title: 'Automate event registration and follow-up',
    tagline: 'Sync attendees to your CRM, send reminders and surveys, and keep agenda and speaker details in sync so events run smoothly from signup to post-event nurture.',
    intro: 'Connect your event platform, CRM, and email tool to automate attendee sync, reminders, post-event surveys, and agenda updates. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What event marketing use cases can I automate?', a: 'You can automate syncing event attendees to your CRM, event reminders and follow-ups, post-event nurture and feedback, check-in and session reminders, and keeping speaker and session info in sync across registration and event pages.' },
      { q: 'Do I need a specific event tool?', a: 'Use cases work with any event or registration platform that can send attendee and event data. Connect your tool when you build the workflow and map fields like track, ticket type, and session times.' },
    ],
  },
  'brand-pr': {
    label: 'Brand and PR Automations & Use Cases',
    title: 'Automate brand monitoring and PR workflows',
    tagline: 'Track mentions and sentiment, turn press and reviews into assets, monitor for crisis, and keep awards and spokesperson content organized.',
    intro: 'Connect your listening and monitoring tools to automate mention tracking, asset libraries, crisis alerts, and award or quote management. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What brand and PR use cases can I automate?', a: 'You can automate monitoring brand mentions and sentiment, turning press and reviews into assets, building a spokesperson and quote library, monitoring for crisis and alerts, and tracking awards and submissions. Each use case connects your monitoring and asset tools.' },
      { q: 'Can I get alerts when sentiment shifts?', a: 'Yes. Use cases can trigger when your listening tool reports a spike in negative sentiment or mention volume, so you can respond quickly and route alerts to the right people.' },
    ],
  },
  'marketing-analytics': {
    label: 'Marketing Analytics Automations & Use Cases',
    title: 'Automate reporting and attribution',
    tagline: 'Build unified dashboards, automate exports, map touchpoints to conversion, and get anomaly and threshold alerts—so you always have the numbers that matter.',
    intro: 'Connect your analytics, ads, and email tools to automate dashboards, exports, attribution, and alerts. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What marketing analytics use cases can I automate?', a: 'You can automate building unified marketing dashboards, reporting and exports, mapping attribution and touchpoints, anomaly and threshold alerts, and distributing reports on a schedule. Each use case connects your BI, analytics, and source tools.' },
      { q: 'Where can reports be sent?', a: 'Reports can be built in your BI tool or spreadsheet and sent to Slack, email, or another destination you choose. You set the schedule and the audience when you build the workflow.' },
    ],
  },
  'demand-gen': {
    label: 'Demand Gen Automations & Use Cases',
    title: 'Automate demand capture and pipeline',
    tagline: 'Score and route demand, connect top-of-funnel to pipeline, send form and landing page leads to your CRM, and automate MQL and SQL handoffs.',
    intro: 'Connect your forms, ads, CRM, and email platform to automate lead capture, scoring, nurture, and sales handoffs. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What demand gen use cases can I automate?', a: 'You can automate scoring and routing demand, connecting top-of-funnel to pipeline, sending form and landing page leads to your CRM, webinar and gated content follow-up, and MQL and SQL handoffs. Each use case connects your demand sources to your CRM and email tool.' },
      { q: 'Can I use my own lead scoring rules?', a: 'Yes. When you build a workflow, you define the criteria (e.g. form fields, behavior, or CRM score) and where leads go—your CRM, round-robin assignment, or a nurture sequence.' },
    ],
  },
  'product-marketing': {
    label: 'Product Marketing Automations & Use Cases',
    title: 'Automate product and launch workflows',
    tagline: 'Keep launch checklists in sync, share positioning and enablement, track co-marketing, update battle cards, and route feedback to the roadmap.',
    intro: 'Connect your docs, project tools, and roadmap to automate launch coordination, enablement updates, competitive battle cards, release notes, and feedback routing. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What product marketing use cases can I automate?', a: 'You can automate keeping launch checklists in sync, sharing positioning and enablement updates, keeping competitive battle cards updated, distributing release notes and changelogs, and routing customer feedback to the roadmap. Each use case connects your doc, wiki, and product tools.' },
      { q: 'Do I need a dedicated roadmap tool?', a: 'Use cases work with any tool where you track roadmap items or feedback—whether that’s a product management platform, spreadsheet, or project tool. Connect it when you build the workflow.' },
    ],
  },
  'partner-marketing': {
    label: 'Partner Marketing Automations & Use Cases',
    title: 'Automate partner and co-marketing workflows',
    tagline: 'Track co-marketing campaigns, automate asset handoffs, track partner leads and MDF, activate co-branded campaigns, and fulfill partner asset requests.',
    intro: 'Connect your CRM, partner portal, and ad or campaign tools to automate co-marketing tracking, handoffs, attribution, and asset fulfillment. Browse the use cases below.',
    faqTitle: 'Frequently asked questions',
    faqItems: [
      { q: 'What partner marketing use cases can I automate?', a: 'You can automate tracking co-marketing campaigns, partner asset handoffs, partner leads and MDF tracking, activating co-branded campaigns, and fulfilling partner asset requests. Each use case connects your CRM, portal, and reporting tools.' },
      { q: 'Can both partners see the same numbers?', a: 'Yes. Use cases can sync creative and tracking so both sides see the same campaign data, and shared reports can be sent to partners on a schedule.' },
    ],
  },
};

function applySolutionAreaPageCopy(slug) {
  const copy = SOLUTION_AREA_PAGE_COPY[slug];
  if (!copy) return;
  const heroLabel = document.getElementById('hero-label');
  const heroTitle = document.getElementById('hero-title');
  const heroTagline = document.getElementById('hero-tagline');
  const introText = document.getElementById('intro-text');
  const faqTitleEl = document.getElementById('faq-title');
  const faqList = document.getElementById('faq-list');
  if (heroLabel) heroLabel.textContent = copy.label;
  if (heroTitle) heroTitle.textContent = copy.title;
  if (heroTagline) heroTagline.textContent = copy.tagline;
  if (introText) introText.textContent = copy.intro;
  if (faqTitleEl) faqTitleEl.textContent = copy.faqTitle;
  if (faqList && copy.faqItems && copy.faqItems.length) {
    faqList.innerHTML = copy.faqItems.map((item, i) => {
      const id = `faq-${slug}-${i + 1}`;
      const triggerId = `faq-trigger-${slug}-${i + 1}`;
      return `
        <div class="faq-item">
          <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="${id}" id="${triggerId}">
            <span>${escapeHtml(item.q)}</span>
            <svg class="faq-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="faq-panel" id="${id}" role="region" aria-labelledby="${triggerId}" hidden>
            <p>${escapeHtml(item.a)}</p>
          </div>
        </div>`;
    }).join('');
  }
}

const SOLUTION_CARDS_ROW = document.getElementById('solution-cards-row');
const SOLUTION_EXPAND_BTN = document.getElementById('solution-expand-btn');
const SOLUTION_EXPAND_LABEL = document.getElementById('solution-expand-label');
const SOLUTION_EXPAND_LIST = document.getElementById('solution-expand-list');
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
let currentSearchQuery = '';

/** Base path for solution area pages: "" at root, "../" when in a subdir (e.g. marketing/). */
const SOLUTION_PAGE_BASE = PATH_SEGMENTS.length >= 1 ? '../' : '';

function getAreaBySlug(slug) {
  return SOLUTION_AREAS.find((a) => a.slug === slug) || null;
}

function getSolutionAreaHref(slug) {
  if (slug === 'all') return SOLUTION_PAGE_BASE || './';
  return `${SOLUTION_PAGE_BASE}${slug}/`;
}

/** Use case count per solution slug (for solution cards). */
function getUseCaseCountBySolution() {
  const counts = {};
  SOLUTION_AREAS.forEach((a) => { if (a.slug !== 'all') counts[a.slug] = 0; });
  USE_CASES.forEach((uc) => {
    if (counts[uc.solutionArea] != null) counts[uc.solutionArea]++;
  });
  return counts;
}

const SOLUTION_CARDS_INITIAL = 6;

function getSolutionCardIconSvg() {
  return '<svg class="solution-card-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>';
}

function renderSolutionCardsRow() {
  if (!SOLUTION_CARDS_ROW) return;
  const areas = SOLUTION_AREAS.filter((a) => a.slug !== 'all');
  const counts = getUseCaseCountBySolution();
  const initial = areas.slice(0, SOLUTION_CARDS_INITIAL);
  const remaining = areas.slice(SOLUTION_CARDS_INITIAL);
  const hasMore = remaining.length > 0;

  function solutionCardHtml(area, variantIndex) {
    const v = (variantIndex % 6) + 1;
    return (
      `<a href="${getSolutionAreaHref(area.slug)}" class="solution-card solution-card--v${v}">` +
      `<span class="solution-card-icon-wrap">${getSolutionCardIconSvg()}</span>` +
      `<span class="solution-card-name">${area.label}</span>` +
      `<span class="solution-card-count">${counts[area.slug] ?? 0} use cases</span>` +
      `</a>`
    );
  }

  SOLUTION_CARDS_ROW.innerHTML = initial
    .map((area, i) => solutionCardHtml(area, i))
    .join('');

  if (SOLUTION_EXPAND_BTN && SOLUTION_EXPAND_LABEL && SOLUTION_EXPAND_LIST) {
    if (hasMore) {
      SOLUTION_EXPAND_BTN.hidden = false;
      SOLUTION_EXPAND_LABEL.textContent = `View all ${areas.length} solutions`;
      SOLUTION_EXPAND_LIST.innerHTML = remaining
        .map((area, i) => solutionCardHtml(area, SOLUTION_CARDS_INITIAL + i))
        .join('');
      SOLUTION_EXPAND_BTN.addEventListener('click', function toggleExpand() {
        const expanded = SOLUTION_EXPAND_LIST.hidden === false;
        SOLUTION_EXPAND_LIST.hidden = expanded;
        SOLUTION_EXPAND_BTN.setAttribute('aria-expanded', !expanded);
        SOLUTION_EXPAND_BTN.classList.toggle('solution-expand-btn--expanded', !expanded);
        SOLUTION_EXPAND_LABEL.textContent = expanded
          ? `View all ${areas.length} solutions`
          : 'Show less';
      });
    } else {
      SOLUTION_EXPAND_BTN.hidden = true;
      SOLUTION_EXPAND_LIST.innerHTML = '';
    }
  }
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
  // When no filter is set, cap to 5 rows of cards below the apps block; when filtered, show all matching cards.
  const useCasesToRender = currentFilterSlug === 'all'
    ? sorted.slice(0, MAIN_PAGE_CARD_CAP)
    : sorted;
  const cards = useCasesToRender.map((uc) => {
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
            <a href="${getBuildPageUrl('Help me build this automation: ' + uc.title)}" class="btn btn-primary card-cta-primary" data-use-case-id="${uc.id}" title="Get help building this (sign in required if not logged in)">Try this</a>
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
    { index: CTA_2_INSERT_INDEX, html: CTA_CARD_HTML },
  ];
  inserts.forEach(({ index, html }) => cards.splice(index, 0, html));
  GRID_CONTAINER.innerHTML = cards.join('');
  applyFilterVisibility();
  updateUseCaseCount();
}

/** Update the "X use cases" text based on current filter and search */
function updateUseCaseCount() {
  const el = document.getElementById('use-cases-count');
  if (!el) return;
  let list = currentFilterSlug === 'all'
    ? USE_CASES
    : USE_CASES.filter((uc) => uc.solutionArea === currentFilterSlug);
  if (currentSearchQuery.trim()) {
    const q = currentSearchQuery.trim().toLowerCase();
    list = list.filter((uc) => (uc.title && uc.title.toLowerCase().includes(q)) || (uc.copy && uc.copy.toLowerCase().includes(q)));
  }
  const count = list.length;
  el.textContent = count === 1 ? '1 use case' : `${count} use cases`;
}

/** Show/hide cards and module based on current filter and search (no re-render) */
function applyFilterVisibility() {
  if (!GRID_CONTAINER) return;
  const cards = GRID_CONTAINER.querySelectorAll('.card[data-solution-area]');
  const modules = GRID_CONTAINER.querySelectorAll('.grid-dynamic-module[data-solution-area="cta"]');
  const contentBlocks = GRID_CONTAINER.querySelectorAll('.grid-content-block[data-solution-area="cta"]');
  const showAll = currentFilterSlug === 'all';
  const q = currentSearchQuery.trim().toLowerCase();
  cards.forEach((card) => {
    const slug = card.getAttribute('data-solution-area');
    const filterMatch = showAll || slug === currentFilterSlug;
    let searchMatch = true;
    if (q && filterMatch) {
      const id = card.getAttribute('data-use-case-id');
      const uc = USE_CASES.find((u) => u.id === id);
      if (uc) {
        searchMatch = (uc.title && uc.title.toLowerCase().includes(q)) || (uc.copy && uc.copy.toLowerCase().includes(q));
      }
    }
    const match = filterMatch && searchMatch;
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
      <a href="${getBuildPageUrl('Help me build this automation: ' + uc.title)}" class="btn btn-primary modal-build-cta">Try this</a>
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
              <a href="${getBuildPageUrl('Help me build this: ' + t.title)}" class="btn btn-primary modal-template-card-build">Build</a>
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
 * Row 12: 40–45 cards (44,45 fill row) | Row 13: 46=apps (full), 47…
 * Two rows after apps: 51, 52, 53=CTA2 (duplicate sign-up), 54… | CSS: full-width blocks at 3/2/1 col.
 */
const CTA_INSERT_INDEX = 4;
const DYNAMIC_MODULE_INSERT_INDEX = 12;
const CONTENT_BLOCK_CENTER_INSERT_INDEX = 22;
const CONTENT_BLOCK_2_INSERT_INDEX = 32;
const CONTENT_BLOCK_3_INSERT_INDEX = 37;
const APPS_CAROUSEL_INSERT_INDEX = 46;
const CTA_2_INSERT_INDEX = 53;

/** When no filter is set, cap use case cards to this many rows below the apps block (4 cards per row). */
const ROWS_BELOW_APPS_CAP = 3;
const CARDS_PER_ROW = 4;
const MAX_CARDS_AFTER_APPS = ROWS_BELOW_APPS_CAP * CARDS_PER_ROW;
const MAIN_PAGE_CARD_CAP = APPS_CAROUSEL_INSERT_INDEX + MAX_CARDS_AFTER_APPS;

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
  const solutionAreaSlug = document.body.getAttribute('data-solution-area');
  if (solutionAreaSlug && SOLUTION_AREA_PAGE_COPY[solutionAreaSlug]) {
    currentFilterSlug = solutionAreaSlug;
    applySolutionAreaPageCopy(solutionAreaSlug);
  }

  if (SOLUTION_CARDS_ROW) renderSolutionCardsRow();
  if (CARD_FILTER_BTN) renderCardFilterMenu();
  if (CARD_SORT_BTN) renderSortMenu();
  renderCards();
  renderBlogCarousel();
  initBlogCarousel();
  const searchInput = document.getElementById('use-cases-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentSearchQuery = searchInput.value;
      applyFilterVisibility();
      updateUseCaseCount();
    });
  }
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
