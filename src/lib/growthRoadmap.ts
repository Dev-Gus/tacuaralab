import type { Language } from './pages';

type GrowthStage = 'far' | 'later' | 'soon' | 'now';

interface GrowthRoadmapContent {
  heading: string;
  rows: { stage: GrowthStage; heading: string; text: string }[];
}

export const growthRoadmap = {
  es: {
    heading: 'Lo que tu sitio hace por tu negocio',
    rows: [
      { stage: 'far', heading: 'Horarios, servicios y ubicación a la vista', text: 'Lo que tus clientes preguntan, respondido de un vistazo.' },
      { stage: 'later', heading: 'Listo para aparecer en Google', text: 'Configurado para que Google entienda tu nombre, servicio y zona.' },
      { stage: 'soon', heading: 'Se ve bien en el celular', text: 'Pensado primero para la pantalla que usan tus clientes.' },
      { stage: 'now', heading: 'Te escriben por WhatsApp con un toque', text: 'Un botón directo, en cada página.' },
    ],
  },
  en: {
    heading: 'What your site does for your business',
    rows: [
      { stage: 'far', heading: 'Hours, services and location at a glance', text: 'What customers keep asking, answered in one look.' },
      { stage: 'later', heading: 'Ready to show up on Google', text: 'Set up so Google understands your name, service and area.' },
      { stage: 'soon', heading: 'Looks good on a phone', text: 'Built for the screen your customers actually use.' },
      { stage: 'now', heading: 'They message you on WhatsApp in one tap', text: 'A direct button on every page.' },
    ],
  },
} satisfies Record<Language, GrowthRoadmapContent>;
