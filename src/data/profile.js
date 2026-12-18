// Single source of truth for personal details. Edit here; the whole site updates.
export const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Adarsh Patil',
  initials: 'AP',
  title: 'Full Stack Web Developer',
  // Phrases shown in the hero typing line (all are accurate to the work shown on the site).
  roles: ['Full Stack Web Developer', 'React + Spring Boot builder', 'Frontend engineer', 'B.Tech student'],
  tagline:
    'I build purposeful digital experiences: elegant, responsive interfaces on the front and dependable Java, Spring Boot and MySQL services behind them.',
  location: 'Yalgud, Kolhapur, India',
  status: 'Based in Kolhapur, India',
  email: 'adarshpatil6650@gmail.com',
  github: 'https://github.com/adars-h2007',
  linkedin: 'https://www.linkedin.com/in/adarsh-patil-587a65319/',
  siteUrl: 'https://portfolio-hazel-nine-27.vercel.app',
  resume: `${base}Adarsh_Patil_CV.pdf`,
  languages: ['Marathi', 'Hindi', 'English'],
  about: [
    'Hi! I\u2019m Adarsh Patil, a full stack web developer who loves building products that are both technically sound and visually compelling. I enjoy the full journey, from architecture planning to pixel-perfect UI.',
    'I build interactive interfaces with React and AngularJS, styled with HTML, CSS, Bootstrap and Tailwind, and I pair them with Java, Spring Boot and MySQL backends. I also build desktop tools with Python.',
    'I believe great software is invisible: it just works beautifully. I hold myself to high standards of code quality, performance and user experience in everything I build.',
  ],
  focus: 'Clean code, scalable architecture & great UX',
  studying: {
    degree: 'B.Tech, Computer Science and Engineering (Data Science)',
    detail: 'Second year \u00b7 Shivaji University, Kolhapur',
  },
};
