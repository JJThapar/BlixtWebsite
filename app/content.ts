// ─────────────────────────────────────────────────────────────
// ALL SITE CONTENT LIVES HERE.
// Swap these placeholders for your own text, links and images.
// Image fields: leave as "" to show a placeholder block, or set a
// path like "/images/team.jpg" (put the file in /public/images).
// ─────────────────────────────────────────────────────────────

export type ShapeKind = "seal" | "flower" | "star8" | "clover";
export type Tone = "lavender" | "orange" | "lime" | "green" | "salmon" | "teal";

export const brand = {
  name: "Your Brand",
  // Short wordmark used in the header / footer (keep it short, ~6-9 letters)
  wordmark: "YOURBRAND",
  phone: "+1 555 010 2030",
  year: 2026,
};

export const nav = {
  links: [
    {
      label: "Services",
      href: "#services",
      sub: {
        lead: "Four services, one",
        leadAccent: "team",
        allLabel: "All services",
        items: [
          { label: "Service One", desc: "Short benefit statement", shape: "seal", tone: "lavender" },
          { label: "Service Two", desc: "Short benefit statement", shape: "flower", tone: "orange" },
          { label: "Service Three", desc: "Short benefit statement", shape: "star8", tone: "lime" },
          { label: "Service Four", desc: "Short benefit statement", shape: "clover", tone: "green" },
        ],
      },
    },
    {
      label: "Work",
      href: "#work",
      sub: {
        lead: "Different industries, same",
        leadAccent: "care",
        allLabel: "All projects",
        items: [
          { label: "Industry category one" },
          { label: "Industry category two" },
          { label: "Industry category three" },
          { label: "Industry category four" },
        ],
      },
    },
    {
      label: "About",
      href: "#about",
      sub: {
        lead: "This is",
        leadAccent: "us",
        allLabel: "Discover the team",
        items: [
          { label: "Who we are", desc: "Our team, our values, our places" },
          { label: "Commitments", desc: "A responsible way of working" },
          { label: "Product name", desc: "A short line about your in-house tool" },
          { label: "Resources", desc: "Our toolbox" },
        ],
      },
    },
    { label: "News", href: "#news" },
  ],
  cta: { label: "Contact us", href: "#contact" },
};

// Five locations used by the clocks (hero, offices, footer).
// tz must be a valid IANA time zone name.
export const locations = [
  { name: "New York", code: "NYC", tz: "America/New_York", address: ["123 Example Street", "New York, NY 10001"], image: "" },
  { name: "London", code: "LDN", tz: "Europe/London", address: ["45 Placeholder Road", "London EC1A 1AA"], image: "" },
  { name: "Paris", code: "PAR", tz: "Europe/Paris", address: ["8 Rue de l'Exemple", "75001 Paris"], image: "" },
  { name: "Dubai", code: "DXB", tz: "Asia/Dubai", address: ["Remote team"], image: "" },
  { name: "Tokyo", code: "TYO", tz: "Asia/Tokyo", address: ["1-2-3 Sample District", "Tokyo 100-0001"], image: "" },
];

export const hero = {
  lead: "Your one-line positioning statement",
  // Big headline: line 1 is split around the animated card
  line1Left: "Bold",
  line1Right: "and",
  line2: "Creative", // rendered in the decorative font
  video: "", // e.g. "/video/showreel.mp4"
  manifesto: [
    // Words in { accent: true } use the decorative font
    { t: "Your Brand helps" },
    { t: "ambitious projects" },
    { t: "grow in" },
    { t: "your market", accent: true },
    { t: "and beyond, with" },
    { t: "work that is" },
    { t: "thoughtful,", accent: true },
    { t: "honest", accent: true },
    { t: "and" },
    { t: "inventive.", accent: true },
  ],
};

