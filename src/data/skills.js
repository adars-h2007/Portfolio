import { projects } from './projects.js';

// Skill names match the strings used in projects[].stack so usage can be counted automatically.
export const skillGroups = [
  { id: 'frontend', label: 'Frontend', hue: 190, skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'AngularJS', 'Bootstrap', 'Tailwind CSS'] },
  { id: 'backend', label: 'Backend', hue: 270, skills: ['Java', 'Spring Boot', 'Spring Security (JWT)', 'Python'] },
  { id: 'data', label: 'Databases', hue: 320, skills: ['MySQL', 'SQLite'] },
  { id: 'tools', label: 'Tools', hue: 150, skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'Vercel'] },
];

const short = {
  HTML5: 'H5', CSS3: 'C3', JavaScript: 'JS', TypeScript: 'TS', React: 'Re', AngularJS: 'Ng', Bootstrap: 'Bs',
  'Tailwind CSS': 'Tw', Java: 'Jv', 'Spring Boot': 'Sb', 'Spring Security (JWT)': 'JWT', Python: 'Py', MySQL: 'My',
  SQLite: 'Sq', Git: 'Git', GitHub: 'Gh', 'VS Code': 'VS', Vite: 'Vi', Vercel: 'Ve',
};

export const skills = skillGroups.flatMap((g) =>
  g.skills.map((name) => ({
    name,
    group: g.id,
    hue: g.hue,
    mark: short[name] ?? name.slice(0, 2),
    // Projects on this site whose stack includes the skill.
    usedIn: projects.filter((p) => p.stack.includes(name)),
  }))
);

export const maxUsage = Math.max(...skills.map((s) => s.usedIn.length), 1);
