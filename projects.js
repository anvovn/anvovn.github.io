"use strict";

// SELECTED WORK — Edit project content here.
// Copy an entry to add a project. The order here sets the order in the index and menu.
// Use tab and short for the homepage showcase. Omit tab for index-only work.
// An optional headline shortens the title on the cover. The details always show the full name.
// Each string in tools becomes a separate box under the description in View project.
// Use a local image for cover, or "terrain" for the generated wireframe illustration.
// Add source to link to the project repository.
const projects = [
  // Caregiving application
  {
    name: "ElderCare Connect",
    tab: "ElderCare",
    type: "Caregiving",
    cover: "assets/eldercare.png",
    short: "Daily tasks and check-ins for older adults and their caregivers.",
    lead: "Helping caregivers take care of their elderly loved ones",
    story:
      "I worked with a team to build a shared view of daily tasks, check-ins and notifications. I developed the interfaces and helped connect them to REST APIs so caregivers could manage tasks, link accounts and see updates as the elderly completed their routines.",
    tools: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    source: "https://github.com/anvovn/app4seniors",
  },

  // Parallel computing
  {
    name: "OpenMP Fast Fourier Transform",
    tab: "OpenMP FFT",
    headline: "OpenMP FFT",
    type: "Parallel computing",
    cover: "assets/hpc.jpg",
    short: "Comparing three ways to compute a fast Fourier transform across multiple CPU cores.",
    lead: "Parallelizing various FFT algorithms",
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
    cover: "assets/chainagent.png",
    short: "A Shopify assistant that spots inventory risks and helps merchants restock.",
    lead: "A Shopify inventory agent",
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
    ],
    source: "https://github.com/anvovn/chainagent",
  },

  // More work — included in the full index, search, and navigation.
  {
    name: "Personal Website",
    type: "Web development",
    cover: "assets/portfolio.png",
    lead: "A portfolio for the projects I built and my experiences",
    story:
      "A simple portflio website on a lightweight HTML, CSS and JS stack hosted and running directly on GitHub Pages.",
    tools: ["HTML", "CSS", "JavaScript", "Web Audio API", "GitHub Pages"],
    source: "https://github.com/anvovn/anvovn.github.io",
  },
  {
    name: "Music Theory",
    type: "Education",
    cover: "assets/keys.webp",
    lead: "What should a student see after submitting an answer?",
    story:
      "I worked on the interface for a music theory practice app and coordinated the team’s work on exercises and grading.",
    tools: ["HTML", "CSS", "JavaScript", "Jira"],
  },
];
