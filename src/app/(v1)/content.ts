// Prefix for this version's own links. Set to "/v1" once it is archived.
export const basePath = "";

export const links = [
  { label: "GitHub", href: "https://github.com/swh00tw" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/swh00tw/" },
  { label: "Bluesky", href: "https://bsky.app/profile/swh00tw.bsky.social" },
];

export const email = "a6140000@gmail.com";
export const resume = "/ShuWei_Hsu_resume.pdf";

export const projects = [
  {
    name: "RecNet",
    year: "2024",
    image: "/projects/recnet.webp",
    href: "https://recnet.io",
    source: "https://github.com/lil-lab/recnet",
    description:
      "A human-driven recommendation system for academic reading. It works like a social network that deliberately limits how much you can share, so what does get through is worth your time. I joined as a full-stack developer and designer.",
  },
  {
    name: "Neo",
    year: "2021",
    image: "/projects/neo.webp",
    href: "https://ncn.pages.dev/",
    source: "https://github.com/NTUCourse-Neo",
    description:
      "Course planning for National Taiwan University students. More than 1,500 people signed up before the team joined the university to build its official course site.",
  },
  {
    name: "DS Tutor",
    year: "2021",
    image: "/projects/dstutor.webp",
    href: "https://github.com/swh00tw/DS_Tutor",
    source: null,
    description:
      "Shows how a data structure changes with each operation. My first frontend project, in plain HTML, CSS and JavaScript.",
  },
];

export const experience = [
  {
    org: "Circle",
    role: "Software Engineer Intern",
    time: "2024",
    description:
      "Added end-to-end request tracing with Datadog, automated release notes to Slack, and replaced Babel with SWC.",
  },
  {
    org: "National Taiwan University",
    role: "Frontend Engineer, Office of Academic Affairs",
    time: "2022 – 2023",
    description:
      "Led a team of nine building the university's new course selection site, used by more than 16,000 students.",
  },
  {
    org: "WOD.co",
    role: "Software Engineer Intern",
    time: "2022",
    description:
      "Built a React Native workout app for TVs, with a phone remote for coaches. Two CrossFit gyms ran it.",
  },
];

export const education = [
  {
    org: "Cornell Tech",
    role: "M.S. in Information Systems",
    time: "2023 – 2025",
  },
  {
    org: "National Taiwan University",
    role: "B.S. in Electrical Engineering",
    time: "2018 – 2022",
  },
];
