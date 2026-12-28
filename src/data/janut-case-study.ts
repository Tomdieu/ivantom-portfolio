export type JanutContent = {
  projectName: string;
  tagline: string;
  statusBadge: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  heroImage: string;
  role: string;
  organisation: string;
  dates: string;
  definition: string;
  definitionSecondary: string;
  overviewStats: { value: string; label: string }[];
  problemStats: { value: string; label: string; detail: string }[];
  problemNarrative: string[];
  solutionNarrative: string;
  timeline: { step: number; title: string; description: string }[];
  nodeTypes: { name: string; description: string }[];
  flowTypes: { name: string; description: string }[];
  templates: { name: string; description: string }[];
  techStack: string[];
  challenges: { title: string; description: string }[];
  features: { title: string; description: string }[];
  audience: { role: string; description: string }[];
  metrics: { goal: string; indicator: string }[];
  lessons: string[];
  language: {
    chapter: string;
    problemTitle: string;
    solutionTitle: string;
    solutionLabel: string;
    howItWorks: string;
    modelTitle: string;
    modelSubtitle: string;
    flowTypesLabel: string;
    templatesTitle: string;
    templatesSubtitle: string;
    technicalTitle: string;
    technicalSubtitle: string;
    techStackLabel: string;
    challengesLabel: string;
    featuresTitle: string;
    audienceTitle: string;
    metricsTitle: string;
    lessonsTitle: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
    visitSite: string;
    viewSource: string;
    prev: string;
    next: string;
    roleLabel: string;
    orgLabel: string;
    datesLabel: string;
    goalLabel: string;
    indicatorLabel: string;
  };
};

const languageEn: JanutContent["language"] = {
  chapter: "Chapter",
  problemTitle: "The Problem",
  solutionTitle: "The Solution — A Flow Modeler That Actually Runs",
  solutionLabel: "The core idea",
  howItWorks: "How it works",
  modelTitle: "What You Can Model",
  modelSubtitle:
    "Nine node types, four flowchart styles, and an expression language powerful enough to model real systems — from a simple approval to a parallel payment settlement.",
  flowTypesLabel: "Supported diagram styles",
  templatesTitle: "Six Ready-to-Run Architectures",
  templatesSubtitle:
    "Every simulation below is included as a starting point. Open one, step through it, then fork it into your own editable copy.",
  technicalTitle: "My Technical Contribution",
  technicalSubtitle: "Founder, Product Designer & Full-Stack Engineer",
  techStackLabel: "Technology Stack",
  challengesLabel: "Key Engineering Challenges",
  featuresTitle: "Platform Features",
  audienceTitle: "Who It Is For",
  metricsTitle: "Project Goals & Indicators",
  lessonsTitle: "Lessons Learned",
  ctaTitle: "Need to make a complex system visible?",
  ctaBody:
    "From payment flows to approval pipelines — let's model it, run it step by step, and show exactly where it breaks.",
  ctaButton: "Let's Talk",
  visitSite: "Visit Live Site →",
  viewSource: "View Source",
  prev: "Previous Project",
  next: "Next Project",
  roleLabel: "My Role",
  orgLabel: "Project",
  datesLabel: "Timeline",
  goalLabel: "Goal",
  indicatorLabel: "Indicator",
};

const languageFr: JanutContent["language"] = {
  chapter: "Chapitre",
  problemTitle: "Le Problème",
  solutionTitle: "La Solution — Un Modeleur de Flux Qui S'Exécute Vraiment",
  solutionLabel: "L'idée centrale",
  howItWorks: "Comment ça marche",
  modelTitle: "Ce Que Vous Pouvez Modéliser",
  modelSubtitle:
    "Neuf types de nœuds, quatre styles de diagrammes et un langage d'expressions assez puissant pour modéliser de vrais systèmes — d'une simple validation à un règlement de paiement en parallèle.",
  flowTypesLabel: "Styles de diagrammes pris en charge",
  templatesTitle: "Six Architectures Prêtes à l'Emploi",
  templatesSubtitle:
    "Chaque simulation ci-dessous est incluse comme point de départ. Ouvrez-la, parcourez-la pas à pas, puis dupliquez-la en votre propre copie modifiable.",
  technicalTitle: "Ma Contribution Technique",
  technicalSubtitle: "Fondateur, Designer Produit & Ingénieur Full-Stack",
  techStackLabel: "Stack Technique",
  challengesLabel: "Défis Techniques Clés",
  featuresTitle: "Fonctionnalités de la Plateforme",
  audienceTitle: "À Qui Cela S'Adresse",
  metricsTitle: "Objectifs & Indicateurs du Projet",
  lessonsTitle: "Leçons Apprises",
  ctaTitle: "Besoin de rendre un système complexe visible ?",
  ctaBody:
    "Des flux de paiement aux pipelines d'approbation — modélisons-le, exécutons-le pas à pas et montrons exactement où il casse.",
  ctaButton: "Parlons-en",
  visitSite: "Visiter le site →",
  viewSource: "Voir le code",
  prev: "Projet Précédent",
  next: "Projet Suivant",
  roleLabel: "Mon Rôle",
  orgLabel: "Projet",
  datesLabel: "Période",
  goalLabel: "Objectif",
  indicatorLabel: "Indicateur",
};

