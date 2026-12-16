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

export type BlogSection = { heading: string; body?: string; paragraphs?: string[]; bullets?: string[]; ordered?: boolean; outro?: string[] };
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
  metaTitle?: string;
  metaDescription?: string;
  intro?: string[];
  banners?: ArticleBanner[];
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
  },
  {
    "slug": "delegating-tasks",
    "title": "Delegating Tasks",
    "metaTitle": "delegating tasks",
    "metaDescription": "Practical blog offering tips and strategies for managers to delegate tasks effectively and improve team productivity.",
    "published": "2026-12-15",
    "updated": "2026-12-15",
    "excerpt": "Practical blog offering tips and strategies for managers to delegate tasks effectively and improve team productivity.",
    "minutes": 8,
    "takeaway": "Share work in small, clear steps. Set the goal, owner, due date, and check-in so the worker owns the steps while the manager keeps the result.",
    "intro": [
      "Delegating tasks means giving work to someone else. The manager still owns the result, and the other person owns the steps. Good sharing helps a team do more without wearing out one person.",
      "This guide shows why sharing work matters. It covers common bumps and easy ways to fix them. You will also get a ten-point checklist, tips for busy bosses, and tools that keep work on track."
    ],
    "sections": [
      {
        "heading": "Importance of Effective Delegation",
        "paragraphs": [
          "Good sharing frees a manager from small jobs. That time goes into planning, coaching, and big calls. It also helps team members learn new skills.",
          "When one person holds every task, work slows down. People wait for answers, and small delays turn into late dates. Sharing work keeps the team moving when one person is busy.",
          "Sharing work also builds trust. A clear task helps a team member feel useful. Good work earns more trust and harder tasks over time.",
          "A vague handoff can cause redo work and stress. A clear handoff helps the boss, the worker, and the client."
        ]
      },
      {
        "heading": "Common Challenges in Delegating Tasks",
        "paragraphs": [
          "Many bosses worry that someone else will do the job wrong. That fear is real, but it can block growth. A clear brief and a short check-in cut most of that risk.",
          "Some bosses share only tiny chores. Team members then never learn bigger work and may look for a new job. Give people a task that helps them grow in a fair way.",
          "Vague asks cause a second common problem. \"Please handle the report\" leaves the worker guessing the goal, date, and format. A short written brief ends those guesses.",
          "Another snag is a boss who takes work back at the first delay. That move teaches people to wait for a rescue. Ask what is blocking the work and help with the next step.",
          "Some teams have blurry roles. Two people may edit the same file, or no one owns a key date. A simple owner line for each task fixes that fast.",
          "Busy bosses may also forget to check in. The work sits still for days. A short note on the calendar stops that gap."
        ]
      },
      {
        "heading": "Tips for Successful Delegation",
        "paragraphs": [
          "Use this ten-point checklist for effective delegation. Each point is a quick step you can try today."
        ],
        "bullets": [
          "Pick the right task to hand off. Keep calls that only you can make. Share work that repeats and helps someone learn. Ask what result the task needs.",
          "Pick the right person. Match the task to the person's skills and goals. Check how busy they are first. Do not pile work on your best worker each time.",
          "Share the why. Say how the task helps the team or client. People care more when they see the point. Link the task to a clear goal.",
          "Describe the result. State what \"done\" looks like. Give useful facts and limits. Let the worker pick the path when it is safe.",
          "Set a due date and check-ins. Pick a clear due date. Add one or two short check-ins for long work. Put both dates on the calendar.",
          "Say what they can decide. Tell the person what they may choose alone. Name what needs your sign-off. That ends guesswork and delays.",
          "Share samples and access. Point to a past file that worked well. Make sure the person can open the tools they need. Fix access blocks before the start date.",
          "Ask for a short plan. Ask the worker for a quick plan in three lines. This takes two minutes. It catches a wrong path before hours are lost.",
          "Ask for questions early. Ask what is not clear before work starts. Check in halfway on big tasks. Stay open to small questions during the week.",
          "Check the work and give credit. Compare the result to the goal. Share clear feedback in plain words. Name the person who did the work."
        ],
        "ordered": true,
        "outro": [
          "These tips work best in writing. A short note or task card keeps the plan in one place. It also stops details from getting lost in chat.",
          "A clear handoff matters when work moves to a support team. A service like [CRM administration](https://outsourcingassistant.com/services/crm-administration) can handle routine data updates. Write the goal, owner, and due date first."
        ]
      },
      {
        "heading": "Delegation Strategies for Busy Managers",
        "paragraphs": [
          "Busy bosses need a simple plan. Start with a short weekly review. List the tasks that repeat each week and mark the ones only you must do.",
          "Use a simple rule for the rest. If someone else can do the task well enough, hand it off. \"Well enough\" means the result meets the goal, which keeps your time free.",
          "Plan the handoff before a busy week starts. Write the brief in a calm minute, then set the check-in. A little prep beats a rushed handoff on Friday.",
          "For big projects, split the work into clear parts. Give one person one result and say how the parts fit. Then hold a short meeting to line up the group.",
          "Try the no-take-back habit. When a worker asks for help, ask what they think first. Offer a hint or a tool, then let them solve the next step.",
          "Keep a short list of tasks to share later. Add a name and a target date to each one. This list finds growth chances and turns \"someday\" into a real plan.",
          "When a boss is out, the team should still know what to do. Share the owner list, key dates, and client contacts. A simple backup plan makes time off calm for all."
        ]
      },
      {
        "heading": "Tools to Support Delegation",
        "paragraphs": [
          "You do not need costly software to share work well. A shared task board can hold the basics. Each card shows the goal, owner, date, and next check-in so all can see the plan.",
          "A shared file works well for written briefs. Keep one page for each task with links to files and past samples. The worker can then read the full story without asking five people.",
          "Calendar notes help busy bosses keep their word. Add a short note before each check-in. Keep the talk short, or skip it when work is on track.",
          "Short chat notes can keep people on the same page. Ask for a one-line status at each check-in. A short note is enough for many tasks, so save long talks for real blocks.",
          "Team guides help with work you repeat. Write the steps once, then anyone can pick up the task with less training. Update the page when a better way shows up.",
          "Pick a small set of tools and use them well. Too many apps can hide the plan. Ask the team which tool they will check each day, then keep the task list there."
        ]
      },
      {
        "heading": "Conclusion and Best Practices",
        "paragraphs": [
          "Good sharing is a skill you build with practice. Start with one task this week. Write a clear brief, pick the right person, and set a short check-in so they own the steps.",
          "Then look at what went well. Ask the worker what was not clear. Change one part of your brief next time to make each handoff a bit smoother.",
          "Make sharing work a normal part of team life. Give credit when work goes well and talk about snags without blame. Over time, the team will handle more work with less stress.",
          "Keep these best practices close. Give clear goals, real power, and a simple date. Stay open to questions without taking the task back, so people grow and the team does well."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is task delegation?",
        "a": "Task delegation means giving work to someone else. You still own the result, and they own the steps."
      },
      {
        "q": "How do I start delegating tasks?",
        "a": "Start with one simple task and one person. Write a short brief and set a check-in date. Check the result against the goal."
      },
      {
        "q": "What should I never hand off?",
        "a": "Keep calls only you can make, like spending and people issues. Keep final client promises too. Share the work around those choices instead."
      },
      {
        "q": "How many tasks should I hand off at first?",
        "a": "Start with one task that repeats each week. Run it for a few weeks and check the result. Add one more task once the first one runs well."
      },
      {
        "q": "What if a worker asks for help?",
        "a": "Ask what they have tried first. Offer a hint or a useful file. Let them take the next step when it is safe."
      }
    ],
    "image": {
      "url": "/thumbnails/2026-12-15/delegating-tasks.jpg",
      "alt": "Office teammates working at computers while a colleague writes notes"
    },
    "citations": [
      {
        "name": "Harvard Business School Online. How to Delegate Effectively: 9 Tips for Managers",
        "url": "https://online.hbs.edu/blog/post/how-to-delegate-effectively",
        "note": "Accessed 2026-12-15."
      },
      {
        "name": "Asana. How to delegate effectively: 10 tips for busy managers",
        "url": "https://asana.com/resources/how-to-delegate",
        "note": "Accessed 2026-12-15."
      },
      {
        "name": "SHRM. Managers Must Delegate Effectively to Develop Employees",
        "url": "https://www.shrm.org/topics-tools/news/organizational-employee-development/managers-must-delegate-effectively-to-develop-employees",
        "note": "Accessed 2026-12-15."
      }
    ],
    "banners": [
      {
        "eyebrow": "Philippines staffing",
        "title": "Plan the first handoff",
        "body": "Share the task, tools, and due date with a clear owner. We can help shape a practical support role.",
        "href": "/contact-us",
        "label": "Contact Us"
      },
      {
        "eyebrow": "Philippines staffing",
        "title": "Hand off the next task",
        "body": "Turn a repeat task into a clear brief with a named reviewer and a simple check-in.",
        "href": "/contact-us",
        "label": "Contact Us"
      },
      {
        "eyebrow": "Philippines staffing",
        "title": "Build a clearer work lane.",
        "body": "Share the role, tools, schedule, and approval needs. We will use those details to shape a practical Philippines staffing request.",
        "href": "/contact-us",
        "label": "Contact Us"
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
