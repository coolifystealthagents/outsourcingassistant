export const site = {
  domain: 'OutsourcingAssistant.com',
  url: 'https://outsourcingassistant.com',
  slug: 'outsourcingassistant',
  brand: 'Outsourcing Assistant',
  primary: 'outsourcing assistant',
  audience: 'founders and operators hiring Filipino talent for admin, customer support, sales support, and back-office work',
  angle: 'how to hand off assistant work to Filipino talent with clear SOPs, access limits, and owner review',
  color: '#ea580c',
  accent: '#155e75'
} as const;

export const roles = [
  { name: 'Executive assistant', tasks: 'calendar clean-up, inbox triage, meeting notes, travel research', risk: 'private email and calendar access' },
  { name: 'Customer support assistant', tasks: 'ticket drafts, order updates, refund prep, FAQ replies', risk: 'customer data and tone control' },
  { name: 'Lead follow-up assistant', tasks: 'CRM updates, first replies, appointment setting, no-show follow-up', risk: 'sales promises must stay with the owner' },
  { name: 'Operations assistant', tasks: 'reports, vendor follow-up, checklist work, file cleanup', risk: 'unclear owners create missed steps' },
  { name: 'Bookkeeping support assistant', tasks: 'receipt sorting, invoice prep, report formatting', risk: 'money movement stays with approved staff' },
  { name: 'CRM assistant', tasks: 'data cleanup, pipeline notes, task reminders, list checks', risk: 'bad fields can break reporting' }
] as const;

export const industries = ['real estate', 'healthcare offices', 'legal teams', 'ecommerce stores', 'coaches and agencies', 'home services'] as const;

export const stats = [
  { label: 'Role clarity', value: 'Scope first', note: 'the right plan depends on tasks, schedule, skill, tools, and management needs' },
  { label: 'Common ramp time', value: '7-21 days', note: 'Small roles can start faster when examples, tool access, and review rules are ready before day one.' },
  { label: 'Best first handoff', value: '5-10 tasks', note: 'A focused recurring task list is easier to train and measure than a vague "do everything" assistant role.' },
];

export const sourceNotes = [
  { name: 'U.S. Bureau of Labor Statistics', url: 'https://www.bls.gov/ooh/office-and-administrative-support/home.htm', note: 'Baseline context for administrative support work and task categories.' },
  { name: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework', note: 'Useful source for simple access, identity, and review controls.' },
  { name: 'SBA hiring guidance', url: 'https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees', note: 'General small-business hiring and management context.' }
] as const;

export const checklistSteps = [
  'Write the outcome in one sentence.',
  'List the exact tools the assistant may use.',
  'Record one example or screen walk-through.',
  'Set red lines: refunds, legal advice, payments, medical data, or customer promises.',
  'Start with three days of daily review, then weekly scorecards.',
  'Keep owner approval for anything risky until trust is proven.'
] as const;

export type BlogSection = { heading: string; body?: string; paragraphs?: string[]; bullets?: string[] };
export type ArticleSource = { name: string; url: string; note: string };
export type ArticleBanner = { eyebrow: string; title: string; body: string; href: string; label: string };
export type RichArticle = {
  published: string;
  updated: string;
  marker: string;
  stats: { value: string; label: string; detail: string; sourceUrl: string }[];
  table: { caption: string; headers: string[]; rows: string[][] };
  quote: { text: string; person: string; title: string; sourceUrl: string };
  chart: { title: string; description: string; method: string; headline?: string; unit?: string; visualId?: string; rows: { label: string; value: number; display: string }[] };
  graphic: { title: string; description: string; headline?: string; footerNote?: string; visualId?: string; steps: { label: string; detail: string }[] };
  internalLinks: { href: string; label: string; note: string }[];
  banners: ArticleBanner[];
  sources: ArticleSource[];
};
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  takeaway: string;
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  published?: string;
  updated?: string;
  image?: { url: string; alt: string };
  citations?: ArticleSource[];
  internalLinks?: { href: string; label: string }[];
  cta?: { href: string; label: string };
  rich?: RichArticle;
};

