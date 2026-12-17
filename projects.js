"use strict";

// SELECTED WORK — Edit project content here.
// Copy an entry to add a project. The order here sets the order in the index and menu.
// Use tab and short for the homepage showcase. Omit tab for index-only work.
// An optional headline shortens the title on the cover. The details always show the full name.
// Each string in tools becomes a separate box under the description in View project.
// Use a local image for cover, or "terrain" for the generated wireframe illustration.
// Optional fields include source for the repository link and demo for an interactive example.
const projects = [
  // Caregiving application
  {
    name: "ElderCare Connect",
    tab: "ElderCare",
    type: "Caregiving",
    cover: "assets/eldercare.webp",
    short: "Daily tasks and check-ins for older adults and their caregivers.",
    lead: "How can a family keep up with a loved one’s routine from a distance?",
    story:
      "I worked with a team to build a shared view of daily tasks, check-ins and notifications. I connected the interface to REST APIs so caregivers could manage tasks, link accounts and see updates as older adults completed their routines.",
    tools: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    source: "https://github.com/anvovn/app4seniors",
  },

  // Parallel computing
  {
    name: "OpenMP Fast Fourier Transform",
    tab: "OpenMP FFT",
    headline: "OpenMP FFT",
    type: "Parallel computing",
    cover: "terrain",
    short: "Comparing three ways to compute a fast Fourier transform across multiple CPU cores.",
    lead: "How does the size of an input change which FFT algorithm runs fastest?",
    story:
      "I implemented Cooley–Tukey, split-radix and Bluestein’s algorithms in C++ and parallelized them with OpenMP. I automated benchmarks on a high-performance computing cluster, verified results with inverse transforms and exported the timings to CSV.",
    tools: ["C++", "OpenMP", "Makefile", "Bash"],
    source: "https://github.com/anvovn/OpenMP_FFT",
  },

  // Shopify inventory automation
  {
    name: "ChainAgent",
    tab: "ChainAgent",
    type: "E-commerce",
    cover: "assets/fulfillment.webp",
    short: "A Shopify assistant that spots inventory risks and helps merchants restock.",
    lead: "A store owner can see which orders need attention before a product sells out.",
    story:
      "I built a dashboard that monitors Shopify inventory and tracks incoming shipments. It uses Gemini to assess reorder risk and draft supplier emails, ElevenLabs for voice alerts and Snowflake to store inventory data.",
    tools: [
      "Next.js",
      "FastAPI",
      "React",
      "TypeScript",
      "Python",
      "Gemini",
      "ElevenLabs",
      "Snowflake",
      "Shopify",
      "Twilio",
      "SendGrid",
    ],
    source: "https://github.com/anvovn/chainagent",
  },

  // More work — included in the full index, search, and navigation.
  {
    name: "Personal Website",
    type: "Web development",
    cover: "assets/cascades.webp",
    lead: "A portfolio for the projects I build and the subjects I teach.",
    story:
      "The site pairs a visual showcase with a searchable index. The motion and ambient sound controls use browser APIs, and the static files run directly on GitHub Pages.",
    tools: ["HTML", "CSS", "JavaScript", "Canvas", "Web Audio API", "GitHub Pages"],
    source: "https://github.com/anvovn/anvovn.github.io",
  },
  {
    name: "Music Theory",
    type: "Education",
    cover: "assets/keys.webp",
    lead: "What should a student see after submitting an answer?",
    story:
      "I worked on the interface for a music theory practice app and coordinated the team’s work on exercises and grading. I built the scale explorer below as a small, interactive example for this portfolio.",
    tools: ["HTML", "CSS", "JavaScript", "Jira"],
    demo: "music",
  },
  {
    name: "Graph Paths",
    type: "Algorithms",
    cover: "terrain",
    lead: "How many routes connect two vertices, and how many of those routes are the longest?",
    story:
      "My Python solution processes a directed acyclic graph in topological order. Each vertex passes along its route count, longest distance and number of ties. The interactive example below shows the individual routes through a small graph.",
    tools: ["Python", "JavaScript", "SVG"],
    demo: "graph",
  },
];
