// Services, education and achievements. Add real entries to `experience` and
// `certifications` when you have them; the sections render them automatically.

export const services = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Applications',
    text: 'React frontends paired with Java and Spring Boot backends and MySQL databases, taken from architecture planning to launch.',
    icon: 'layers',
    wide: true,
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    text: 'Responsive, accessible interfaces built with React, AngularJS and modern CSS, polished down to the pixel.',
    icon: 'monitor',
  },
  {
    id: 'responsive',
    title: 'Responsive Design',
    text: 'Layouts that adapt smoothly from phones to large screens, with accessibility and performance built in from the start.',
    icon: 'phone',
  },
  {
    id: 'backend',
    title: 'APIs & Databases',
    text: 'REST APIs in Java and Spring Boot, secured with JWT and backed by MySQL, for the frontend to build on.',
    icon: 'database',
  },
  {
    id: 'desktop',
    title: 'Desktop Applications',
    text: 'Billing and printing tools for real shops, built with Python and PySide6 or Electron.',
    icon: 'desktop',
    wide: true,
  },
];

export const education = [
  {
    id: 'btech',
    period: 'Now',
    title: 'B.Tech, Computer Science and Engineering (Data Science)',
    place: 'Shivaji University, Kolhapur',
    note: 'Second year',
    current: true,
  },
  {
    id: 'diploma',
    period: '2023 \u2013 2026',
    title: 'Diploma, Computer Science and Information Technology',
    place: 'Sharad Institute of Technology, Polytechnic, Yadrav',
    note: '84.59% aggregate in the final year',
  },
  {
    id: 'ssc',
    period: '2023 \u2013 2024',
    title: 'Secondary School Certificate (SSC)',
    place: '',
    note: '81.20%',
  },
];

// Add real internships or jobs here, for example:
// { id: 'x', period: '2025', title: 'Role', place: 'Company', note: 'What you did' }
export const experience = [];

export const achievements = [
  { id: 'diploma', value: 84.59, decimals: 2, suffix: '%', label: 'Diploma aggregate', note: 'Final year, Computer Science and Information Technology' },
  { id: 'ssc', value: 81.2, decimals: 2, suffix: '%', label: 'SSC result', note: 'Secondary School Certificate, 2023\u20132024' },
];

// Add real certifications here, for example:
// { id: 'x', title: 'Course name', issuer: 'Issuer', year: '2025', url: 'https://...' }
export const certifications = [];
