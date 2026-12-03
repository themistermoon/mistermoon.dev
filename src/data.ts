// Everything shown on the site lives here. Edit text, add projects, add papers.

export interface Project {
  id:          string;   // used in the URL (#/orion)
  title:       string;
  description: string;   // one line, shown on the home screen
  body:        string[]; // paragraphs shown on the project's own page
}

export interface Paper {
  id:          string;   // unique name for the paper
  title:       string;
  description: string;
  file:        string;   // PDF in /public, opens in a new tab
  project?:    string;   // project id; the paper is also listed on that project's page
}

export const ABOUT =
  "My name is Moon. I'm a Software Engineering BSc graduate from the University of Brighton. " +
  "I'm interested in low-level programming and systems such as operating systems, compilers, and programming languages. ";

export const PROJECTS: Project[] = [
  {
    id:          "orion",
    title:       "Orion",
    description: "A minimal distributed operating system inspired by Plan 9 philosophies.",
    body: [
      "A minimal x86_64 distributed operating system developed with Plan 9 design philosophies. The OS is created with C and assembly, focusing on simplicity, and network transparency rather than performance. Orion is designed to be a research artifact, exploring the implementation of Plan 9 principles in a modern operating system.",
    ],
  },
];

export const PAPERS: Paper[] = [
  {
    id:          "orion",
    title:       "Orion",
    description: "A research study into the design and implementation of Plan 9 principles within a modern operating system.",
    file:        "/Orion.pdf",
    project:     "orion",
  },
];

// Web applications. Each one is a standalone page with its own folder at the repo root
// (see README), so it shares no code or styling with the rest of the site. `path` is its URL.
export interface Application {
  id:          string;
  title:       string;
  description: string;   // one line, shown on the home screen
  path:        string;   // e.g. "/bazaar-bulletin/"
}

export const APPLICATIONS: Application[] = [
  {
    id:          "bazaar-bulletin",
    title:       "The Bazaar Bulletin",
    description: "A web application for The Bazaar, the Steam game.",
    path:        "/bazaar-bulletin/",
  },
];