export const janutContentEn: JanutContent = {
  projectName: "Janut Simulator",
  tagline:
    "A visual flow and system logic modeler that doesn't just draw your system — it runs it. Build actors, branches, loops and ledgers on a canvas, then step through every token and watch state, balances and invariants change live.",
  statusBadge: "Live — janut-simulator.vercel.app · Active since March 2026",
  tags: [
    "Developer Tools",
    "Simulation",
    "Flowcharts",
    "Systems Design",
    "Visual Programming",
    "Web App",
  ],
  liveUrl: "https://janut-simulator.vercel.app",
  githubUrl: "https://github.com/Tomdieu/Janut-simulator",
  heroImage: "/janut.png",
  role: "Founder, Product Designer & Full-Stack Engineer",
  organisation: "Independent project — built, designed and maintained solo",
  dates: "Mar 2026 - Present",

  definition:
    "Janut Simulator is a free browser-based discrete-event simulator and flow modeler. You lay out a system as a flowchart — actors, inputs, processes, decisions, loops, parallel forks, HTTP calls and data stores — and then execute it. Each step moves a token across an edge, updates variables and ledgers, evaluates branch conditions, and checks the invariants you wrote. It is the difference between a diagram that describes a process and a model that proves how the process behaves.",
  definitionSecondary:
    "A test tells you pass or fail. Janut shows you the path. Engineers, analysts, founders and students use it to explain where a token stops, which branch actually ran, and whether the numbers still add up — all in the browser, with no backend required.",

  overviewStats: [
    { value: "9", label: "Node types" },
    { value: "4", label: "Flowchart styles" },
    { value: "6", label: "Preset architectures" },
    { value: "1080p", label: "Video capture" },
    { value: "0", label: "Backend required to run" },
    { value: "Live", label: "Share links with step bookmarks" },
  ],

  problemStats: [
    {
      value: "Draw-only",
      label: "Static flowchart tools",
      detail:
        "Tools like Lucidchart, Miro or draw.io produce a picture, but they can't tell you what happens when a branch, a loop or a parallel fork actually executes.",
    },
    {
      value: "Pass / fail",
      label: "Tests hide the path",
      detail:
        "A failing test tells you something broke, not which token took which edge, what the balance was at step 6, or where the invariant first broke.",
    },
    {
      value: "Opaque",
      label: "State changes are invisible",
      detail:
        "Payment settlements, escrow releases, refund triage, billing loops — stateful logic is argued over in tickets and spreadsheets instead of being shown.",
    },
    {
      value: "Slow",
      label: "Explaining takes hours",
      detail:
        "Teams, clients and students re-explain the same flow in meetings and docs. There was no lightweight tool that lets anyone press play and watch it happen.",
    },
  ],

  problemNarrative: [
    "Every engineer has drawn a flowchart that looked correct on a whiteboard — and then a subtle edge case proved it wrong: a loop that never terminates, a percentage split that loses a cent, a parallel debit and credit that don't settle together, or a retry branch that double-charges a customer. Static diagram tools show the shape of a process, but they never execute it. They can't tell you what the balance is after step 12, whether an invariant held on every step, or which branch was taken when a threshold was crossed.",
    "Automated tests sit at the opposite extreme. They tell you that a function passed or failed, but they hide the journey. When something goes wrong in a multi-step flow — a bank transfer, an order fulfilment, a subscription billing loop, a refund escalation — teams end up reconstructing the path by hand from logs, tickets and whiteboard sketches. Product managers, analysts and students without a test harness have it even harder: they have no way to explore a process interactively and see the numbers move.",
    "I wanted a tool that closes that gap: a canvas where you can model a real system with actors, conditions, loops, parallel paths, HTTP calls and persistent data stores — and then press play and watch the model run, step by step, with token movement, variable changes and invariants visible at every single step. Something that runs entirely in the browser, needs no backend, can be shared with a link, recorded as a video, and even generated with AI from a plain-language description.",
  ],

  solutionNarrative:
    "Janut Simulator turns a flowchart into an executable model. You build the flow on a visual canvas, give nodes rules and expressions, connect them with conditional and loop-back edges, then run the custom discrete-event engine. Tokens travel edge by edge while variables and data stores update live, branch decisions are explained, and user-written invariants pass or fail on every step. When the run is right, you share the entire model as a compressed link with an optional step bookmark, fork it into your own editable copy, export it as JSON, or record a full 1080p .webm video of the execution. It is a bridge between the whiteboard and the test suite — visual, interactive, and honest about what actually happens.",

  timeline: [
    {
      step: 1,
      title: "Start from a template or a blank canvas",
      description:
        "Open one of six ready-to-run architectures — bank transfer, order fulfilment, inventory reorder, subscription billing, refund triage or payroll run — or begin with an empty canvas and build from scratch.",
    },
    {
      step: 2,
      title: "Place nodes from the palette",
      description:
        "Drag start/end boundaries, actors, inputs/outputs, processes, decisions, loops, fork/join gates, data stores and outbound HTTP request nodes onto the canvas.",
    },
    {
      step: 3,
      title: "Declare variables and state",
      description:
        "Define typed variables (number, string, boolean, JSON object), initial values and formulas, and configure data stores with balances, records or custom fields.",
    },
    {
      step: 4,
      title: "Connect ports and add rules",
      description:
        "Draw edges between ports. Add conditions, default branches, loop-back markers and percentage splits. Give processes assignments like `balance - amount` or `fee = gross * 0.15`.",
    },
    {
      step: 5,
      title: "Write invariants and state boundaries",
      description:
        "Add pre-conditions on start nodes, post-conditions on end nodes, and run-wide invariants such as “total fee + net = input”. They are checked automatically at every step.",
    },
    {
      step: 6,
      title: "Run and step through the flow",
      description:
        "Press play or step forward/back one token at a time. Watch tokens travel the edges while the execution trace, variable chips, ledger values and invariant results update live.",
    },
    {
      step: 7,
      title: "Inspect the execution",
      description:
        "Open the execution inspector to see the branch taken, expressions evaluated, state mutations applied, parallel visits resolved, HTTP responses and any validation or runtime issues.",
    },
    {
      step: 8,
      title: "Share, fork, export and record",
      description:
        "Pack the whole model into a compressed share link with an optional step bookmark. Anyone can view and play it; only the owner can edit. Export or import JSON, record a 1080p WebM video of the run, or generate a scene with AI.",
    },
  ],

  nodeTypes: [
    {
      name: "Start / End",
      description:
        "Opens or closes a run. Carries state boundaries — pre-conditions on start, post-conditions on end.",
    },
    {
      name: "Actor",
      description:
        "Represents the person or role who initiates a step. Used with swimlanes and data-flow diagrams.",
    },
    {
      name: "Input / Output",
      description:
        "Brings data or amounts into the flow, or emits a formatted artifact such as a receipt using output templates.",
    },
    {
      name: "Process",
      description:
        "Performs work — sequential assignments update variables or store fields using the expression language.",
    },
    {
      name: "Decision",
      description:
        "Routes tokens via binary conditions, threshold tests, percentage splits or multi-way branches with AND/OR grouping.",
    },
    {
      name: "Loop",
      description:
        "Repeats a branch with a loop variable, exit condition and max-iteration guard — ideal for billing cycles and retries.",
    },
    {
      name: "Fork / Join",
      description:
        "Copies a token into parallel branches that advance together, then synchronizes and sums them back at the join.",
    },
    {
      name: "Data store",
      description:
        "Persistent state across steps — relational/document stores, in-memory, escrow, bank account, campaign or treasury.",
    },
    {
      name: "HTTP Request",
      description:
        "Makes real outbound API calls (GET/POST/PUT/PATCH/DELETE) with headers, auth, timeouts, mock mode and SSRF protection.",
    },
  ],

  flowTypes: [
    {
      name: "Process flowchart",
      description:
        "Classic step-by-step business or software logic with decisions, loops and parallel paths.",
    },
    {
      name: "Swimlane",
      description:
        "Cross-functional flows where lanes assign each node to a team, role or system owner.",
    },
    {
      name: "Data flow diagram (DFD)",
      description:
        "Shows how data moves between external actors, processes and persistent data stores.",
    },
    {
      name: "System flowchart",
      description:
        "Models architecture-level interactions — actors, services, HTTP calls and stateful stores.",
    },
  ],

  templates: [
    {
      name: "Bank transfer",
      description:
        "Fork and join: debit the sender and credit the receiver in the same step, leaving total money unchanged.",
    },
    {
      name: "Order fulfilment",
      description:
        "Deposit and balance payment tracks clear in parallel, then join into the sales ledger and receipt.",
    },
    {
      name: "Inventory reorder",
      description:
        "A stock threshold rule routes the token to raise a purchase order or log a healthy stock report.",
    },
    {
      name: "Subscription billing",
      description:
        "A loop bills a monthly subscription and accumulates an annual statement over multiple cycles.",
    },
    {
      name: "Refund triage",
      description:
        "Three-way routing across teams: auto-refund under $25, standard refund, or manager review at $100+.",
    },
    {
      name: "Payroll run",
      description:
        "A data-flow model splitting monthly gross pay into tax reserve and net pay, with payslip output.",
    },
  ],

  techStack: [
    "React 19",
    "TypeScript",
    "Vite",
    "React Router 7",
    "Tailwind CSS v4",
    "Zustand",
    "Custom Simulation Engine",
    "Expression Parser",
    "Clerk",
    "Supabase (PostgreSQL + RLS)",
    "PostHog",
    "Canvas API + MediaRecorder",
    "CompressionStream",
    "Vercel",
  ],

  challenges: [
    {
      title: "Designing a discrete-event simulation engine",
      description:
        "Built a generator-based engine that executes a scene step by step and yields a full step record for every node. It supports sequential execution, binary/threshold/percentage/multi-way branching, bounded loops with loop-back edges, and true parallel fork/join tokens that advance together and synchronize at the join — plus state boundaries and data-store persistence.",
    },
    {
      title: "A safe expression language — no eval",
      description:
        "Wrote a tokenizer and parser for arithmetic, comparisons, boolean logic, parentheses, variable references, data-store field paths, object paths like `payload.tier`, and helper functions (min, max, abs, round, floor, ceil, pow). Assignments run top-to-bottom so later expressions can reference earlier ones, and user input is never passed to eval.",
    },
    {
      title: "Live invariants and state boundaries",
      description:
        "Invariants are evaluated at each step and reported as pass/fail with the offending step highlighted. Start pre-conditions and end post-conditions act as guards. Before execution, a validator surfaces graph, expression and configuration issues so broken models fail clearly instead of misbehaving silently.",
    },
    {
      title: "Self-contained compressed share links",
      description:
        "The entire scene is JSON-serialized, deflate-compressed with the browser CompressionStream API, and encoded as URL-safe base64. Links support an optional step bookmark so a shared URL can open paused at the exact moment something interesting happens. A fallback encoder handles browsers without compression, and ownership rules keep viewers read-only.",
    },
    {
      title: "1080p video recording in the browser",
      description:
        "Built a custom canvas renderer that replays the simulation onto a 1920×1080 surface — drawing the flow, animated tokens, step HUD, variable state and invariant status — and captures it through MediaRecorder into a downloadable WebM file. No server, no screen-sharing permission, no external video library.",
    },
    {
      title: "HTTP request nodes with real safety checks",
      description:
        "Added outbound API calls to models with configurable method, URL with variable interpolation, headers, query params, body modes, auth (bearer, basic, API key via stored credential references), mock responses and timeout limits. Requests block non-HTTP schemes, embedded credentials, localhost and private network ranges, redact sensitive headers from logs, and never store secrets in the scene.",
    },
    {
      title: "AI-generated simulations with a strict schema",
      description:
        "Designed a documented JSON format plus a copyable prompt so any AI model can generate a runnable scene. The import flow extracts JSON from a model reply, validates it against the schema, dry-runs engine validation, then reports warnings before loading — making AI output safe and predictable.",
    },
    {
      title: "Auth, persistence and row-level security",
      description:
        "Integrated Clerk for optional sign-in and Supabase for saved simulations, shared links and an admin dashboard, with row-level security keyed to the Clerk user ID. Guests can build and run models entirely from browser storage; signing in unlocks cross-device saving, forking and ownership.",
    },
  ],

  features: [
    {
      title: "Visual Canvas Editor",
      description:
        "Drag-and-drop nodes, ports and edges with swimlanes, type-aware inspectors and undo/redo scene history.",
    },
    {
      title: "Step-by-Step Playback",
      description:
        "Play, pause, step forward and step back. Adjust speed and watch tokens move across edges in real time.",
    },
    {
      title: "Live Variables & Ledgers",
      description:
        "Variable chips and data-store panels update every step, showing balances, records and object values.",
    },
    {
      title: "Invariants & Boundaries",
      description:
        "Write rules that must hold across the run plus start/end conditions — evaluated automatically step by step.",
    },
    {
      title: "Execution Trace & Inspector",
      description:
        "Inspect branch choices, evaluated expressions, state mutations, parallel visits, HTTP responses and issues.",
    },
    {
      title: "HTTP Request Nodes",
      description:
        "Call real APIs from a flow with mock mode, timeouts, stored credentials, SSRF guards and response variables.",
    },
    {
      title: "Share Links with Bookmarks",
      description:
        "Compress the whole model into a URL and bookmark a specific step. Viewers can run it; only owners edit.",
    },
    {
      title: "1080p Video Export",
      description:
        "Record the full run onto a 1920×1080 canvas and download a WebM clip to share in docs, tickets or lessons.",
    },
    {
      title: "Fork & Dashboard",
      description:
        "Save simulations to your account, duplicate any public model into an editable copy and manage them from a dashboard.",
    },
    {
      title: "JSON Import / Export",
      description:
        "Download a scene as JSON, edit it by hand, or paste one back. Schema and engine validation catch errors early.",
    },
    {
      title: "AI Scene Generation",
      description:
        "Describe a process in plain language, copy the generated prompt to any AI model and import the returned JSON.",
    },
    {
      title: "Documentation & Onboarding",
      description:
        "A full user guide, tutorials for building from blank, a FAQ page and six built-in example simulations.",
    },
  ],

  audience: [
    {
      role: "Software Engineers",
      description:
        "Model payment flows, webhooks, retries and concurrency before writing code — or debug an existing flow visually.",
    },
    {
      role: "Product & Business Analysts",
      description:
        "Turn approval pipelines, refund policies and fulfilment rules into a model that runs and answers “what if?”.",
    },
    {
      role: "Founders & Stakeholders",
      description:
        "Explain how a system works with a shareable link and a recorded video instead of a static screenshot.",
    },
    {
      role: "Students & Educators",
      description:
        "Teach state machines, loops, invariants and distributed logic interactively — no setup, just a browser.",
    },
  ],

  metrics: [
    {
      goal: "Make system behavior visible",
      indicator: "Every step exposes tokens, variables, branch decisions and state mutations",
    },
    {
      goal: "Unify diagramming and execution",
      indicator: "9 node types run by a custom discrete-event engine — not just drawn",
    },
    {
      goal: "Support real-world flows",
      indicator: "6 preset architectures, 4 diagram styles, parallel fork/join, loops and HTTP nodes",
    },
    {
      goal: "Correctness on every step",
      indicator: "Invariants, pre/post conditions and static model validation report pass/fail live",
    },
    {
      goal: "Sharing with zero friction",
      indicator: "Compressed URL share links with optional step bookmarks — no backend needed to view",
    },
    {
      goal: "Explain runs asynchronously",
      indicator: "1080p WebM recording of any run generated in the browser",
    },
    {
      goal: "Lower the barrier to modeling",
      indicator: "Guest mode, 6 examples, full docs, JSON import and AI-generated scenes",
    },
    {
      goal: "Production-grade account layer",
      indicator: "Clerk auth + Supabase persistence with row-level security and fork ownership",
    },
  ],

  lessons: [
    "A diagram becomes dramatically more useful the moment it can be executed. Adding a simulation engine to familiar flowchart concepts made abstract system logic concrete for every audience — engineers, analysts and students alike.",
    "Correctness tools have to be visible, not hidden: surfacing every variable change, branch reason and invariant result at each step turned debugging into storytelling.",
    "Building the simulation engine around generator yields made play, pause, rewind, video rendering and step bookmarks all possible from a single deterministic run record.",
    "Sharing has to be instant. Compressing the full model into the URL — with an optional bookmarked step — meant anyone with a link could open the exact moment being discussed without creating an account.",
    "Designing a strict JSON schema and validating AI-generated scenes before import made the AI feature genuinely useful rather than a demo — the output is runnable and safely rejected when wrong.",
    "Safety matters even in a client-side simulator: sandboxing HTTP nodes against private networks and keeping secrets out of scenes turned a nice-to-have into something trustworthy.",
  ],

  language: languageEn,
};

