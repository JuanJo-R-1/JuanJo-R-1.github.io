type Goal = { es: string; en: string; estado: 'curso' | 'pendiente' | 'logrado' };
export const goals: Record<'corto' | 'medio' | 'largo', Goal[]> = {
  corto: [
    { es: 'Terminar este portafolio', en: 'Finish this portfolio', estado: 'curso' },
    { es: 'Presentar el EF SET de inglés', en: 'Take the EF SET English test', estado: 'pendiente' },
  ],
  medio: [
    { es: 'Ejemplo: una certificación de seguridad', en: 'Sample: a security certification', estado: 'pendiente' },
  ],
  largo: [
    { es: 'Ejemplo: trabajar en ciberseguridad ofensiva', en: 'Sample: work in offensive security', estado: 'pendiente' },
  ],
};