export const about = {
  title: "We believe in work that makes",
  titleAccent: "sense",
  lead: "Founded in 2012, Your Brand is a team working across several cities and time zones, for clients of every size.",
  body: "Curious, careful and committed, we do more than just work for you. We look after your projects, your deadlines and your brand, whatever happens.",
  link: { label: "Discover the team", href: "#about" },
  stats: [
    { n: 300, plus: true, label: "Projects delivered" },
    { n: 14, plus: true, label: "Years in business" },
    { n: 2, plus: false, label: "Continents" },
    { n: 15, plus: true, label: "Team members" },
  ],
  // Photo strip: ratio = width / height
  photos: [
    { ratio: 800 / 450, image: "", label: "Team photo" },
    { ratio: 600 / 800, image: "", label: "Portrait photo" },
    { ratio: 1324 / 1200, image: "", label: "Team photo" },
    { ratio: 800 / 788, image: "", label: "Office photo" },
    { ratio: 800 / 450, image: "", label: "Detail photo" },
    { ratio: 600 / 800, image: "", label: "Portrait photo" },
  ],
};

export const services = {
  title: "Our",
  titleAccent: "services",
  items: [
    {
      title: "Service One",
      shape: "seal" as ShapeKind,
      tone: "lime" as Tone,
      tags: ["Audit", "Strategy", "Media plan", "Brand platform"],
      link: "Explore this service",
      projects: [
        { place: "Location", name: "Project name A", image: "" },
        { place: "Location", name: "Project name B", image: "" },
        { place: "Location", name: "Project name C", image: "" },
      ],
    },
    {
      title: "Service Two",
      shape: "flower" as ShapeKind,
      tone: "salmon" as Tone,
      tags: ["Visual identity", "Art direction", "Print", "Packaging"],
      link: "Explore this service",
      projects: [
        { place: "Location", name: "Project name D", image: "" },
        { place: "Location", name: "Project name E", image: "" },
        { place: "Location", name: "Project name F", image: "" },
      ],
    },
    {
      title: "Service Three",
      shape: "clover" as ShapeKind,
      tone: "green" as Tone,
      tags: ["Websites", "Web apps", "Automation", "AI"],
      link: "Explore this service",
      projects: [
        { place: "Location", name: "Project name G", image: "" },
        { place: "Location", name: "Project name H", image: "" },
        { place: "Location", name: "Project name I", image: "" },
      ],
    },
    {
      title: "Service Four",
      shape: "star8" as ShapeKind,
      tone: "lavender" as Tone,
      tags: ["Campaigns", "Social media", "Events", "Video"],
      link: "Explore this service",
      projects: [
        { place: "Location", name: "Project name J", image: "" },
        { place: "Location", name: "Project name K", image: "" },
        { place: "Location", name: "Project name L", image: "" },
      ],
    },
  ],
};

export const work = {
  title: ["They trusted", "us with"],
  titleAccent: "their project",
  intro: "Since 2012, more than 100 organisations have worked with us at home and abroad.",
  allLink: "See all our work",
  projects: [
    { client: "Client name", tags: [["Visual identity", ""], ["Region", "dot"], ["Service Two", "flower"]], desc: "One or two sentences describing the challenge and what you delivered for this client.", image: "" },
    { client: "Client name", tags: [["Full campaign", ""], ["Region", "dot"], ["Service One", "seal"]], desc: "One or two sentences describing the challenge and what you delivered for this client.", image: "" },
    { client: "Client name", tags: [["Website", ""], ["Region", "dot"], ["Service Three", "clover"]], desc: "One or two sentences describing the challenge and what you delivered for this client.", image: "" },
    { client: "Client name", tags: [["Campaign", ""], ["Region", "dot"], ["Service Four", "star8"]], desc: "One or two sentences describing the challenge and what you delivered for this client.", image: "" },
    { client: "Client name", tags: [["Branding", ""], ["Region", "dot"], ["Service Two", "flower"]], desc: "One or two sentences describing the challenge and what you delivered for this client.", image: "" },
  ] as { client: string; tags: [string, string][]; desc: string; image: string }[],
  endTitle: "Your project",
  endText: "could be next.",
};

