import type { Language } from './pages';

type GrowthStage = 'far' | 'later' | 'soon' | 'now';

interface GrowthRoadmapContent {
  heading: string;
  subtitle: string;
  rows: { stage: GrowthStage; when: string; heading: string; text: string }[];
}

export const growthRoadmap = {
  es: {
    heading: 'Crecemos con tu negocio',
    subtitle: 'Empezamos por tu sitio web. Después, lo que tu negocio vaya necesitando.',
    rows: [
      { stage: 'far', when: 'Más adelante', heading: 'Software a medida', text: 'Sistemas y apps pensados para tu forma de trabajar.' },
      { stage: 'later', when: 'Luego', heading: 'Automatización', text: 'Menos tareas repetidas: avisos, planillas y respuestas.' },
      { stage: 'soon', when: 'Pronto', heading: 'Reservas y tienda online', text: 'Turnos, pedidos y cobros desde tu sitio.' },
      { stage: 'now', when: 'Hoy', heading: 'Sitio web profesional', text: 'Tu página lista para recibir clientes.' },
    ],
  },
  en: {
    heading: 'We grow with your business',
    subtitle: 'We start with your website. Then, whatever your business needs next.',
    rows: [
      { stage: 'far', when: 'Later', heading: 'Custom software', text: 'Systems and apps built around how you work.' },
      { stage: 'later', when: 'Next', heading: 'Automation', text: 'Fewer repetitive tasks: notifications, spreadsheets and replies.' },
      { stage: 'soon', when: 'Soon', heading: 'Bookings and online store', text: 'Appointments, orders and payments from your site.' },
      { stage: 'now', when: 'Today', heading: 'Professional website', text: 'Your page, ready to receive customers.' },
    ],
  },
} satisfies Record<Language, GrowthRoadmapContent>;
