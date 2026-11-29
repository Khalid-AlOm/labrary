import type { BriefDocument, BriefSection } from "../lib/brief";
import type { CoverAgent } from "../shelf/brief-cover-meta";

export type DemoBrief = {
  id: string;
  date: string;
  document: BriefDocument;
};

export type DemoAgent = {
  id: string;
  name: string;
  model: string | null;
  agentColor: string[];
  pictureUrl: string | null;
};

const TZ = "Asia/Amman";

// ─── Jadara University Library Agents ───────────────────────────────────────
export const MOCK_AGENTS: DemoAgent[] = [
  {
    id: "agent-library",
    name: "Library Assistant",
    model: "jadara-lib",
    agentColor: ["#3d4f7c", "#5a7a9b", "#7ec8e3"],
    pictureUrl: null,
  },
  {
    id: "agent-hci",
    name: "HCI Guide",
    model: null,
    agentColor: ["#4a90d9", "#7ec8e3"],
    pictureUrl: null,
  },
  {
    id: "agent-cs",
    name: "CS Advisor",
    model: "jadara-cs",
    agentColor: ["#2ecc71", "#27ae60"],
    pictureUrl: null,
  },
  {
    id: "agent-research",
    name: "Research Hub",
    model: null,
    agentColor: ["#9b59b6", "#8e44ad", "#d7bde2"],
    pictureUrl: null,
  },
  {
    id: "agent-it",
    name: "IT Support",
    model: "jadara-it",
    agentColor: ["#e74c3c", "#f39c12"],
    pictureUrl: null,
  },
  {
    id: "agent-academic",
    name: "Academic Advisor",
    model: null,
    agentColor: ["#1abc9c", "#16a085"],
    pictureUrl: null,
  },
];

const AGENT = {
  library: "agent-library",
  hci: "agent-hci",
  cs: "agent-cs",
  research: "agent-research",
  it: "agent-it",
  academic: "agent-academic",
} as const;

