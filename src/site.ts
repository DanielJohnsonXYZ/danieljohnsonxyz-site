export const siteConfig = {
  name: "Daniel Johnson",
  firstName: "Daniel",
  title: "Fractional CMO for Seed–Series B AI & B2B SaaS | Daniel Johnson",
  description:
    "Fractional CMO and AI-native growth operator for founder-led companies, with specialist experience across Seed to Series B AI and B2B SaaS. A predictable pipeline and sharper positioning, without a £150k full-time hire.",
  siteUrl: "https://danieljohnson.xyz",
  canonicalHost: "danieljohnson.xyz",
  redirectHost: "danieljohnsonx.xyz",
  // Derived from the build/deploy date so the site-wide "last updated" signal is
  // never stale (was a hand-maintained string that drifted weeks behind).
  lastUpdated: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),

  // Primary booking CTA rotates across the site (hero, mid-page, footer).
  // The label that wins in reviews/tests should become the default here.
  bookingUrl: "https://cal.wescalestartups.com/daniel/20min",
  bookingPageUrl: "/contact/#book-growth-audit",
  bookingLabel: "Book a 20-min Growth Audit",
  bookingNote:
    "20 minutes. No pitch. We diagnose your biggest growth bottleneck and decide whether it makes sense to work together.",

  // Positioning — fractional is the primary lane; full-time is a supporting note
  // surfaced only in About / FAQ, not on the headline cards.
  primaryLane: "Fractional CMO / Growth Operator for post-PMF Seed–Series B AI & B2B SaaS startups.",
  /** Capacity line — pair with `nextStartWindow` so months never go stale. */
  availability: "Taking on a small number of fractional engagements. Ask about the next available start window.",
  /** Single source for “start window” copy; update when calendars shift. */
  nextStartWindow: "Ask about the next available start window.",
  /** Shorter header button label (full offer copy stays on `bookingLabel`). */
  navBookingLabel: "Book free call",
  openToFullTime: true, // mentioned only in About FAQ

  email: "daniel@wescalestartups.com",
  phone: "+44 7918 665435",
  location: "UK-based, working with UK, US, Europe and APAC clients with US-friendly overlap.",
  locationShort: "UK-based · US-friendly overlap",
  linkedin: "https://www.linkedin.com/in/danieljohnsonxyz/",
  growthMentor: "https://app.growthmentor.com/mentors/daniel-johnson",
  growthMentorReviews: "https://app.growthmentor.com/mentors/daniel-johnson#reviews-section",
  mentorCruise: "https://mentorcruise.com/mentor/danieljohnson/",
  malt: "https://www.malt.uk/profile/danieljohnsonxyz",
  pangea: "https://pangea.app/profile/daniel-johnson",
  instagram: "https://www.instagram.com/danieljohnsonxyz/",
  youtube: "https://www.youtube.com/@danieljohnson6000",
  /** Latest uploads embed for /speaking (single featured video; swap for videoseries + list ID if needed). */
  youtubeUploadsEmbed: "https://www.youtube.com/embed/9CR19_PiuGs?rel=0",
  companyUrl: "https://www.wescalestartups.com",
  companyName: "We Scale Startups",
  /** Paid engagements are bought through We Scale Startups at its published prices. */
  wssPricingUrl: "https://wescalestartups.com/pricing",
  wssGrowthDiagnosisUrl: "https://wescalestartups.com/services/growth-diagnosis",
  wssGrowthSprintUrl: "https://wescalestartups.com/services/90-day-growth-sprint",
  wssAcquisitionSystemBuildUrl: "https://wescalestartups.com/services/acquisition-system-build",
  wssFractionalCmoUrl: "https://wescalestartups.com/services/fractional-cmo",
  /** Founder WhatsApp community (Growing Pains) — same group linked from wescalestartups.com. */
  whatsappCommunityUrl: "https://chat.whatsapp.com/EcodIBMP93TCl82pTHjEbn?s=cl&p=i&ilr=4",
  whatsappCommunityLabel: "Join the WhatsApp group",
  /** Canonical WSS podcast hub (Luck Doesn't Scale). */
  wssPodcastName: "Luck Doesn't Scale",
  wssPodcastUrl: "https://wescalestartups.com/podcast",
  wssPodcastGuestApplyUrl: "https://wescalestartups.com/podcast-guest-application",
  wssPodcastYoutubeUrl: "https://www.youtube.com/@wescalestartups",
  wssPodcastYoutubeHandle: "@wescalestartups",
  /**
   * Google Tag Manager — production container for danieljohnson.xyz only.
   * Do not use the We Scale Startups site container (GTM-TV6C7GS).
   */
  gtmId: "GTM-5S892HK",
  twitterHandle: "@djohnsonxyz",
  ogImage: "/og/default.png",
  headshot: "/images/daniel-hero-cutout.webp",
  sameAs: [
    "https://www.linkedin.com/in/danieljohnsonxyz/",
    "https://x.com/djohnsonxyz",
    "https://app.growthmentor.com/mentors/daniel-johnson",
    "https://mentorcruise.com/mentor/danieljohnson/",
    "https://www.crunchbase.com/person/daniel-johnson-2",
    "https://www.youtube.com/@danieljohnson6000",
    "https://www.youtube.com/@wescalestartups",
    "https://www.wescalestartups.com",
    "https://www.linkedin.com/company/wescalestartups",
    "https://wescalestartups.com/podcast",
    "https://www.wescalestartups.com/kassy-cho-interview/"
  ]
} as const;

/** Canonical JSON-LD @id values — aligned with wescalestartups-site `entityGraph`. */
export const entityGraph = {
  danielPerson: "https://danieljohnson.xyz/#person",
  wssOrganization: "https://wescalestartups.com/#organization"
} as const;