export const janutContentFr: JanutContent = {
  projectName: "Janut Simulator",
  tagline:
    "Un modeleur visuel de flux et de logique système qui ne se contente pas de dessiner votre système — il l'exécute. Construisez acteurs, branches, boucles et registres sur un canevas, puis parcourez chaque jeton en observant l'état, les soldes et les invariants évoluer en direct.",
  statusBadge: "En ligne — janut-simulator.vercel.app · En développement actif depuis mars 2026",
  tags: [
    "Outils Développeur",
    "Simulation",
    "Flowcharts",
    "Conception Système",
    "Programmation Visuelle",
    "Application Web",
  ],
  liveUrl: "https://janut-simulator.vercel.app",
  githubUrl: "https://github.com/Tomdieu/Janut-simulator",
  heroImage: "/janut.png",
  role: "Fondateur, Designer Produit & Ingénieur Full-Stack",
  organisation: "Projet indépendant — conçu, développé et maintenu en solo",
  dates: "Mar 2026 - Présent",

  definition:
    "Janut Simulator est un simulateur discret et modeleur de flux gratuit qui tourne dans le navigateur. Vous décrivez un système sous forme d'organigramme — acteurs, entrées, processus, décisions, boucles, forks parallèles, appels HTTP et magasins de données — puis vous l'exécutez. Chaque étape déplace un jeton sur une arête, met à jour variables et registres, évalue les conditions de branche et vérifie les invariants que vous avez écrits. C'est la différence entre un schéma qui décrit un processus et un modèle qui prouve comment ce processus se comporte.",
  definitionSecondary:
    "Un test vous dit réussi ou échoué. Janut vous montre le chemin. Ingénieurs, analystes, fondateurs et étudiants l'utilisent pour expliquer où un jeton s'arrête, quelle branche s'est réellement exécutée et si les chiffres tombent juste — directement dans le navigateur, sans backend.",

  overviewStats: [
    { value: "9", label: "Types de nœuds" },
    { value: "4", label: "Styles de diagrammes" },
    { value: "6", label: "Architectures prédéfinies" },
    { value: "1080p", label: "Capture vidéo" },
    { value: "0", label: "Backend requis à l'exécution" },
    { value: "Live", label: "Liens de partage avec étapes" },
  ],

  problemStats: [
    {
      value: "Dessin",
      label: "Outils de diagrammes statiques",
      detail:
        "Des outils comme Lucidchart, Miro ou draw.io produisent une image, mais ils ne peuvent pas dire ce qui se passe quand une branche, une boucle ou un fork parallèle s'exécute réellement.",
    },
    {
      value: "Réussi / Échoué",
      label: "Les tests cachent le chemin",
      detail:
        "Un test en échec indique que quelque chose a cassé, pas quel jeton a pris quelle arête, quel était le solde à l'étape 6 ni où l'invariant a lâché.",
    },
    {
      value: "Opaque",
      label: "Les changements d'état sont invisibles",
      detail:
        "Règlements de paiement, libérations d'escrow, tri de remboursements, boucles de facturation — la logique à état se discute dans des tickets et des tableurs au lieu d'être montrée.",
    },
    {
      value: "Lent",
      label: "Expliquer prend des heures",
      detail:
        "Équipes, clients et étudiants réexpliquent le même flux en réunion et dans la documentation. Aucun outil léger ne permettait d'appuyer sur lecture et de voir le processus se dérouler.",
    },
  ],

  problemNarrative: [
    "Chaque ingénieur a déjà dessiné un organigramme qui semblait correct au tableau blanc — avant qu'un cas limite subtil ne prouve le contraire : une boucle qui ne se termine jamais, un partage en pourcentage qui perd un centime, un débit et un crédit parallèles qui ne se règlent pas ensemble ou une branche de retry qui facture deux fois le client. Les outils de diagrammes statiques montrent la forme d'un processus, mais ne l'exécutent jamais. Ils ne peuvent pas dire quel est le solde après l'étape 12, si un invariant a tenu à chaque étape ou quelle branche a été prise au franchissement d'un seuil.",
    "Les tests automatisés se situent à l'extrême opposé. Ils indiquent qu'une fonction a réussi ou échoué, mais cachent le parcours. Quand quelque chose déraille dans un flux multi-étapes — virement bancaire, traitement de commande, boucle de facturation, escalade de remboursement — les équipes reconstituent le chemin à la main depuis les logs, les tickets et les croquis. Les chefs de produit, analystes et étudiants sans harnais de test ont encore plus de mal : ils n'ont aucun moyen d'explorer un processus de façon interactive en voyant les chiffres bouger.",
    "Je voulais un outil qui comble ce vide : un canevas où l'on modélise un vrai système avec acteurs, conditions, boucles, chemins parallèles, appels HTTP et magasins de données persistants — puis où l'on appuie sur lecture pour voir le modèle s'exécuter, étape par étape, avec le mouvement des jetons, les changements de variables et les invariants visibles à chaque instant. Quelque chose qui tourne entièrement dans le navigateur, sans backend, partageable par lien, enregistrable en vidéo et même générable par IA à partir d'une description en langage naturel.",
  ],

  solutionNarrative:
    "Janut Simulator transforme un organigramme en modèle exécutable. Vous construisez le flux sur un canevas visuel, donnez des règles et des expressions aux nœuds, les reliez par des arêtes conditionnelles et de retour, puis lancez le moteur discret personnalisé. Les jetons parcourent les arêtes une à une tandis que variables et magasins de données se mettent à jour en direct, que les décisions de branche sont expliquées et que les invariants définis par l'utilisateur réussissent ou échouent à chaque étape. Quand le run est juste, vous partagez tout le modèle via un lien compressé avec une étape en signet, le dupliquez en copie modifiable, l'exportez en JSON ou enregistrez une vidéo .webm 1080p complète de l'exécution. C'est un pont entre le tableau blanc et la suite de tests — visuel, interactif et honnête sur ce qui se passe réellement.",

  timeline: [
    {
      step: 1,
      title: "Partir d'un modèle ou d'un canevas vide",
      description:
        "Ouvrez l'une des six architectures prêtes à l'emploi — virement, traitement de commande, réapprovisionnement, facturation, tri de remboursement ou paie — ou commencez sur un canevas vierge.",
    },
    {
      step: 2,
      title: "Placer les nœuds depuis la palette",
      description:
        "Glissez début/fin, acteurs, entrées/sorties, processus, décisions, boucles, fork/join, magasins de données et nœuds de requête HTTP sur le canevas.",
    },
    {
      step: 3,
      title: "Déclarer variables et état",
      description:
        "Définissez des variables typées (nombre, chaîne, booléen, objet JSON), leurs valeurs initiales et formules, et configurez les magasins de données (soldes, enregistrements, champs personnalisés).",
    },
    {
      step: 4,
      title: "Relier les ports et ajouter les règles",
      description:
        "Tracez les arêtes entre ports. Ajoutez conditions, branches par défaut, retours de boucle et partages en pourcentage. Affectez aux processus des expressions comme `balance - amount` ou `fee = gross * 0.15`.",
    },
    {
      step: 5,
      title: "Écrire invariants et frontières d'état",
      description:
        "Ajoutez des pré-conditions sur les nœuds de début, des post-conditions sur les nœuds de fin et des invariants globaux comme « total frais + net = entrée ». Ils sont vérifiés automatiquement à chaque étape.",
    },
    {
      step: 6,
      title: "Lancer et parcourir le flux",
      description:
        "Appuyez sur lecture ou avancez/reculer d'un jeton à la fois. Suivez les jetons sur les arêtes pendant que la trace d'exécution, les variables, les soldes et les invariants se mettent à jour en direct.",
    },
    {
      step: 7,
      title: "Inspecter l'exécution",
      description:
        "Ouvrez l'inspecteur d'exécution pour voir la branche prise, les expressions évaluées, les mutations d'état, les visites parallèles, les réponses HTTP et les problèmes éventuels.",
    },
    {
      step: 8,
      title: "Partager, dupliquer, exporter et enregistrer",
      description:
        "Compressez le modèle dans un lien de partage avec étape en signet optionnelle. Tout le monde peut le voir et le jouer ; seul le propriétaire peut l'éditer. Exportez/importez en JSON, enregistrez une vidéo WebM 1080p ou générez une scène par IA.",
    },
  ],

  nodeTypes: [
    {
      name: "Début / Fin",
      description:
        "Ouvre ou ferme un run. Porte les frontières d'état — pré-conditions au début, post-conditions à la fin.",
    },
    {
      name: "Acteur",
      description:
        "Représente la personne ou le rôle qui initie une étape. Utilisé avec les swimlanes et les diagrammes de flux de données.",
    },
    {
      name: "Entrée / Sortie",
      description:
        "Fait entrer des données ou montants dans le flux, ou émet un artefact formaté comme un reçu via des modèles de sortie.",
    },
    {
      name: "Processus",
      description:
        "Effectue un travail — des affectations séquentielles mettent à jour variables ou champs de magasin via le langage d'expressions.",
    },
    {
      name: "Décision",
      description:
        "Route les jetons par conditions binaires, seuils, partages en pourcentage ou branches multi-voies avec regroupement AND/OR.",
    },
    {
      name: "Boucle",
      description:
        "Répète une branche avec variable de boucle, condition de sortie et garde de nombre maximal d'itérations — idéal pour cycles de facturation et retries.",
    },
    {
      name: "Fork / Join",
      description:
        "Copie un jeton dans des branches parallèles qui avancent ensemble, puis les synchronise et les additionne au join.",
    },
    {
      name: "Magasin de données",
      description:
        "État persistant entre les étapes — relationnel/document, en mémoire, escrow, compte bancaire, campagne ou trésorerie.",
    },
    {
      name: "Requête HTTP",
      description:
        "Effectue de vrais appels API sortants (GET/POST/PUT/PATCH/DELETE) avec en-têtes, auth, timeouts, mode mock et protection SSRF.",
    },
  ],

  flowTypes: [
    {
      name: "Organigramme de processus",
      description:
        "Logique métier ou logicielle classique étape par étape avec décisions, boucles et chemins parallèles.",
    },
    {
      name: "Swimlane",
      description:
        "Flux transverses où chaque couloir assigne un nœud à une équipe, un rôle ou un système responsable.",
    },
    {
      name: "Diagramme de flux de données (DFD)",
      description:
        "Montre comment les données circulent entre acteurs externes, processus et magasins de données persistants.",
    },
    {
      name: "Organigramme système",
      description:
        "Modélise les interactions au niveau architecture — acteurs, services, appels HTTP et magasins à état.",
    },
  ],

  templates: [
    {
      name: "Virement bancaire",
      description:
        "Fork et join : débiter l'émetteur et créditer le destinataire dans la même étape, sans changer le total.",
    },
    {
      name: "Traitement de commande",
      description:
        "L'acompte et le solde se règlent en parallèle, puis convergent vers le registre des ventes et le reçu.",
    },
    {
      name: "Réapprovisionnement",
      description:
        "Une règle de seuil de stock route le jeton vers la création d'un bon de commande ou un rapport de stock sain.",
    },
    {
      name: "Facturation d'abonnement",
      description:
        "Une boucle facture un abonnement mensuel et cumule un relevé annuel sur plusieurs cycles.",
    },
    {
      name: "Tri des remboursements",
      description:
        "Routage tripartite : remboursement auto sous 25 $, remboursement standard ou validation manager dès 100 $.",
    },
    {
      name: "Paie",
      description:
        "Un flux de données répartit le salaire brut mensuel entre réserve fiscale et salaire net, avec bulletin de paie.",
    },
  ],

  techStack: [
    "React 19",
    "TypeScript",
    "Vite",
    "React Router 7",
    "Tailwind CSS v4",
    "Zustand",
    "Moteur de simulation sur mesure",
    "Parseur d'expressions",
    "Clerk",
    "Supabase (PostgreSQL + RLS)",
    "PostHog",
    "Canvas API + MediaRecorder",
    "CompressionStream",
    "Vercel",
  ],

  challenges: [
    {
      title: "Concevoir un moteur de simulation discret",
      description:
        "Moteur basé sur des générateurs qui exécute une scène pas à pas et produit un enregistrement complet pour chaque nœud. Il gère l'exécution séquentielle, les branches binaires/seuil/pourcentage/multi-voies, les boucles bornées avec arêtes de retour et de vrais jetons parallèles fork/join qui avancent ensemble puis se synchronisent — ainsi que les frontières d'état et la persistance des magasins.",
    },
    {
      title: "Un langage d'expressions sûr — sans eval",
      description:
        "Tokeniseur et parseur pour l'arithmétique, les comparaisons, la logique booléenne, les parenthèses, les variables, les chemins de champs de magasin, les chemins d'objets comme `payload.tier` et les fonctions min, max, abs, round, floor, ceil, pow. Les affectations s'exécutent de haut en bas et aucune entrée utilisateur ne passe par eval.",
    },
    {
      title: "Invariants en direct et frontières d'état",
      description:
        "Les invariants sont évalués à chaque étape et signalés réussis/échoués avec l'étape fautive mise en évidence. Pré-conditions de début et post-conditions de fin servent de gardes. Un validateur statique remonte les problèmes de graphe, d'expression et de configuration avant l'exécution.",
    },
    {
      title: "Liens de partage compressés autonomes",
      description:
        "La scène entière est sérialisée en JSON, compressée en deflate via l'API navigateur CompressionStream, puis encodée en base64 URL-safe. Les liens acceptent une étape en signet pour ouvrir la simulation en pause à l'instant précis d'un comportement intéressant. Un encodeur de secours couvre les navigateurs sans compression et les règles de propriété gardent les spectateurs en lecture seule.",
    },
    {
      title: "Enregistrement vidéo 1080p dans le navigateur",
      description:
        "Un moteur de rendu canvas sur mesure rejoue la simulation sur une surface 1920×1080 — flux, jetons animés, HUD d'étape, variables et invariants — puis capture via MediaRecorder dans un fichier WebM téléchargeable. Sans serveur, sans partage d'écran, sans bibliothèque vidéo externe.",
    },
    {
      title: "Nœuds HTTP avec de vraies protections",
      description:
        "Appels API sortants avec méthode, URL interpollée par variables, en-têtes, paramètres, corps, auth (bearer, basic, clé API via références de credentials), réponses mock et timeouts. Les requêtes bloquent les schémas non HTTP, identifiants embarqués, localhost et plages réseau privées, masquent les en-têtes sensibles dans les logs et ne stockent jamais de secrets dans la scène.",
    },
    {
      title: "Simulations générées par IA avec schéma strict",
      description:
        "Un format JSON documenté et un prompt copiable permettent à n'importe quel modèle IA de générer une scène exécutable. L'import extrait le JSON de la réponse, le valide contre le schéma, effectue une validation à sec du moteur puis affiche les avertissements avant chargement.",
    },
    {
      title: "Auth, persistance et sécurité au niveau lignes",
      description:
        "Clerk pour la connexion optionnelle et Supabase pour les simulations sauvegardées, liens partagés et tableau de bord admin, avec row-level security liée à l'ID Clerk. Les invités construisent et exécutent depuis le stockage navigateur ; la connexion débloque la sauvegarde multi-appareils, la duplication et la propriété.",
    },
  ],

  features: [
    {
      title: "Éditeur visuel sur canevas",
      description:
        "Nœuds, ports et arêtes en glisser-déposer, swimlanes, inspecteurs typés et historique undo/redo.",
    },
    {
      title: "Lecture pas à pas",
      description:
        "Lecture, pause, avancer et reculer. Réglez la vitesse et regardez les jetons se déplacer en temps réel.",
    },
    {
      title: "Variables & registres en direct",
      description:
        "Les puces de variables et les panneaux de magasins se mettent à jour à chaque étape : soldes, enregistrements, objets.",
    },
    {
      title: "Invariants & frontières",
      description:
        "Règles valables sur tout le run plus conditions de début/fin, évaluées automatiquement étape par étape.",
    },
    {
      title: "Trace & inspecteur d'exécution",
      description:
        "Branches prises, expressions évaluées, mutations d'état, visites parallèles, réponses HTTP et problèmes.",
    },
    {
      title: "Nœuds de requête HTTP",
      description:
        "Appelez de vraies API depuis un flux avec mode mock, timeouts, credentials stockés, gardes SSRF et variables de réponse.",
    },
    {
      title: "Liens de partage avec signets",
      description:
        "Le modèle entier compressé dans une URL avec étape en signet. Les spectateurs exécutent ; seul le propriétaire édite.",
    },
    {
      title: "Export vidéo 1080p",
      description:
        "Enregistrez le run complet sur un canevas 1920×1080 et téléchargez un clip WebM pour docs, tickets ou cours.",
    },
    {
      title: "Duplication & tableau de bord",
      description:
        "Sauvegardez vos simulations, dupliquez n'importe quel modèle public en copie modifiable et gérez-les depuis un tableau de bord.",
    },
    {
      title: "Import / export JSON",
      description:
        "Téléchargez une scène en JSON, modifiez-la à la main ou collez-la à nouveau. Le schéma et le moteur valident tôt.",
    },
    {
      title: "Génération de scène par IA",
      description:
        "Décrivez un processus en langage naturel, copiez le prompt vers n'importe quel modèle IA et importez le JSON retourné.",
    },
    {
      title: "Documentation & prise en main",
      description:
        "Guide utilisateur complet, tutoriels de création depuis zéro, FAQ et six simulations d'exemple intégrées.",
    },
  ],

  audience: [
    {
      role: "Ingénieurs logiciels",
      description:
        "Modélisez flux de paiement, webhooks, retries et concurrence avant d'écrire le code — ou déboguez un flux existant visuellement.",
    },
    {
      role: "Analystes produit & métier",
      description:
        "Transformez pipelines d'approbation, politiques de remboursement et règles de livraison en modèle exécutable qui répond au « et si ? ».",
    },
    {
      role: "Fondateurs & parties prenantes",
      description:
        "Expliquez le fonctionnement d'un système par un lien partageable et une vidéo enregistrée plutôt qu'une capture statique.",
    },
    {
      role: "Étudiants & enseignants",
      description:
        "Enseignez machines à états, boucles, invariants et logique distribuée de façon interactive — sans installation, juste un navigateur.",
    },
  ],

  metrics: [
    {
      goal: "Rendre le comportement système visible",
      indicator: "Chaque étape expose jetons, variables, décisions de branche et mutations d'état",
    },
    {
      goal: "Unifier diagramme et exécution",
      indicator: "9 types de nœuds exécutés par un moteur discret sur mesure — pas seulement dessinés",
    },
    {
      goal: "Prendre en charge de vrais flux",
      indicator: "6 architectures prédéfinies, 4 styles de diagrammes, fork/join parallèle, boucles et nœuds HTTP",
    },
    {
      goal: "Correction à chaque étape",
      indicator: "Invariants, pré/post-conditions et validation statique signalent réussite/échec en direct",
    },
    {
      goal: "Partage sans friction",
      indicator: "Liens compressés avec étape en signet — aucun backend requis pour visionner",
    },
    {
      goal: "Expliquer les runs de façon asynchrone",
      indicator: "Enregistrement WebM 1080p de n'importe quel run généré dans le navigateur",
    },
    {
      goal: "Baisser la barrière à la modélisation",
      indicator: "Mode invité, 6 exemples, documentation complète, import JSON et scènes générées par IA",
    },
    {
      goal: "Couche de comptes de niveau production",
      indicator: "Auth Clerk + persistance Supabase avec RLS et propriété des duplications",
    },
  ],

  lessons: [
    "Un diagramme devient spectaculairement plus utile dès qu'il peut être exécuté. Ajouter un moteur de simulation à des concepts d'organigramme familiers a rendu la logique système concrète pour tous les publics.",
    "Les outils de correction doivent être visibles, pas cachés : exposer chaque changement de variable, raison de branche et résultat d'invariant à chaque étape a transformé le débogage en récit.",
    "Concevoir le moteur autour de générateurs a rendu lecture, pause, retour arrière, rendu vidéo et signets d'étape possibles à partir d'un seul enregistrement déterministe du run.",
    "Le partage doit être instantané. Compresser tout le modèle dans l'URL — avec une étape en signet — permet d'ouvrir exactement le moment discuté sans créer de compte.",
    "Un schéma JSON strict et la validation des scènes générées par IA avant import rendent la fonctionnalité IA réellement utile : la sortie est exécutable et proprement rejetée si elle est fausse.",
    "La sécurité compte même dans un simulateur côté client : isoler les nœuds HTTP des réseaux privés et garder les secrets hors des scènes rend l'outil digne de confiance.",
  ],

  language: languageFr,
};
