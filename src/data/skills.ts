type Text = string | { es: string; en: string };
export const skills: { area: { es: string; en: string }; items: { name: Text; nivel: 1 | 2 | 3 }[] }[] = [
  { area: { es: 'Frontend', en: 'Frontend' }, items: [
    { name: 'HTML', nivel: 3 }, { name: 'CSS', nivel: 3 }, { name: 'JavaScript', nivel: 2 },
    { name: 'TypeScript', nivel: 2 }, { name: 'Vue', nivel: 2 }, { name: 'Figma', nivel: 2 },
  ] },
  { area: { es: 'Backend', en: 'Backend' }, items: [
    { name: 'Node.js', nivel: 2 }, { name: 'Java', nivel: 2 }, { name: 'Spring Boot', nivel: 2 },
    { name: 'C#', nivel: 1 }, { name: 'Python', nivel: 2 }, { name: 'MySQL', nivel: 2 },
  ] },
  { area: { es: 'Ciberseguridad', en: 'Cybersecurity' }, items: [
    { name: 'Linux', nivel: 2 }, { name: { es: 'Redes', en: 'Networking' }, nivel: 1 },
    { name: { es: 'Hacking ético', en: 'Ethical hacking' }, nivel: 1 },
  ] },
  { area: { es: 'Herramientas', en: 'Tools' }, items: [
    { name: 'Git', nivel: 2 }, { name: 'GitHub', nivel: 2 }, { name: 'Postman', nivel: 2 }, { name: 'n8n', nivel: 3 },
  ] },
  { area: { es: 'Extras', en: 'Extras' }, items: [
    { name: 'Blender', nivel: 1 }, { name: 'Scrum', nivel: 2 }, { name: { es: 'IA aplicada', en: 'Applied AI' }, nivel: 2 },
  ] },
];
export const txt = (v: Text, lang: 'es' | 'en') => (typeof v === 'string' ? v : v[lang]);