export const testimonials = {
  title: "More than 100 clients",
  titleRest: "put their",
  titleAccent: "trust",
  items: Array.from({ length: 6 }, (_, i) => ({
    kind: i === 0 ? "Video testimonial · 1 min 35" : "Testimonial",
    quoteBefore:
      "The choice felt natural, because the team already worked with other companies in our group. Their input during the discussions and the shaping of the project mattered a lot to us: we wanted",
    quoteAccent: "a partner who really helps",
    quoteAfter:
      ", not just one that delivers. That was important to us, and so was the quality of the exchanges with the team.",
    name: `Client Name ${i + 1}`,
    role: "Job title",
    org: "Company name",
    image: "",
  })),
  logos: Array.from({ length: 12 }, (_, i) => `Client ${i + 1}`),
};

export const offices = {
  titleBefore: "In",
  titleAccent: "your",
  titleAfter: "city, on your time",
  intro: "Our offices are not our borders: we work with businesses wherever they are, near or far.",
  label: "Our offices",
};

export const news = {
  title: "Trends and",
  titleAccent: "insights",
  allLink: "See all articles",
  posts: [
    { mins: 4, date: "Nov 24, 2026", title: "Article title placeholder that runs onto two or three lines of text", image: "" },
    { mins: 4, date: "Nov 24, 2026", title: "Another article title placeholder: a question for readers?", image: "" },
    { mins: 2, date: "Nov 23, 2026", title: "A third article headline that is long enough to be cut off with an ellipsis", image: "" },
    { mins: 2, date: "Nov 18, 2026", title: "A fourth article title that fits on two lines.", image: "" },
    { mins: 3, date: "Nov 12, 2026", title: "Fifth article title placeholder for the carousel", image: "" },
    { mins: 5, date: "Nov 03, 2026", title: "Sixth article title placeholder for the carousel", image: "" },
    { mins: 3, date: "Oct 28, 2026", title: "Seventh article title placeholder for the carousel", image: "" },
    { mins: 6, date: "Oct 15, 2026", title: "Eighth article title placeholder for the carousel", image: "" },
  ],
};

export const faq = {
  title: "Got any",
  titleAccent: "questions",
  intro: "Answers to the questions people ask us most often.",
  link: "Contact us",
  items: [
    "What kinds of projects do you take on?",
    "Do you work with public bodies and non-profits?",
    "Do you work outside your home region?",
    "What does a typical project look like?",
    "Do you specialise in a particular industry?",
    "What are your sustainability commitments?",
    "What makes you different from other agencies?",
  ].map((q) => ({
    q,
    a: "A short, helpful answer to this question goes here. Two or three sentences is usually enough to reassure the reader and point them to the next step.",
  })),
};

export const cta = {
  line1: "We've got it",
  accent: "in our gut",
  line3: "just like you",
  side: "A project, a question? The team answers Monday to Friday.",
  button: "Contact us",
};

export const footer = {
  groupLabel: "The group",
  group: [
    { name: "YOURBRAND", badge: "", kind: "Communication", text: "Your main company: a one-sentence description of what it does and for whom.", link: "Main company" },
    { name: "YOURBRAND", badge: "AI", kind: "AI", text: "A sister company or product line: a one-sentence description of what it offers.", link: "Sister company" },
    { name: "PARTNER", badge: "", kind: "Growth", text: "A partner or third brand: a one-sentence description of how it helps clients grow.", link: "Partner brand" },
  ],
  cols: {
    services: "Services",
    company: { title: "Company", links: ["Who we are", "Commitments", "Careers", "Work", "News", "Resources", "Glossary"] },
    places: "Locations",
    contact: { title: "Get in touch", links: ["Contact us", "LinkedIn", "Instagram"] },
  },
  legal: ["Legal notice", "Privacy policy", "Terms", "Cookie settings"],
  language: "Français",
};
