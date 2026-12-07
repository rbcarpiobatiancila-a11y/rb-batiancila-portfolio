export const PROFILE = {
  name: 'RB Batiancila',
  role: 'Full-Stack Web Developer & .NET Engineer',
  location: 'Navotas, Metro Manila, PH',
  email: 'rbcarpiobatiancila@gmail.com',
  githubUrl: 'https://github.com/rbcarpiobatiancila-a11y',
  linkedinUrl: 'https://www.linkedin.com/in/rb-batiancila/',
  resumeUrl: '/RB-Batiancila-CV.pdf',
  photoUrl: '/profile.jpg', // Optional: add public/profile.jpg if you want a portrait
  heroLead: 'I build web apps, APIs, and workflow tools that hold up under real team load.',
  heroSub:
    'Most of my day-to-day engineering lives around C# / .NET, SQL, and web front-ends—plus building automations that save the team from repetitive busywork. Currently leveling up my modern React & TypeScript craft.',
  currently: [
    'Side project: building a side app in my free time',
    'Sharpening: React, TypeScript & modern web architecture',
    'Agile: PSM I certified • facilitating sprints with UK & AU POs',
  ],
};

export const HOW_I_WORK = [
  {
    code: '01',
    title: 'Fix the bottleneck, not just the ticket',
    detail:
      'If a task takes manual steps every sprint or PR reviews keep slowing people down, I build small utilities—like sprint planners, PR checks, or repo sync helpers—so the whole team moves faster.',
  },
  {
    code: '02',
    title: 'Respect legacy and production reality',
    detail:
      'Older systems and live databases demand care. Whether hardening an older web app, tuning queries, or writing deployment notes after a rough release, stability comes before cleverness.',
  },
  {
    code: '03',
    title: 'Keep handoffs clear across time zones',
    detail:
      'Working with distributed teams and product owners goes smoother when scope, blockers, and sprint demos are direct, honest, and easy to follow.',
  },
];

export const PROJECTS = [
  {
    id: 'workflow-automations',
    name: 'Engineering & Scrum Workflow Automations',
    tag: 'HANDLED WORK • WORKFLOW & AI',
    summary:
      'Custom tools and AI skills for one-click sprint population in Azure DevOps, automated PR checks, branch syncing, and release capacity estimates.',
    note: 'Handled engineering work—source code is not in my personal repo; architecture and workflow overview only.',
    stack: ['Claude AI Skills', 'Azure DevOps', 'Git'],
    liveUrl: null,
  },
  {
    id: 'ops-and-tracking',
    name: 'Finance, Retail & GPS Tracking Systems',
    tag: 'HANDLED WORK • SYSTEMS & DATA',
    summary:
      'Web, desktop, and mobile operational apps—including finance portals, SAP API integrations, automated thermal receipt printing, and real-time GPS tracking.',
    note: 'Handled project work—not in my personal repo; focused on SQL changes, server rollouts, and user support.',
    stack: ['C# / .NET', 'SQL Server', 'APIs', 'Firebase'],
    liveUrl: null,
  },
];

export const STACK_ROWS = [
  {
    area: 'Web & UI',
    items: 'React.js, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Angular (learning)',
  },
  {
    area: '.NET & Backend',
    items: 'C#, .NET Framework, ASP.NET / MVC, Web APIs, WinForms / WPF, Entity Framework, LINQ',
  },
  {
    area: 'Data & Tooling',
    items: 'MS SQL Server, MySQL, Google Firebase, Git, SVN, Azure DevOps, Visual Studio, xUnit',
  },
  {
    area: 'Delivery & AI',
    items: 'Claude AI Skill Development, Power Automate, Scrum (PSM I), Deployment Playbooks',
  },
];

export const EXPERIENCE = [
  {
    period: 'Oct 2021 — Present',
    role: 'Full-Stack .NET Developer & Scrum Master',
    org: 'Tribal Software Philippines, Inc.',
    place: 'Remote',
    points: [
      'Build and maintain .NET web and desktop applications for schools abroad, including security hardening and optimization on older web code.',
      'Built sprint planning, PR evaluation, repo sync, and release capacity estimation automations; led SVN-to-Git transition and branch/PR standards.',
      'Facilitate sprint ceremonies and present completed work to UK and Australian product owners.',
    ],
  },
  {
    period: 'Jul 2019 — Oct 2021',
    role: 'IT Technical Consultant',
    org: 'LBC Express, Inc.',
    place: 'Hybrid',
    points: [
      'Built internal finance web portals, SAP API integrations, automated financial reports, and thermal waybill receipt printing tools.',
      'Handled SQL schema and stored procedure updates, deployments, production database maintenance, and user support.',
    ],
  },
  {
    period: '2018 — Oct 2020',
    role: 'Software Developer (GPS Patrol & Incident Tracking)',
    org: 'Batangas PNP HQ & Manila Police District HQ',
    place: 'Remote / Project',
    points: [
      'Developed mobile GPS and desktop real-time tracking and incident reporting backed by Google Firebase.',
      'Expanded rollout from Manila Police District to province-wide deployment in Batangas.',
    ],
  },
];