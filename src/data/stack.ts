type Item = string | { es: string; en: string };

export const stack: { group: string; items: Item[] }[] = [
  { group: 'lenguajes', items: ['JavaScript', 'TypeScript', 'C#', 'HTML', 'CSS', 'Java', 'Python'] },
  { group: 'frameworks', items: ['Vue', 'Node.js', 'NestJS', 'Spring Boot'] },
  { group: 'datos', items: ['MySQL'] },
  { group: 'herramientas', items: ['Blender', 'Figma', 'Git', 'GitHub', 'Postman'] },
  { group: 'ia', items: ['n8n', { es: 'IA aplicada', en: 'Applied AI' }] },
  { group: 'sistemas', items: ['Windows', 'Linux'] },
  { group: 'trabajo', items: ['Scrum'] },
];

export const label = (item: Item, lang: 'es' | 'en') => (typeof item === 'string' ? item : item[lang]);