export const siteImages = {
  heroCutout: {
    src: "/images/daniel-hero-cutout.webp",
    width: 760,
    height: 925,
    alt: "Daniel Johnson, fractional CMO and AI-native GTM operator"
  },
  outdoorPortrait: {
    src: "/images/daniel-outdoor-portrait.webp",
    width: 1200,
    height: 1460,
    alt: "Portrait of Daniel Johnson outdoors"
  },
  speakingCircle: {
    src: "/images/daniel-speaking-circle.webp",
    width: 900,
    height: 900,
    alt: "Daniel Johnson speaking with a microphone"
  },
  speakingMic: {
    src: "/images/daniel-speaking-mic.webp",
    width: 1080,
    height: 1078,
    alt: "Daniel Johnson presenting during a startup growth session"
  },
  speakingStageBw: {
    src: "/images/daniel-speaking-stage-bw.webp",
    width: 1100,
    height: 1100,
    alt: "Daniel Johnson speaking on stage"
  }
} as const;

export const proofStats = {
  revenueImpact: "£18M+",
  adSpend: "£6M+",
  startupsAdvised: "200+",
  mentorSessions: "400+",
  mentorRating: "4.94",
  mentorReviewCount: "220+",
  founderRaiseSupport: "£15M+",
  founderExits: "Two founder-side exits across early ventures"
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Single-idea anchor — the one sentence everything else on the site
// reinforces. Used as the dark-section H2 on the home page, the eyebrow on
// /start-here, and the opening line of /llms.txt for AI search engines.
// ──────────────────────────────────────────────────────────────────────────
export const singleIdea = {
  short: "Growth that doesn't need you in every decision.",
  long: "I help founders get growth out of their heads and into the team."
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Positioning — buyer + outcome strings. `subheadline` feeds llms.txt; the
// homepage uses `metaDescription` for SERP length limits while the hero
// subcopy is authored directly in `index.astro`.
// ──────────────────────────────────────────────────────────────────────────
/** Homepage hero — outcome line directly under the H1. */
export const homepageHeroOutcome =
  "I help post-PMF AI and B2B SaaS founders turn founder-dependent growth into a repeatable GTM system, with sharper positioning and clearer reporting, without hiring a full-time CMO.";

export const positioning = {
  buyer: "Seed to Series B AI and B2B SaaS founders",
  outcome: "a predictable pipeline and sharper positioning",
  without: "without a £150k full-time hire",
  // Subheadline now leads with OUTCOME, not category. The category lives in
  // the eyebrow above the H1, so the first thing a founder reads after the
  // headline is what they actually get.
  subheadline:
    "A predictable pipeline and sharper positioning for founder-led companies, with specialist experience across Seed to Series B AI and B2B SaaS.",
  /** SERP meta description (~155 chars max). */
  metaDescription:
    "Fractional CMO for Seed–Series B AI & B2B SaaS: a predictable pipeline and sharper positioning, without a £150k full-time hire."
} as const;

/** Firmographic ICP — explicit bands for self-qualification (growth hub brief). */
export const icpFirmographics = {
  // Canonical ARR band: £1M–£10M, confirmed by Daniel 2026-11-01 and matching
  // wescalestartups.com. Change here to re-flow the whole site.
  arrBand: "£1M–£10M ARR",
  headcountBand: "~10–50 people",
  /** One-line supplement for hero / about (band + headcount). */
  oneLiner:
    "Typical clients are B2B SaaS or AI at roughly £1M–£10M ARR (or the equivalent stage in your market), ~10–50 people, and the founder still owning weekly GTM decisions.",
  /** “You’re a fit if…” bullets — /fractional-cmo and mirrored on home/about. */
  fitIf: [
    "B2B SaaS or AI product with repeat revenue",
    "£1M–£10M ARR (or the same stage of traction in your market)",
    "Hired or actively considering your first serious marketing leadership",
    "Founder still owns GTM priorities week to week",
    "~6–18 months to your next funding round or profitability milestone"
  ]
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Announcement banner (feature-flagged)
// Flip `enabled` to true once the copy is agreed. Keep `message` short.
// ──────────────────────────────────────────────────────────────────────────
export const announcement = {
  enabled: false,
  message: "Fractional CMO engagements: ask about current availability.",
  ctaLabel: "See how I work",
  ctaHref: "/fractional-cmo/"
} as const;

// ──────────────────────────────────────────────────────────────────────────
// CTA library — only the approved commercial CTAs used across the site.
// ──────────────────────────────────────────────────────────────────────────
export const ctas = {
  primary: {
    // Deliberately generic: the button names the action, and the hint carries
    // the specifics. "Book a 20-min Growth Audit" asked people to commit to a
    // named product before they knew what it was.
    label: "Book free 20-min call",
    href: siteConfig.bookingPageUrl,
    hint: "Free · 20 minutes · No pitch"
  },
  bookingFallback: {
    label: "See what the audit covers",
    href: "/growth-audit/",
    hint: "2-minute overview before booking"
  },
  /** Mid-page / method sections — same destination, varied copy (Growth Hub CTA ladder). */
  methodDeepDive: {
    label: "Talk through your growth system in 20 minutes",
    href: siteConfig.bookingPageUrl,
    hint: "Free · 20 minutes · No pitch"
  },
  caseStudies: {
    label: "View case studies",
    href: "/case-studies/",
    hint: "See real outcomes"
  },
  bottleneck: {
    label: "Run the Bottleneck Diagnostic",
    href: "/#growth-diagnosis",
    hint: "Free · 2 minutes"
  },
  startHere: {
    label: "Run the Bottleneck Diagnostic",
    href: "/#growth-diagnosis",
    hint: "Free · instant, on-page result"
  },
  growthNote: {
    label: "Subscribe to Growth Notes",
    href: "/newsletter/#newsletter-signup",
    hint: "Practical founder-led GTM, one email at a time."
  }
} as const;

/**
 * Primary nav IA (v5): Start here · Work with me ▾ · Proof ▾ · Writing · About.
 * "Speaking" lives inside Work with me; case studies/testimonials group under Proof —
 * no more duplicate top-level entries.
 */
export const navigation = [
  { href: "/start-here/", label: "Start here" },
  { href: "/work-with-me/", label: "Work with me" },
  { href: "/case-studies/", label: "Proof" },
  { href: "/method/", label: "Method" },
  { href: "/writing/", label: "Writing" },
  { href: "/about/", label: "About" }
] as const;

/** Primary nav dropdown — productised services in ladder order (Diagnose → Plan → Build → Advise). */
export const workWithMeNavItems = [
  { href: "/growth-audit/", label: "20-min Growth Audit", description: "Diagnose · Free. Bottleneck read in 20 minutes, no pitch." },
  { href: "/strategy-sprint/", label: "90-Day Growth Sprint", description: "Plan · £8k–£12k. 12 weeks. Plan, artefacts, first wins." },
  { href: "/fractional-cmo/", label: "Fractional CMO", description: "Build · £5k–£8k/mo. Embedded senior GTM leadership." },
  { href: "/founder-office-hours/", label: "Founder Office Hours", description: "Advise · Focused GTM decisions and second-brain sessions." },
  { href: "/speaking/", label: "Speaking & workshops", description: "Talks, workshops, and founder-cohort sessions." }
] as const;

/** Proof dropdown — evidence grouped in one place. */
export const proofNavItems = [
  { href: "/case-studies/", label: "Case studies", description: "Before/after evidence with real numbers and attribution." },
  { href: "/testimonials/", label: "Testimonials", description: "4.94/5 from 220+ reviews · 400+ GrowthMentor sessions." },
  { href: "/proof/", label: "Proof in numbers", description: "The full metrics library, verifiable sources linked." },
  { href: "/media-appearances/", label: "Press & media", description: "Talks, mentoring affiliations, podcasts and citations." },
  { href: "/media-kit/", label: "Media kit", description: "Bios, headshots and talks for press and podcast hosts." }
] as const;

/** @deprecated Use workWithMeNavItems + resourcesFooterExtras; kept only if any import still expects groups. */
export const navigationGroups = [
  {
    label: "Work with me",
    href: "/work-with-me/",
    items: [...workWithMeNavItems]
  }
] as const;

/** Footer columns: Work with me · Method · Proof · Resources · Company · Contact */
export const footerNavigation = {
  workWithMe: [
    { href: "/work-with-me/", label: "All services" },
    { href: "/growth-audit/", label: "Growth Audit" },
    { href: "/strategy-sprint/", label: "90-Day Growth Sprint" },
    { href: "/fractional-cmo/", label: "Fractional CMO" },
    { href: "/founder-office-hours/", label: "Founder Office Hours" },
    { href: "/speaking/", label: "Speaking / workshops" }
  ],
  method: [
    { href: "/gtm-systems/", label: "GTM systems" },
    { href: "/ai-native-workflows/", label: "AI-native workflows" },
    { href: "/experimentation/", label: "Experimentation" },
    { href: "/revenue-operations/", label: "Revenue operations" },
    { href: "/product-led-growth/", label: "Product-led growth" },
    { href: "/founder-led-distribution/", label: "Founder-led distribution" }
  ],
  // /proof/, /results/, /press/ and /media-appearances/ were in the sitemap but
  // had no internal links anywhere on the site, so search engines were told they
  // existed and then found nothing pointing at them. Listing them here makes them
  // reachable and crawlable.
  proof: [
    { href: "/case-studies/", label: "Case studies" },
    { href: "/results/", label: "Results" },
    { href: "/proof/", label: "Proof in numbers" },
    { href: "/testimonials/", label: "Testimonials" },
    { href: "/media-kit/", label: "Media kit" },
    { href: "/speaking/", label: "Speaking" },
    { href: "/media-appearances/", label: "Media appearances" }
  ],
  company: [
    { href: "/start-here/", label: "Start here" },
    { href: "/about/", label: "About" },
    { href: "/now/", label: "Now" },
    { href: "/writing/", label: "Writing" }
  ],
  resources: [
    { href: "/resources/", label: "Resources hub" },
    { href: "/resources/faq/", label: "FAQ" },
    { href: "/resources/glossary/", label: "Glossary" },
    { href: "/resources/compare-growth-options/", label: "Compare six growth options" },
    { href: "/resources/fractional-cmo-vs-agency/", label: "Fractional CMO vs. agency" },
    { href: "/resources/fractional-cmo-vs-full-time-cmo/", label: "Fractional CMO vs. full-time CMO" },
    { href: "https://wescalestartups.com/insights/fractional-cmo-cost-uk", label: "Fractional CMO cost (UK)" },
    { href: "/podcast-guest/", label: "Podcast guest" },
    { href: siteConfig.wssPodcastUrl, label: "Luck Doesn't Scale" },
    { href: "/newsletter/", label: "Growth Notes" },
    { href: "/growth-bottleneck-checklist/", label: "Growth bottleneck checklist" }
  ],
  contact: [
    { href: `mailto:${siteConfig.email}`, label: "Email Daniel" },
    // Points at /contact/ rather than straight to Cal.com so the message form
    // is reachable for anyone who can't or won't use the calendar embed.
    { href: siteConfig.bookingPageUrl, label: "Contact us" }
  ]
} as const;

// Ordered by media-credibility weight — strongest links first so the
// footer signal isn't diluted in press / podcast / event-organiser
// contexts. Source: Notion 353f99a79fdb81eba129f6ca1740cd48
export const socialLinks = [
  { href: siteConfig.linkedin, label: "LinkedIn" },
  { href: siteConfig.growthMentor, label: "GrowthMentor" },
  { href: siteConfig.youtube, label: "YouTube" },
  { href: siteConfig.mentorCruise, label: "MentorCruise" }
] as const;

export const audienceBands = [
  "Seed to Series B founders with real traction and a growth plateau",
  "Founders bottlenecked on sales, pipeline, or GTM clarity",
  "Teams that need senior systems, not junior execution"
] as const;

// Who this is for / not for — used on homepage to qualify leads early.
export const fitSignals = {
  bestFor: [
    `${icpFirmographics.arrBand} B2B SaaS or AI · ${icpFirmographics.headcountBand} · founder-led GTM`,
    "Seed to Series B, post-PMF",
    "Real traction: founders already have paying customers",
    "Founder bottlenecked on growth decisions",
    "Need senior operator judgement, not junior execution",
    "Ready to invest in systems, not campaigns"
  ],
  notFor: [
    "Pre-PMF / pre-revenue teams still searching for a problem",
    "Looking for a cheap agency to run ads",
    "Need a full-time FTE replaced at junior cost",
    "Want vanity metrics reporting rather than revenue impact"
  ]
} as const;

// Why me vs agency — simple comparison table on homepage.
export const agencyVsMe = {
  agency: {
    heading: "A typical agency",
    points: [
      "Junior account managers execute the work",
      "Long retainers, fixed scopes",
      "Vanity metrics in monthly reports",
      "Brand-safe best practice, not contextual calls",
      "Handoffs between strategy and execution"
    ]
  },
  me: {
    heading: "Working with me",
    points: [
      "Senior operator in the seat, no junior layer",
      "Embedded ownership of the growth function",
      "Revenue-focused. Pipeline, conversion, payback",
      "Opinionated, contextual calls on your company",
      "Build the system, then hand it off clean"
    ]
  }
} as const;

// ──────────────────────────────────────────────────────────────────────────
// Why Daniel vs the other five options a founder is weighing. Used on the
// Fractional CMO page as a wider comparison than the homepage 2-up grid.
// ──────────────────────────────────────────────────────────────────────────
export const whyDaniel = [
  {
    option: "Agency",
    cost: "£6–20k/month + long retainer",
    owner: "Account manager, junior team",
    problem: "Channel execution, not senior GTM judgement. Strategy lives in the founder's head.",
    highlight: false
  },
  {
    option: "Freelancer",
    cost: "£2–6k/month, one channel",
    owner: "Freelancer owns execution",
    problem: "Narrow by design. No ownership of the full system, no senior calls.",
    highlight: false
  },
  {
    option: "Junior marketer hire",
    cost: "£50–80k + on-costs",
    owner: "Needs your direction",
    problem: "You become the CMO. The bottleneck you wanted to fix now reports to you.",
    highlight: false
  },
  {
    option: "Full-time Head of Growth",
    cost: "£120–180k + equity",
    owner: "Full ownership",
    problem: "Often too early. A 6-month hire cycle and a 12-month ramp before impact.",
    highlight: false
  },
  {
    option: "Generic consultant",
    cost: "£500–2,000/day",
    owner: "Advice only",
    problem: "Ships a deck, disappears. No operating ownership, no accountability for revenue.",
    highlight: false
  },
  {
    option: "Fractional CMO (Daniel's model)",
    cost: "£5k–£8k/month, 3-month minimum",
    owner: "Senior operator in the seat",
    problem: "Owns GTM priorities, reporting, and the team's weekly rhythm. Builds the system, then hands it off clean.",
    highlight: true
  }
] as const;

// ROI framing for the pricing section on Fractional CMO page.
export const roiFrames = [
  "Less than one bad senior hire.",
  "Faster than waiting 6 months to recruit a full-time CMO.",
  "Cheaper than an agency + Head of Growth combo.",
  "No recruitment fee, no equity dilution, no 3-month notice period."
] as const;

// ──────────────────────────────────────────────────────────────────────────
// Affiliations (logos). WSS removed — it's Daniel's own company, not an
// external trust signal. Only include logos that ship as assets; text-only
// badges are rendered separately in the component.
// ──────────────────────────────────────────────────────────────────────────
export const trustLogos = [
  { id: "growthmentor", src: "/images/logos/growthmentor.png", alt: "GrowthMentor, Top-Rated Mentor", label: "GrowthMentor" },
  { id: "cambridge-judge", src: "/images/logos/cambridge.webp", alt: "Cambridge Judge Business School, Guest Lecturer", label: "Cambridge Judge" },
  { id: "imperial", src: "/images/logos/imperial.png", alt: "Imperial College London, Guest Lecturer", label: "Imperial" },
  { id: "techstars", src: "/images/logos/techstars.png", alt: "Techstars, Mentor", label: "Techstars" },
  { id: "general-assembly", src: "/images/logos/general-assembly.png", alt: "General Assembly, Trainer", label: "General Assembly" },
  { id: "uk-space-agency", src: "/images/logos/uk-space-agency.png", alt: "UK Space Agency, Innovation Talk", label: "UK Space Agency" }
] as const;

export const trustAffiliations = [
  "Google for Startups / Launchpad growth mentor",
  "Guest lecturer at Cambridge Judge & Imperial",
  "Techstars mentor",
  "UK Export Academy speaker",
  "Nomad Summit growth & GTM sessions"
] as const;

// Headline metrics on the homepage. Order matters — leading proof first.
// £18M+ revenue is now the lead metric: it's the most concrete commercial
// claim and what founders care about most. £6.8M+ ad spend moves to slot 4.
export const proofBar = [
  { value: proofStats.revenueImpact, label: "client revenue influenced", source: "/case-studies/" },
  { value: `${proofStats.mentorRating} / 5`, label: `from ${proofStats.mentorReviewCount} reviews on GrowthMentor`, source: "https://app.growthmentor.com/mentors/daniel-johnson#reviews-section" },
  { value: proofStats.mentorSessions, label: "mentor sessions delivered", source: siteConfig.growthMentor },
  { value: proofStats.startupsAdvised, label: "AI & B2B SaaS startups advised", source: "/case-studies/" },
  { value: proofStats.adSpend, label: "ad spend managed", source: "/case-studies/" }
] as const;

// Lifetime totals — one strip, lower on the homepage. Now used as a wider
// "lifetime aggregate" line that complements the proof bar without duplicating
// its specific metrics. £18M+ stays as the lead claim where it matters.
export const lifetimeTotals = [
  `${proofStats.founderRaiseSupport} helped founders raise`,
  proofStats.founderExits,
  "Post-PMF GTM across Seed–Series B AI & B2B SaaS"
] as const;

export const aiWorkflowExamples = [
  {
    input: "Customer calls",
    synthesis: "Message bank",
    decision: "Which pain is sharp enough to lead with",
    output: "Landing page tests"
  },
  {
    input: "Competitor teardown",
    synthesis: "Positioning gaps",
    decision: "Where the category is overclaimed or underexplained",
    output: "Campaign angles"
  },
  {
    input: "CRM & funnel data",
    synthesis: "Pipeline diagnosis",
    decision: "What to stop, fix, or scale this week",
    output: "Weekly decision rhythm"
  },
  {
    input: "Message & offer hypotheses",
    synthesis: "Structured message tests",
    decision: "Which promise lands with the ICP",
    output: "Demo and sales narrative updates"
  },
  {
    input: "Campaign & channel results",
    synthesis: "Learning log",
    decision: "What to scale vs kill",
    output: "Budget and creative iteration"
  },
  {
    input: "Weekly leadership questions",
    synthesis: "Decision brief",
    decision: "Founder-level trade-offs with evidence",
    output: "Clear next actions for the team"
  }
] as const;

/** After booking the Growth Audit — reused on home + /growth-audit/. */
export const afterYouBookSteps = [
  {
    title: "We map the growth bottleneck.",
    body: "A tight read on whether the constraint is ICP, channel, conversion, founder dependency, or reporting, not generic advice."
  },
  {
    title: "I tell you what I would fix first.",
    body: "Honest sequencing: what to stop, what to test, and what can wait, so you leave with a concrete next move."
  },
  {
    title: "If useful, we scope what’s next.",
    body: "90-Day Growth Sprint, Fractional CMO, or something else entirely, including a clean “not a fit” redirect."
  }
] as const;

export const growthAuditSampleOutput = {
  leadIn: "Example of what founders leave with (anonymised):",
  quote:
    "Your bottleneck is conversion from demo booked to qualified opportunity, not traffic. First fix: rewrite the demo page around ICP pain, add a qualification path, and stop sending all traffic to the same generic CTA."
} as const;

export const speakingVideos = [
  {
    id: "9CR19_PiuGs",
    title: "Daniel Johnson Introduction",
    source: "Luck Doesn't Scale",
    description: "A quick intro to Daniel's growth operator background and current point of view."
  },
  {
    id: "B_GVNYU_StM",
    title: "What The Hell is Growth",
    source: "Luck Doesn't Scale",
    description: "An actionable guide to growth marketing for startup founders."
  },
  {
    id: "p5Q7PuUNHtc",
    title: "How to Use AI for Product Market Fit",
    source: "Luck Doesn't Scale",
    description: "A practical view on using AI to sharpen product-market fit and startup growth."
  },
  {
    id: "A4dE89dp3K4",
    title: "Founding Partner of We Scale Startups",
    source: "First Customers",
    description: "A founder interview covering early customers, building businesses, and growth lessons."
  },
  {
    id: "lapORJpeEHE",
    title: "Growth Marketing for Startups",
    source: "TechGenez",
    description: "A startup growth session from StartupsExpo 2022."
  },
  {
    id: "25UGbSw941g",
    title: "Getting the Best Out of Your Team",
    source: "Staff Treats",
    description: "A conversation on team performance and founder operating habits."
  },
  {
    id: "Qg9vSybTKz8",
    title: "Beginners Guide to Growth Marketing",
    source: "Tom West",
    description: "A beginner-friendly explanation of growth marketing foundations."
  },
  {
    id: "rJoHvpYewEo",
    title: "Repeatable, Predictable & Scalable Growth Engines",
    source: "GrowthMatch",
    description: "How tech startups can build growth engines rather than chase isolated tactics."
  },
  {
    id: "jgn2QTH8c44",
    title: "Actionable Growth Marketing for Startups",
    source: "Unit Network",
    description: "A London startup growth talk with practical acquisition and experimentation ideas."
  },
  {
    id: "ZKU9B_jcrQU",
    title: "What Startups in Taiwan Neglect to Prioritize",
    source: "Startup Taiwan",
    description: "A startup ecosystem talk on neglected growth and prioritisation decisions."
  }
].map((video) => ({
  ...video,
  href: `https://www.youtube.com/watch?v=${video.id}`,
  embed: `https://www.youtube-nocookie.com/embed/${video.id}`,
  thumbnail: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
}));

// ──────────────────────────────────────────────────────────────────────────
// Home-page service ladder — a CLEAN buying ladder, not a service-shape mix.
// Audit (free entry) → 90-Day Growth Sprint (£8k–£12k, fixed scope) → Fractional CMO (embedded).
// Paid prices mirror the We Scale Startups pricing page (wescalestartups.com/pricing).
// Speaking and Office Hours move below the ladder as a "secondary" mention so
// the home page reads like a buying journey, not a menu of unrelated services.
// ──────────────────────────────────────────────────────────────────────────
export const homeServiceLadder = [
  {
    tier: "Tier 1 · Entry",
    heading: "20-min Growth Audit",
    price: "Free",
    cadence: "20 minutes · No pitch · No deck",
    body:
      "Bring the messy growth question. We'll work out what looks most likely to be going wrong and what I would do next.",
    bestFor:
      "Anyone unsure whether they need a fractional CMO, an agency, an internal hire, or just a sharper plan.",
    outcome: "A clearer idea of what's going wrong and what to do next.",
    href: "/growth-audit/",
    cta: "See what's covered",
    primary: false
  },
  {
    tier: "Tier 2 · Plan",
    heading: "90-Day Growth Sprint",
    price: "£8k–£12k fixed scope",
    cadence: "12-week engagement",
    body:
      "Work out what's holding growth back, choose the next 90 days of work, and get the first important pieces live.",
    bestFor:
      "Founders who need the plan, the operating rhythm, and the first wins before committing to ongoing work.",
    outcome: "A 90-day plan, clear owners, useful reporting and the first work live.",
    href: "/strategy-sprint/",
    cta: "See 90-Day Growth Sprint scope",
    primary: false
  },
  {
    tier: "Tier 3 · Embedded",
    heading: "Fractional CMO",
    price: "£5k–£8k/mo",
    cadence: "3-month minimum",
    body:
      "Senior growth ownership 1–2 days a week. I help make the calls on priorities, reporting, messaging, channels, hiring and agencies, then move more of that into the team.",
    bestFor:
      "£1M–£10M ARR, founder-led, growth stuck, senior help needed before or alongside a £150k+ full-time CMO hire.",
    outcome: "Clearer pipeline, better decisions and a team that needs less founder input.",
    href: "/fractional-cmo/",
    cta: "Explore Fractional CMO",
    primary: true
  }
] as const;

// ──────────────────────────────────────────────────────────────────────────
// Comparison: Fractional CMO vs Agency. Used on /fractional-cmo-vs-agency.
// High-intent SEO term. Real founders type this query into Google and AI
// search engines when they're picking between the two.
// ──────────────────────────────────────────────────────────────────────────
export type VsAgencyWinner = "agency" | "fractional" | null;

type VsAgencyRow = {
  dimension: string;
  agency: string;
  fractional: string;
  winner: VsAgencyWinner;
};

const vsAgencyRows: VsAgencyRow[] = [
  { dimension: "Who's in the seat", agency: "Account manager + junior team", fractional: "Senior operator (10+ years), embedded", winner: "fractional" },
  { dimension: "Scope", agency: "Defined channel: paid, SEO, content, outbound", fractional: "Whole GTM system: ICP, positioning, channels, conversion, reporting", winner: "fractional" },
  { dimension: "Strategy ownership", agency: "Founder still owns it", fractional: "Operator owns it, founder makes the calls", winner: "fractional" },
  { dimension: "Reporting", agency: "Activity dashboards (clicks, impressions)", fractional: "Pipeline, conversion, payback, what to scale/stop/fix", winner: "fractional" },
  { dimension: "Decision-making", agency: "Brand-safe best practice", fractional: "Opinionated, contextual to your company", winner: "fractional" },
  { dimension: "Speed", agency: "Slower: agreed scope, change orders", fractional: "Faster: embedded operator, no handoffs", winner: "fractional" },
  { dimension: "Typical cost", agency: "£6–20k/month + retainer", fractional: "£5k–£8k/month, 3-month minimum", winner: null },
  { dimension: "When it's right", agency: "You already have a CMO and need execution capacity", fractional: "You don't yet have a CMO and growth needs senior judgement", winner: null }
];

export const vsAgency = {
  title: "Fractional CMO vs. Agency",
  rows: vsAgencyRows,
  whenAgency: [
    "You already have senior GTM leadership in-house",
    "You need execution capacity in a specific channel, not strategic ownership",
    "Brand and compliance constraints require a credentialled agency partner",
    "Scope is fixed and well-understood (e.g. paid media at scale)"
  ],
  whenFractional: [
    "Founder still owns growth decisions and it's becoming a bottleneck",
    "Strategy lives in the founder's head, there's no operating system",
    "Reporting shows activity, not what to scale, stop, or fix",
    "You'd hire a £150k+ CMO if you were ready, but you're not yet"
  ],
  faq: [
    {
      question: "Can I use both a fractional CMO and an agency?",
      answer:
        "Often yes. The fractional CMO sets priorities, channel rules, and reporting; the agency executes a specific channel inside that framework. The CMO runs the agency relationship instead of the founder. That's frequently the cleanest setup for £1M–£10M ARR teams."
    },
    {
      question: "Is a fractional CMO more expensive than an agency?",
      answer:
        "The monthly ranges overlap: £5k–£8k for a fractional CMO, £6–20k for a typical agency. But you're buying different things. The agency runs a channel; the fractional CMO runs the system. Most agency engagements still need someone senior to direct them, and that's the role the fractional CMO fills."
    },
    {
      question: "How long does a fractional CMO engagement run?",
      answer:
        "3 to 9 months typically. The first 90 days build the diagnosis, operating rhythm, and first system. After that, it's either scale, hand off to internal hires, or move to a lighter advisory cadence."
    }
  ]
};

// ──────────────────────────────────────────────────────────────────────────
// Comparison: Fractional CMO vs Full-time CMO. Used on /fractional-cmo-vs-
// full-time-cmo. Another high-intent SEO query. The honest answer is "it
// depends on stage" — this page makes the trade-offs visible.
// ──────────────────────────────────────────────────────────────────────────
export const vsFulltimeCMO = {
  title: "Fractional CMO vs. Full-time CMO",
  rows: [
    { dimension: "All-in cost", fractional: "£5k–£8k/month (~£60k–£96k/year)", fulltime: "£120–180k base + 0.5–1.5% equity + on-costs", winner: "fractional" },
    { dimension: "Time to start", fractional: "Days", fulltime: "6 months to hire, 12 months to ramp", winner: "fractional" },
    { dimension: "Commitment", fractional: "3-month minimum, rolling thereafter", fulltime: "Permanent, 3-month notice on either side", winner: "fractional" },
    { dimension: "Risk if it doesn't fit", fractional: "Low: end the engagement, no severance", fulltime: "High: recruitment fee, equity dilution, 3-month notice", winner: "fractional" },
    { dimension: "Time on the seat", fractional: "1–2 days a week", fulltime: "5 days a week + leadership presence", winner: "fulltime" },
    { dimension: "Team management", fractional: "Yes, but limited bandwidth", fulltime: "Yes, full ownership", winner: "fulltime" },
    { dimension: "External representation", fractional: "Limited, focused on operating", fulltime: "Yes: investors, partners, hires", winner: "fulltime" },
    { dimension: "When it's right", fractional: "Pre-£10m ARR, growth stuck, no senior owner yet", fulltime: "Post-£10m ARR, growth proven, ready to scale a marketing org", winner: null }
  ],
  whenFractional: [
    "£1M–£10M ARR or clear post-PMF traction",
    "Founder still carrying revenue decisions",
    "You need senior judgement now, but a 6-month hire cycle is too slow",
    "You're not yet sure what shape the full-time CMO role should take",
    "You want to de-risk the next senior hire by getting the system in place first"
  ],
  whenFulltime: [
    "Post-£10m ARR with proven growth",
    "Marketing has its own org chart and the role is clearly scoped",
    "External presence (analyst calls, partner relationships, recruiting) is part of the role",
    "Equity-based compensation is a real motivator for the candidate",
    "You can absorb 6 months of hiring + 12 months of ramp"
  ],
  bridge:
    "A fractional CMO is a different shape of help from a full-time executive, not a like-for-like replacement. Many founders use a fractional CMO as the bridge: 6–12 months of embedded leadership while they recruit, then the fractional CMO hands off the operating system to the new full-time hire. Cleaner than starting cold.",
  faq: [
    {
      question: "Is a fractional CMO cheaper in the UK?",
      answer:
        "Usually yes on first-year cash and employment risk, when you compare a retainer to the true cost of hiring. A £120k base marketing leader lands around £165k–£180k in year one once employer National Insurance (15% above £5,000), pension auto-enrolment and recruiter fees are included, before bonus, equity and the months of ramp. A 12-month fractional engagement at published anchor pricing is typically lower cash cost, with a 3-month minimum instead of permanent notice periods. Use your own payroll and recruiter quotes for board-ready numbers."
    },
    {
      question: "Can a fractional CMO bridge into a full-time hire?",
      answer:
        "Yes. The most common pattern: fractional CMO embeds for 6–9 months, builds the operating system, scopes the full-time role accurately, helps interview, then hands off cleanly. The new CMO inherits a working system instead of starting from zero."
    },
    {
      question: "Will a fractional CMO sit in board meetings?",
      answer:
        "Sometimes, by exception. Fractional engagements are scoped on operating impact, not external representation. Investor calls and board meetings are typically the founder's job until the full-time CMO is in place."
    },
    {
      question: "Is a fractional CMO the same as a full-time marketing director?",
      answer:
        "They do different jobs. A marketing director is usually a permanent hire who runs the team and the channels day to day. A fractional CMO owns growth strategy, priorities and hiring decisions for one to two days a week. A common pattern is to bring in a fractional CMO first to set the plan and scope the role, then hire a marketing director to run it. On cost, a permanent director carries employer National Insurance, pension, recruiter fees and notice periods; a fractional engagement at £5k–£8k a month carries none of those."
    },
    {
      question: "What's the per-hour cost difference?",
      answer:
        "Closer than you might expect. £5k/month for ~32 hours is roughly £156/hour, in the same territory as a £150k full-time CMO once equity, on-costs, and ramp time are factored in. And the fractional version starts in days, not months."
    }
  ]
} as const;

// ──────────────────────────────────────────────────────────────────────────
// /growth-audit page data — free 20-min diagnostic call. SEO surface for
// "free growth audit" queries; bottom-of-funnel intent.
// ──────────────────────────────────────────────────────────────────────────
export const growthAuditPage = {
  agenda: [
    { title: "What's going wrong?", body: "Where growth seems to be getting stuck: who you're selling to, messaging, pipeline, conversion, founder-led sales or the numbers." },
    { title: "What have you tried?", body: "What you've already spent time or money on, what happened, and what that tells us." },
    { title: "Do you actually need me?", body: "Whether this needs a senior operator, an agency, a freelancer, an internal hire or just a clearer decision." },
    { title: "What next?", body: "The next thing I would do. If working together makes sense, we'll talk about the right shape. If it doesn't, I'll say so." }
  ],
  bring: [
    "Your stage and current ARR or signal",
    "The one or two growth questions you actually want answered",
    "What you've tried already",
    "Why you're looking at this now"
  ],
  notForYou: [
    "If you're pre-revenue and pre-PMF, that's customer research time, not GTM time",
    "If you've already decided what to do and want validation",
    "If you want a sales pitch, you won't get one"
  ],
  faq: [
    {
      question: "Is the call really free?",
      answer:
        "Yes. 20 minutes, no pitch, no deck. The economics work because most calls end with either a clear engagement shape or a clear no, and 'no' founders refer the right founders later."
    },
    {
      question: "What if you decide we're not a fit?",
      answer:
        "I'll tell you on the call and point you to the right person: an agency, a different operator, or just the right next step you can do yourself. That's the deal."
    },
    {
      question: "Will I be sent recordings, decks, or follow-up sequences after?",
      answer:
        "No. If we agree to work together, the next step is a scoping conversation. If not, the call ends with the recommendation and you don't hear from me again unless you reach out."
    }
  ]
} as const;

// ──────────────────────────────────────────────────────────────────────────
// /strategy-sprint page data: 90-Day Growth Sprint, £8k–£12k, 12-week fixed scope (WSS published price).
// Lower commitment than full Fractional CMO; higher than the audit.
// ──────────────────────────────────────────────────────────────────────────
export const strategySprintPage = {
  price: "£8k–£12k",
  cadence: "12 weeks · Fixed scope",
  oneLiner:
    "Work out what's holding growth back, decide what the next 90 days should look like, and get the first important work live.",
  weeks: [
    {
      week: "Phase 1: Diagnose",
      bullets: [
        "Audit ICP, pipeline, funnel, CRM, acquisition channels, positioning, and current reporting",
        "Interview founder, sales/customer team, and 3–5 customers",
        "Build the constraint map: where the system is leaking pipeline, conversion, retention, or decision speed"
      ]
    },
    {
      week: "Phase 2: Prioritise",
      bullets: [
        "Agree the 90-day growth priorities: what to scale, stop, fix",
        "Decide the operating cadence: weekly meeting, dashboard, owner map",
        "Sequence the first 2–3 acquisition or conversion tests"
      ]
    },
    {
      week: "Phase 3: Ship",
      bullets: [
        "Ship the first artefacts: ICP doc, positioning lines, weekly dashboard, first campaign brief",
        "Run the first growth meeting with the team using the new rhythm",
        "Hand off a 90-day plan the team can actually execute"
      ]
    }
  ],
  deliverables: [
    "ICP and positioning doc",
    "90-day growth priorities (numbered, owner-mapped)",
    "Weekly growth dashboard (the metrics the team checks every Monday)",
    "First campaign brief or conversion test, ready to ship",
    "Operating-rhythm playbook: meeting structure, decision rules, reporting cadence",
    "Recommendation on the next engagement shape (fractional CMO, internal hire, agency, or none)"
  ],
  bestFor: [
    "Post-PMF founder-led teams who need the plan first",
    "Companies considering a CMO hire who want the role scoped before recruiting",
    "Teams emerging from a re-org, pivot, or funding round who need fresh GTM clarity",
    "Founders who want senior judgement without an ongoing retainer"
  ],
  notFor: [
    "Pre-PMF teams: diagnosis can't fix product-market fit",
    "Teams that need ongoing execution, not a plan",
    "Companies that won't make hard priority calls after the sprint"
  ],
  faq: [
    {
      question: "Why fixed scope and fixed price?",
      answer:
        "Because the value is the diagnosis and the operating system, and that's a known shape of work. Hourly billing rewards drag; fixed pricing rewards getting to clarity fast."
    },
    {
      question: "Can the sprint extend into a fractional engagement?",
      answer:
        "Yes, and often does. Roughly half of sprints become fractional engagements; the other half end with a clear plan the team executes themselves, with optional advisory check-ins."
    },
    {
      question: "What happens if we don't like the diagnosis?",
      answer:
        "It's a working diagnosis, not a verdict. The prioritisation session is collaborative: your team's context shapes the priorities, and there's room to push back. If after the sprint you don't think it's useful, you don't pay for any further work."
    }
  ]
} as const;

// Short testimonial snippet used in the active footer and sticky CTA.
export const footerTestimonial = {
  quote: "Named the two levers that mattered; inside 60 days we had a weekly rhythm and pipeline built to our ICP.",
  name: "Christian A.",
  role: "Founder, AI Healthtech"
} as const;

export const principleCards = [
  {
    title: "Start with the problem",
    body: "Before adding another campaign, work out what's actually stopping growth."
  },
  {
    title: "Use evidence, not guesses",
    body: "Customer calls, pipeline data and real tests should decide where time and money go next."
  },
  {
    title: "Make the next decision easier",
    body: "Good growth work should leave the team clearer about what to do, what to stop and who owns the call."
  }
] as const;

// ──────────────────────────────────────────────────────────────────────────
// Customer.io — Growth Notes signup (replaces Mautic / comms.wescalestartups.com).
// Browser posts to same-origin /api/forms; Pages Function forwards to
// Customer.io Track Forms API with CUSTOMER_IO_SITE_ID + CUSTOMER_IO_TRACK_API_KEY.
// PUBLIC_CUSTOMER_IO_FORM_ID — arbitrary form id string (creates a Forms connection).
// ──────────────────────────────────────────────────────────────────────────
const customerIoFormId =
  (typeof import.meta.env.PUBLIC_CUSTOMER_IO_FORM_ID === "string" &&
    import.meta.env.PUBLIC_CUSTOMER_IO_FORM_ID.trim()) ||
  "dj-newsletter";

export const customerIoNewsletter = {
  formId: customerIoFormId,
  /** Same-origin proxy — never call track.customer.io from the browser. */
  submitUrl: "/api/forms"
} as const;

/**
 * Enquiry capture — /contact message form and the /fractional-cmo intake.
 * Separate Customer.io form id so enquiries don't land in the newsletter
 * connection (and can trigger their own notification campaign).
 */
const customerIoContactFormId =
  (typeof import.meta.env.PUBLIC_CUSTOMER_IO_CONTACT_FORM_ID === "string" &&
    import.meta.env.PUBLIC_CUSTOMER_IO_CONTACT_FORM_ID.trim()) ||
  "dj-contact";

export const customerIoContact = {
  formId: customerIoContactFormId,
  submitUrl: "/api/forms"
} as const;
