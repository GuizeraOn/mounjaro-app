export interface Module {
  id: string;
  title: string;
  description: string;
  pdfUrl: string;
  category: 'core' | 'bonus';
  order: number;
}

export const modules: Module[] = [
  {
    id: 'guia-oficial',
    title: 'Guía Oficial Mounjaro Casero',
    description: 'El protocolo completo paso a paso',
    pdfUrl: 'https://drive.google.com/file/d/1tjS36iNsdt9MKp6cNo0GkKgGm220zlH1/preview',
    category: 'core',
    order: 1,
  },
  {
    id: 'plan-accion',
    title: 'Plan de Acción 30 Días',
    description: 'Tu hoja de ruta práctica',
    pdfUrl: 'https://drive.google.com/file/d/14p5oyY1C_VGziJA1ZLOn1b0J3-TY5NL6/preview',
    category: 'core',
    order: 2,
  },
  {
    id: 'manual-anti-rebote',
    title: 'Manual Anti-Rebote',
    description: 'Evita el efecto sanfona para siempre',
    pdfUrl: 'https://drive.google.com/file/d/1TGWVnDN7EBIMkaa-PIlBHufKvxyrU-ix/preview',
    category: 'core',
    order: 3,
  },
  {
    id: 'renovacion-hormonal',
    title: 'Técnica Renovación Hormonal',
    description: 'Balancea tus hormonas naturalmente',
    pdfUrl: 'https://drive.google.com/file/d/1r3w7-bsm5QqKk7IKVIwAj6ctgk8ID8s8/preview',
    category: 'bonus',
    order: 4,
  },
  {
    id: 'turbo-metabolico',
    title: 'Turbo Metabólico',
    description: 'Acelera tu energía y vitalidad',
    pdfUrl: 'https://drive.google.com/file/d/1uv6Tq8lADCHucthe6vPaRC77MkClMcsL/preview',
    category: 'bonus',
    order: 5,
  },
  {
    id: 'exterminador-antojos',
    title: 'Exterminador de Antojos',
    description: 'Termina con el hambre emocional',
    pdfUrl: 'https://drive.google.com/file/d/18fykeUJSnP9NW7NFgIBUucqQnuvIm9xH/preview',
    category: 'bonus',
    order: 6,
  },
  {
    id: 'alimentos-amor',
    title: '12 Alimentos del Amor',
    description: 'Aumenta tu libido naturalmente',
    pdfUrl: 'https://drive.google.com/file/d/1AhnUKm-OxzeNgRZnfc0IQhyzvgQd8JIL/preview',
    category: 'bonus',
    order: 7,
  },
  {
    id: 'reloj-invertido',
    title: 'El Reloj Invertido',
    description: 'Rejuvenece tu piel desde dentro',
    pdfUrl: 'https://drive.google.com/file/d/1-Xs2KcQYF4nWqyfqpK2uXV5JkdISVhdu/preview',
    category: 'bonus',
    order: 8,
  },
  {
    id: 'tes-nocturnos',
    title: '5 Tés Nocturnos',
    description: 'Mejora tu sueño y quema grasa',
    pdfUrl: 'https://drive.google.com/file/d/10OomXvG39y4PjHQwUxjVllLMaAsrgcDn/preview',
    category: 'bonus',
    order: 9,
  },
  {
    id: 'secretos-ancestrales',
    title: 'Secretos Ancestrales',
    description: 'Sabiduría de tribus saludables',
    pdfUrl: 'https://drive.google.com/file/d/1NE3zkri4aZg7sNkqZmCatIwVvqv5AXQG/preview',
    category: 'bonus',
    order: 10,
  },
];

export const getModuleById = (id: string): Module | undefined => {
  return modules.find(module => module.id === id);
};