// ─── Jadara University Library Books ────────────────────────────────────────
const JADARA_BOOKS: Array<{
  id: string;
  date: string;
  title: string;
  shortTitle: string;
  tagline: string;
  sections: BriefSection[];
}> = [
  // ── 1. HCI — Chapter 1: What Is Interaction Design? (spotlight) ─────────────
  {
    id: "book-hci-human-computer-interaction",
    date: "2026-01-15",
    title: "HCI — Human Computer Interaction",
    shortTitle: "HCI",
    tagline:
      "Designing interactive products to support the way people communicate and interact in their everyday and working lives. — Preece, Sharp & Rogers (2015)",
    sections: [
      // ── Book intro ────────────────────────────────────────────────────────
      {
        id: "hci-intro",
        kind: "updates",
        title: "Chapter 1 — What Is Interaction Design?",
        items: [
          {
            id: "hci-i1",
            title: "What Is Interaction Design?",
            description:
              "\"Designing interactive products to support the way people communicate and interact in their everyday and working lives.\" — Preece, Sharp and Rogers (2015). Also: \"The design of spaces for human communication and interaction.\" — Winograd (1997).",
            app_source: "notion",
          },
          {
            id: "hci-i2",
            title: "Goals of Interaction Design",
            description:
              "Develop usable products — usability means easy to learn, effective to use and provide an enjoyable experience. Always involve users in the design process.",
            app_source: "notion",
          },
          {
            id: "hci-i3",
            title: "Which Kind of Design?",
            description:
              "10+ terms emphasise what is being designed: user interface design, software design, user-centered design, product design, web design, experience design (UX). Interaction design is the umbrella term covering all of these aspects — fundamental to all disciplines concerned with researching and designing computer-based systems for people.",
            app_source: "notion",
          },
          {
            id: "hci-i4",
            title: "HCI and Interaction Design (ID)",
            description:
              "HCI (Human-Computer Interaction) is one of the core interdisciplinary fields that practices interaction design alongside Ubiquitous Computing, Human Factors, Cognitive Engineering, Cognitive Ergonomics, Computer Supported Co-operative Work, and Information Systems.",
            app_source: "notion",
          },
        ],
      },

      // ── Relationships ─────────────────────────────────────────────────────
      {
        id: "hci-relationships",
        kind: "tasks",
        title: "Relationship Between ID, HCI & Other Fields",
        items: [
          {
            id: "hci-r1",
            title: "Academic Disciplines Contributing to ID",
            description:
              "Psychology · Social Sciences · Computing Sciences · Engineering · Ergonomics · Informatics",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-r2",
            title: "Design Practices Contributing to ID",
            description:
              "Graphic design · Product design · Artist-design · Industrial design · Film industry",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-r3",
            title: "Working in Multidisciplinary Teams",
            description:
              "Many people from different backgrounds are involved — different perspectives and ways of seeing and talking about things. Benefits: more ideas and designs generated. Disadvantages: difficult to communicate and progress designs forward.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci, AGENT.library],
          },
          {
            id: "hci-r4",
            title: "Interaction Design in Business",
            description:
              "Leading ID consultancies: Nielsen Norman Group (\"help companies enter the age of the consumer\"), Cooper (\"goal-related design\"), IDEO (\"creates products, services and environments for companies pioneering new ways to provide value\").",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-r5",
            title: "What Do ID Professionals Do?",
            description:
              "Interaction designers — design all interactive aspects of a product. Usability engineers — evaluate products using usability methods. Web designers — develop visual design of websites. Information architects — plan and structure interactive products. UX designers — do all the above plus field studies.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci, AGENT.cs],
          },
        ],
      },

      // ── User Experience ───────────────────────────────────────────────────
      {
        id: "hci-ux",
        kind: "updates",
        title: "The User Experience",
        items: [
          {
            id: "hci-ux1",
            title: "What Is User Experience?",
            description:
              "How a product behaves and is used by people in the real world — the way people feel about it and their pleasure and satisfaction when using it. \"Every product that is used by someone has a user experience: newspapers, ketchup bottles, reclining armchairs.\" (Garrett, 2010). Cannot design a user experience, only design FOR a user experience.",
            app_source: "notion",
          },
          {
            id: "hci-ux2",
            title: "Why Was the iPod UX Such a Success?",
            description:
              "Quality user experience from the start. Simple, elegant, distinct brand, pleasurable, must-have fashion item, catchy names, cool. Demonstrates that good design creates emotional and functional value.",
            app_source: "notion",
          },
          {
            id: "hci-ux3",
            title: "Bad Design Example — Elevator Controls",
            description:
              "Controls and labels on the bottom row all look the same, so it is easy to push a label by mistake instead of a control button. People do not make the same mistake for labels and buttons on the top row. Why not? (See: www.baddesigns.com)",
            app_source: "notion",
          },
        ],
      },

      // ── ID Process ────────────────────────────────────────────────────────
      {
        id: "hci-process",
        kind: "tasks",
        title: "Process & Core Characteristics of Interaction Design",
        items: [
          {
            id: "hci-p1",
            title: "The ID Process — 4 Steps",
            description:
              "1. Establishing requirements  2. Developing alternatives  3. Prototyping  4. Evaluating",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-p2",
            title: "Core Characteristics",
            description:
              "Users should be involved throughout development. Specific usability and UX goals need to be identified, clearly documented and agreed at the beginning. Iteration is needed through all core activities.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-p3",
            title: "Why Go to This Length?",
            description:
              "Helps designers: understand how to design products that fit what people want, need and desire; appreciate that one size does not fit all (teenagers ≠ grown-ups); identify incorrect assumptions about user groups (not all older people want big fonts); be aware of people's sensitivities and capabilities.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci, AGENT.academic],
          },
          {
            id: "hci-p4",
            title: "Are Cultural Differences Important?",
            description:
              "5/21/2015 versus 21/5/2015 — which should be used for international services and online forms? Why are certain products (like the iPod) universally accepted while websites are reacted to differently across cultures?",
            app_source: "notion",
            state: "open",
            suggested_agent_ids: [AGENT.hci],
          },
        ],
      },

      // ── Usability & UX Goals ──────────────────────────────────────────────
      {
        id: "hci-goals",
        kind: "updates",
        title: "Usability Goals & User Experience Goals",
        items: [
          {
            id: "hci-g1",
            title: "Accessibility",
            description:
              "Degree to which a product is usable and accessible by as many people as possible. Focus on disability: a mental or physical impairment that has an adverse effect on everyday life and is long-term.",
            app_source: "notion",
          },
          {
            id: "hci-g2",
            title: "6 Usability Goals",
            description:
              "1. Effective to use  2. Efficient to use  3. Safe to use  4. Have good utility  5. Easy to learn  6. Easy to remember how to use",
            app_source: "notion",
          },
          {
            id: "hci-g3",
            title: "User Experience Goals — Desirable Aspects",
            description:
              "Satisfying · Helpful · Fun · Enjoyable · Motivating · Provocative · Engaging · Challenging · Surprising · Pleasurable · Enhancing sociability · Rewarding · Exciting · Entertaining · Supporting creativity · Cognitively stimulating · Emotionally fulfilling",
            app_source: "notion",
          },
          {
            id: "hci-g4",
            title: "User Experience Goals — Undesirable Aspects",
            description:
              "Boring · Unpleasant · Frustrating · Making one feel guilty · Annoying · Childish · Patronizing · Making one feel stupid · Cutesy · Gimmicky",
            app_source: "notion",
          },
          {
            id: "hci-g5",
            title: "Usability vs UX Goals",
            description:
              "Selecting terms to convey feelings and emotions helps designers understand the multifaceted nature of UX. How do usability goals differ from UX goals? Are there trade-offs — e.g. can a product be both fun and safe? How easy is it to measure usability versus UX goals?",
            app_source: "notion",
          },
        ],
      },

      // ── Design Principles ─────────────────────────────────────────────────
      {
        id: "hci-principles",
        kind: "tasks",
        title: "Design Principles",
        items: [
          {
            id: "hci-dp0",
            title: "What Are Design Principles?",
            description:
              "Generalisable abstractions for thinking about different aspects of design — the do's and don'ts of interaction design. Derived from a mix of theory-based knowledge, experience and common-sense.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-dp1",
            title: "Principle 1 — Visibility",
            description:
              "Make relevant parts visible; make what has to be done obvious. Example: an elevator that requires a room card to operate but provides no visible cue — users are confused because the action is invisible. Solutions: more obvious card reader, auditory message, flashing label.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-dp2",
            title: "Principle 2 — Feedback",
            description:
              "Sending information back to the user about what has been done. Includes sound, highlighting, animation and combinations — e.g. when a screen button is clicked it provides a click sound or red highlight: \"ccclichhk\".",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-dp3",
            title: "Principle 3 — Constraints",
            description:
              "Restricting the possible actions that can be performed. Helps prevent users from selecting incorrect options. Physical objects can be designed to constrain — e.g. only one way to insert a key into a lock.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-dp4",
            title: "Principle 4 — Consistency",
            description:
              "Design interfaces to have similar operations and use similar elements for similar tasks. Example: always use Ctrl + first initial — Ctrl+C, Ctrl+S, Ctrl+O. Main benefit: consistent interfaces are easier to learn and use. Internal consistency = same within an app; External consistency = same across apps and devices.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-dp5",
            title: "When Consistency Breaks Down",
            description:
              "What if more than one command starts with the same letter? e.g. save, spelling, select, style → ctrl+S, ctrl+Sp, ctrl+shift+L. This breaks the rule and increases the learning burden, making users more error-prone. External inconsistency example: phone keypads (1-2-3 top) vs calculator keypads (7-8-9 top).",
            app_source: "notion",
            state: "open",
            suggested_agent_ids: [AGENT.hci, AGENT.cs],
          },
          {
            id: "hci-dp6",
            title: "Principle 5 — Affordances",
            description:
              "An attribute of an object that allows people to know how to use it — e.g. a mouse button invites pushing, a door handle affords pulling. Norman (1988) popularised the term. For interfaces: scrollbars afford moving up/down, icons afford clicking. Since interfaces are virtual, they are better conceptualised as 'perceived' affordances — learned conventions of arbitrary mappings between action and effect.",
            app_source: "notion",
            state: "open",
            suggested_agent_ids: [AGENT.hci],
          },
        ],
      },

      // ── What To Design ────────────────────────────────────────────────────
      {
        id: "hci-what",
        kind: "updates",
        title: "What to Design & Understanding Users",
        items: [
          {
            id: "hci-w1",
            title: "What to Design",
            description:
              "Need to take into account: who the users are, what activities are being carried out, where the interaction is taking place. Optimise interactions so they match users' activities and needs.",
            app_source: "notion",
          },
          {
            id: "hci-w2",
            title: "Understanding Users' Needs",
            description:
              "Take into account what people are good and bad at. Consider what might help people in the way they currently do things. Think through what might provide quality user experiences. Listen to what people want and get them involved. Use tried and tested user-centred methods.",
            app_source: "notion",
          },
          {
            id: "hci-w3",
            title: "Good Design Example — TiVo Remote",
            description:
              "Why is the TiVo remote so much better than standard remote controls? Peanut-shaped to fit in hand · Logical layout · Colour-coded, distinctive buttons · Easy to locate buttons. Good design is based on how everyday objects behave — easy, intuitive and a pleasure to use.",
            app_source: "notion",
          },
        ],
      },

      // ── Key Points ────────────────────────────────────────────────────────
      {
        id: "hci-keypoints",
        kind: "tasks",
        title: "Key Points Summary",
        items: [
          {
            id: "hci-k1",
            title: "Interaction design supports everyday communication",
            description:
              "Interaction design is concerned with designing interactive products to support the way people communicate and interact in their everyday and working lives.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-k2",
            title: "Quality user experience is the core goal",
            description:
              "It is concerned with how to create quality user experiences that are effective, efficient, safe, easy to learn and enjoyable.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci],
          },
          {
            id: "hci-k3",
            title: "Interdependent contextual factors matter",
            description:
              "It requires taking into account context of use, type of activities, cultural differences, and user groups — all interdependent.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci, AGENT.academic],
          },
          {
            id: "hci-k4",
            title: "Interaction design is multidisciplinary",
            description:
              "Involving many inputs from wide-reaching disciplines and fields: psychology, social sciences, computing, engineering, ergonomics, graphic design, industrial design and more.",
            app_source: "notion",
            state: "done",
            suggested_agent_ids: [AGENT.hci, AGENT.research],
          },
        ],
      },
    ],
  },

  // ── 2. Introduction to Computer Science ───────────────────────────────────
  {
    id: "book-intro-to-cs",
    date: "2026-02-01",
    title: "Introduction to Computer Science",
    shortTitle: "Intro to CS",
    tagline:
      "Foundations of computing: algorithms, data structures, and programming paradigms.",
    sections: [
      {
        id: "overview",
        kind: "updates",
        title: "Book Overview",
        items: [
          {
            id: "cs-o1",
            title: "Core Topics",
            description:
              "Algorithms, data structures, programming basics, computational thinking.",
            app_source: "notion",
          },
        ],
      },
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "cs-c1", title: "Chapter 1 — What is Computing?", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "cs-c2", title: "Chapter 2 — Algorithms & Flowcharts", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "cs-c3", title: "Chapter 3 — Programming Basics (Python)", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs, AGENT.it] },
          { id: "cs-c4", title: "Chapter 4 — Data Structures", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs] },
          { id: "cs-c5", title: "Chapter 5 — Computer Architecture", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs] },
        ],
      },
    ],
  },

  // ── 3. Database Systems ───────────────────────────────────────────────────
  {
    id: "book-database-systems",
    date: "2026-02-15",
    title: "Database Systems",
    shortTitle: "Database",
    tagline:
      "Relational models, SQL, normalization, and modern database architectures.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "db-c1", title: "Chapter 1 — Relational Model", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "db-c2", title: "Chapter 2 — SQL Fundamentals", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "db-c3", title: "Chapter 3 — Normalization (1NF–3NF)", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs, AGENT.research] },
          { id: "db-c4", title: "Chapter 4 — Transactions & Concurrency", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs] },
          { id: "db-c5", title: "Chapter 5 — NoSQL & Big Data", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.research] },
        ],
      },
    ],
  },

  // ── 4. Software Engineering ───────────────────────────────────────────────
  {
    id: "book-software-engineering",
    date: "2026-03-01",
    title: "Software Engineering",
    shortTitle: "SE",
    tagline:
      "Agile, waterfall, testing, and project management for real-world software.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "se-c1", title: "Chapter 1 — SDLC Models", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "se-c2", title: "Chapter 2 — Requirements Engineering", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.academic] },
          { id: "se-c3", title: "Chapter 3 — UML & Design Patterns", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs, AGENT.hci] },
          { id: "se-c4", title: "Chapter 4 — Testing & QA", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs] },
          { id: "se-c5", title: "Chapter 5 — Agile & Scrum", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs] },
        ],
      },
    ],
  },

  // ── 5. Computer Networks ──────────────────────────────────────────────────
  {
    id: "book-computer-networks",
    date: "2026-03-15",
    title: "Computer Networks",
    shortTitle: "Networks",
    tagline:
      "TCP/IP, OSI model, protocols, and modern networking infrastructure.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "net-c1", title: "Chapter 1 — OSI & TCP/IP Models", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.it] },
          { id: "net-c2", title: "Chapter 2 — Ethernet & LAN", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.it] },
          { id: "net-c3", title: "Chapter 3 — Routing & Switching", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it] },
          { id: "net-c4", title: "Chapter 4 — Network Security", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it, AGENT.cs] },
          { id: "net-c5", title: "Chapter 5 — Wireless & IoT", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it] },
        ],
      },
    ],
  },

  // ── 6. Artificial Intelligence ────────────────────────────────────────────
  {
    id: "book-artificial-intelligence",
    date: "2026-04-01",
    title: "Artificial Intelligence",
    shortTitle: "AI",
    tagline:
      "Search, machine learning, neural networks, and ethical AI for the modern era.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "ai-c1", title: "Chapter 1 — Intelligent Agents", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "ai-c2", title: "Chapter 2 — Search Algorithms", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs, AGENT.research] },
          { id: "ai-c3", title: "Chapter 3 — Machine Learning Basics", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.research] },
          { id: "ai-c4", title: "Chapter 4 — Neural Networks & Deep Learning", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.research] },
          { id: "ai-c5", title: "Chapter 5 — Ethics in AI", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.academic] },
        ],
      },
    ],
  },

  // ── 7. Web Development ────────────────────────────────────────────────────
  {
    id: "book-web-development",
    date: "2026-04-15",
    title: "Web Development",
    shortTitle: "Web Dev",
    tagline:
      "HTML, CSS, JavaScript, React, and full-stack modern web technologies.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "web-c1", title: "Chapter 1 — HTML5 Fundamentals", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "web-c2", title: "Chapter 2 — CSS3 & Responsive Design", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.hci] },
          { id: "web-c3", title: "Chapter 3 — JavaScript Essentials", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "web-c4", title: "Chapter 4 — React & Component-Based UI", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs, AGENT.hci] },
          { id: "web-c5", title: "Chapter 5 — Back-End with Node.js", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs] },
        ],
      },
    ],
  },

  // ── 8. Operating Systems ──────────────────────────────────────────────────
  {
    id: "book-operating-systems",
    date: "2026-05-01",
    title: "Operating Systems",
    shortTitle: "OS",
    tagline:
      "Processes, memory, file systems, and scheduling in modern operating systems.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "os-c1", title: "Chapter 1 — Process Management", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "os-c2", title: "Chapter 2 — CPU Scheduling", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.cs] },
          { id: "os-c3", title: "Chapter 3 — Memory Management", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs] },
          { id: "os-c4", title: "Chapter 4 — File Systems", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.cs, AGENT.it] },
          { id: "os-c5", title: "Chapter 5 — Linux Internals", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it] },
        ],
      },
    ],
  },

  // ── 9. Cloud Computing ────────────────────────────────────────────────────
  {
    id: "book-cloud-computing",
    date: "2026-05-15",
    title: "Cloud Computing",
    shortTitle: "Cloud",
    tagline:
      "IaaS, PaaS, SaaS — deployment models, cloud-native apps, and DevOps on AWS & Azure.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "cc-c1", title: "Chapter 1 — Cloud Service Models", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.it] },
          { id: "cc-c2", title: "Chapter 2 — Virtualization & Containers", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.it] },
          { id: "cc-c3", title: "Chapter 3 — AWS & Azure Fundamentals", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it] },
          { id: "cc-c4", title: "Chapter 4 — DevOps & CI/CD", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it, AGENT.cs] },
          { id: "cc-c5", title: "Chapter 5 — Cloud Security", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it, AGENT.research] },
        ],
      },
    ],
  },

  // ── 10. Cybersecurity ────────────────────────────────────────────────────
  {
    id: "book-cybersecurity",
    date: "2026-06-01",
    title: "Cybersecurity Fundamentals",
    shortTitle: "Cybersecurity",
    tagline:
      "Cryptography, threat modelling, ethical hacking, and secure system design.",
    sections: [
      {
        id: "chapters",
        kind: "tasks",
        title: "Chapters",
        items: [
          { id: "sec-c1", title: "Chapter 1 — Cryptography Basics", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.it] },
          { id: "sec-c2", title: "Chapter 2 — Network Security", app_source: "notion", state: "done", suggested_agent_ids: [AGENT.it] },
          { id: "sec-c3", title: "Chapter 3 — Ethical Hacking & Pen Testing", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it, AGENT.cs] },
          { id: "sec-c4", title: "Chapter 4 — Malware & Reverse Engineering", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.it] },
          { id: "sec-c5", title: "Chapter 5 — Cyber Laws & Compliance", app_source: "notion", state: "open", suggested_agent_ids: [AGENT.academic] },
        ],
      },
    ],
  },
];

// ─── Build MOCK_BRIEFS from book list ────────────────────────────────────────
export const MOCK_BRIEFS: DemoBrief[] = JADARA_BOOKS.map((book) => ({
  id: book.id,
  date: book.date,
  document: {
    schema_version: 1,
    type: "brief",
    brief_type: "daily",
    date: book.date,
    timezone: TZ,
    title: book.title,
    description: book.tagline,
    sections: book.sections,
    generation: {
      sources_checked: ["notion"],
      window_start: `${book.date}T00:00:00+03:00`,
      window_end: `${book.date}T23:59:59+03:00`,
      previous_brief_id: null,
    },
  } as BriefDocument,
}));

// ─── Type exports kept for compatibility ─────────────────────────────────────
export type DemoShelfArtifact = {
  id: string;
  filename: string;
  title: string;
  mime_type: string;
};

export type DemoShelfBrief = {
  artifact: DemoShelfArtifact;
  date: string;
};

export type DemoShelfInput = {
  briefs: DemoShelfBrief[];
  documentsByArtifactId: Record<string, BriefDocument>;
  agents: CoverAgent[];
};