export const blogPosts: BlogPost[] = [
  {
    "slug": "filipino-virtual-assistant-email-management",
    "title": "A practical email-management handoff for Filipino virtual assistants",
    "published": "2026-08-12",
    "excerpt": "A practical Outsourcing Assistant guide to delegating email management to Filipino talent with a clear scope, limited access, and owner review.",
    "minutes": 8,
    "takeaway": "Start with a narrow email management lane, define a prioritized inbox and dependable follow-up list, and keep confidential threads and commitments with the owner or named manager.",
    "sections": [
      {
        "heading": "Define the finished result",
        "body": "Write down what a prioritized inbox and dependable follow-up list means before assigning email management. Name the trigger, source of truth, due time, and reviewer so the first sample can be evaluated without guesswork."
      },
      {
        "heading": "Turn the work into visible steps",
        "body": "Break the lane into small actions: sort messages, draft approved replies, and flag decisions. Give each action an input, expected output, and example. A short checklist is easier to teach and improve than a broad instruction to “handle” the work."
      },
      {
        "heading": "Set an approval boundary",
        "body": "Use the smallest permission that supports the task. The assistant should pause when the work touches confidential threads and commitments. Keep irreversible actions with the owner until reviewed samples show that the control works."
      },
      {
        "heading": "Make the handoff easy to review",
        "body": "Use a queue with ready, in progress, waiting for review, and blocked states. Each handoff should list completed items, open questions, and the next owner. This keeps work moving across Philippine and owner working hours."
      },
      {
        "heading": "Review patterns, not just mistakes",
        "body": "Sample early work for accuracy, completeness, timeliness, tone, and escalation judgment. If the same question appears twice, add an example to the checklist. Do not rely on private memory for a repeatable task."
      },
      {
        "heading": "Expand only after the lane is stable",
        "body": "Once the assistant consistently produces a prioritized inbox and dependable follow-up list, add one adjacent task or permission at a time. Keep a dated access log and a simple scorecard so the handoff remains deliberate and reversible."
      }
    ],
    "faqs": [
      {
        "q": "What should an assistant do when email management is unclear?",
        "a": "Pause the item, record the missing context, and use the agreed escalation route. Guessing creates hidden rework."
      },
      {
        "q": "How much review is needed at the start?",
        "a": "Review the first several items closely, then move to sampling only after the error pattern is understood and stable."
      },
      {
        "q": "What belongs in the checklist?",
        "a": "Include the trigger, tools, exact steps, examples, red lines, definition of done, and escalation route."
      }
    ],
    "internalLinks": [
      {
        "href": "/resources/assistant-sop-handoff-checklist",
        "label": "Assistant SOP handoff checklist"
      },
      {
        "href": "/services",
        "label": "Filipino assistant services"
      }
    ]
  },
  {
    "slug": "filipino-virtual-assistant-calendar-management",
    "title": "A practical calendar-management SOP for Filipino assistants",
    "excerpt": "A practical Outsourcing Assistant guide to delegating calendar management with Filipino talent, clear SOPs, limited access, and owner review.",
    "minutes": 8,
    "takeaway": "Start with a narrow calendar management workflow, define the external promises and changes to priority meetings, and measure whether the handoff produces fewer scheduling conflicts.",
    "sections": [
      {
        "heading": "Define the result first",
        "body": "Write the outcome before assigning calendar management. A useful brief names what finished work looks like, when it is due, and where the owner reviews it. The goal is fewer scheduling conflicts, not activity for its own sake."
      },
      {
        "heading": "List the recurring tasks",
        "body": "Break the workflow into small steps: coordinate availability, prepare agendas, and confirm routine meetings. Give each step an owner, a source of truth, and an example of acceptable work. This makes training observable and gives the assistant a clear starting lane."
      },
      {
        "heading": "Set access and approval rules",
        "body": "Use a separate account where possible and begin with the smallest permission that supports the task. The assistant should pause and escalate external promises and changes to priority meetings. Keep irreversible actions with the owner until clean samples show that the control works."
      },
      {
        "heading": "Build the daily handoff",
        "body": "Use one queue for completed work, drafts waiting for review, blocked items, and unusual requests. A short end-of-shift note is especially useful when the assistant works in Philippine Time and the owner reviews work later."
      },
      {
        "heading": "Review quality with examples",
        "body": "Sample the first several work items every day. Score accuracy, completeness, tone, timeliness, and escalation judgment. Correct the SOP when the same question appears twice, rather than relying on memory or informal messages."
      },
      {
        "heading": "Scale only after the lane is stable",
        "body": "Once the assistant consistently produces fewer scheduling conflicts, add adjacent tasks one permission at a time. Keep a dated access log and a weekly scorecard so growth remains deliberate and reversible."
      }
    ],
    "faqs": [
      {
        "q": "What should a Filipino assistant do when a calendar management task is unclear?",
        "a": "Pause the item, record the missing context, and ask through the agreed escalation channel. Guessing creates hidden rework."
      },
      {
        "q": "How quickly should the owner review the first work?",
        "a": "Daily review is a practical starting point for the first week. Move to a weekly sample only after the error pattern is understood and stable."
      },
      {
        "q": "What belongs in the SOP?",
        "a": "Include the trigger, exact steps, tools, examples, red lines, escalation route, and definition of done."
      }
    ]
  }
];

export const navPages = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Staffing details' },
  { href: '/resources/assistant-sop-handoff-checklist', label: 'SOP checklist' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact-us', label: 'Contact' }
] as const;

export const staffingOffer = {
  partner: 'a Philippines-focused staffing partner',
  promise: 'Get a managed staffing plan for Filipino talent, built around the work you need removed from your plate.',
  fit: [
    'business owners who want Filipino talent but do not want to screen alone',
    'teams that want trained support, backup coverage, and a clear manager path',
    'companies that need help with admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'role planning call to turn your task list into a clear staffing scope',
    'candidate matching based on skills, schedule, tools, and communication needs',
    'onboarding guidance for SOPs, scorecards, reporting, and safe tool access',
    'managed support so quality, attendance, and replacement questions do not sit only on the owner',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'Your inquiry starts with one clear role: outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match the staff', body: 'A Philippines-focused staffing partner can match Filipino talent to the work, schedule, communication style, and skill level you need.' },
  { step: '3', title: 'Launch with control', body: 'Start with SOPs, sample work, limited access, daily review, and a simple scorecard so quality is easy to see.' },
  { step: '4', title: 'Scale what works', body: 'Once the first tasks are stable, add more work, better reporting, and stronger delegation without guessing.' },
] as const;

export const staffingFitNote = 'Every staffing plan depends on role scope, schedule, skills, tools, and management needs. Send the details and a Philippines-focused staffing partner can review the fit.';
