import { pageUrl, type Language } from './pages';
import { projectSlugs } from '../data/projectSlugs';
import type { ImageMetadata } from 'astro';
import desktop from '../assets/cero-yuyo/cero-yuyo-desktop.png';
import mobile from '../assets/cero-yuyo/cero-yuyo-mobile.png';
import beforeAfter from '../assets/cero-yuyo/cero-yuyo-antes-despues.png';
import homeEs from '../assets/tacuara-lab/tacuara-lab-home-es.webp';
import servicesEs from '../assets/tacuara-lab/tacuara-lab-services-es.webp';
import homeEn from '../assets/tacuara-lab/tacuara-lab-home-en.webp';
import servicesEn from '../assets/tacuara-lab/tacuara-lab-services-en.webp';
import barberoDesktop from '../assets/barbero-maykol/desktop.webp';
import barberoMobile from '../assets/barbero-maykol/mobile.webp';
import barberoServices from '../assets/barbero-maykol/services.webp';

import barberoCover from '../assets/project-covers/barbero-maykol-mobile.webp';
import ceroCover from '../assets/project-covers/cero-yuyo-mobile.webp';
import tacuaraCover from '../assets/project-covers/tacuara-lab-mobile.webp';

export interface CaseStudyContent {
  slug: string;
  title: string;
  description: string;
  label: string;
  heading: string;
  cardLabel: string;
  summary: string;
  intro?: string;
  screenshots?: { src: ImageMetadata; alt: string }[];
  facts?: { label: string; text: string }[];
  buildNote?: string;
  liveSite?: string;
  showInvitation?: boolean;
  images?: { src: ImageMetadata; alt: string; caption: string; phone?: boolean }[];
  sections?: { heading: string; text?: string; items?: string[] }[];
}

export interface CaseStudy {
  content: Record<Language, CaseStudyContent>;
}

export const projects = {
  es: {
    title: 'Proyectos de diseño web en Uruguay | Tacuara Lab',
    description: 'Conocé los sitios de Barbero Maykol, Cero Yuyo y Tacuara Lab: proyectos de diseño web desde Tacuarembó, Uruguay.',
    heading: 'Proyectos',
    intro: 'Tres sitios que armé: una barbería, mi servicio de corte de pasto y este estudio.',
    link: 'Ver el caso de estudio',
    back: 'Volver a Proyectos',
    invitation: {
      heading: '¿Tu negocio es el próximo?',
      text: 'Estoy tomando mis primeros cinco proyectos con precio de lanzamiento. Antes de pagar, te muestro un boceto gratis. A cambio, te pido un testimonio y permiso para mostrar el trabajo acá.',
      button: 'Escribime por WhatsApp',
      message: 'Hola Gus, vi tus proyectos y quiero que armemos algo para mi negocio.',
    },
  },
  en: {
    title: 'Web design projects in Uruguay | Tacuara Lab',
    description: 'Explore the Barbero Maykol, Cero Yuyo and Tacuara Lab websites: web design projects from Tacuarembó, Uruguay.',
    heading: 'Projects',
    intro: 'Three sites I built: a barbershop, my lawn care service and this studio.',
    link: 'Read the case study',
    back: 'Back to Projects',
    invitation: {
      heading: 'Could your business be next?',
      text: "I'm taking my first five projects at a launch price. Before you pay, I show you a free sketch. In return, I ask for a testimonial and permission to show the work here.",
      button: 'Message me on WhatsApp',
      message: "Hi Gus, I saw your projects and I'd like to build something for my business.",
    },
  },
};

export const caseStudies: CaseStudy[] = [
  {
    content: {
      es: {
        slug: projectSlugs.ceroYuyo.es,
        title: 'Caso de estudio: Cero Yuyo | Tacuara Lab, Uruguay',
        description: 'Un sitio de una página para Cero Yuyo, mi servicio de corte de pasto en Tacuarembó, Uruguay: trabajos reales y contacto por WhatsApp.',
        label: 'Caso de estudio · Proyecto propio',
        heading: 'Cero Yuyo: un sitio para mi servicio de corte de pasto',
        cardLabel: 'Proyecto propio',
        summary: 'Un sitio de una página para mi servicio de corte de pasto en Tacuarembó.',
        intro: 'Cero Yuyo es mi servicio de corte de pasto y jardinería en la ciudad de Tacuarembó. Armé el sitio para que quien necesita el servicio entienda rápido qué hago y me escriba por WhatsApp.',
        sections: [
          { heading: 'Qué necesitaba', text: 'Quien busca a alguien para cortar el pasto quiere tres cosas: saber si voy a su zona, ver trabajos reales y pedir un presupuesto sin vueltas.' },
          { heading: 'Qué hice', items: [
            'Una sola página pensada para el celular, que es desde donde la gente la va a mirar.',
            'Un solo camino para contactarme: mandar una foto del terreno por WhatsApp y recibir el presupuesto gratis.',
            'Cuatro trabajos reales con fotos de antes y después.',
            'Una zona de servicio clara: solo la ciudad de Tacuarembó.',
          ] },
          { heading: 'Cómo está hecho', text: 'Astro y Tailwind CSS. Es un sitio estático que no necesita JavaScript en el navegador, con imágenes optimizadas y alojado en Cloudflare. En Lighthouse móvil saca 100 en rendimiento, accesibilidad y buenas prácticas.' },
          { heading: 'Lo que todavía no sé', text: 'Todavía no tengo datos de consultas ni de clientes que lleguen por el sitio, así que no te prometo resultados.' },
        ],
        images: [
          { src: desktop, alt: 'Inicio de Cero Yuyo en escritorio: servicio de corte de pasto en Tacuarembó, botón de WhatsApp y retrato con una desmalezadora.', caption: 'Versión de escritorio' },
          { src: mobile, alt: 'Inicio de Cero Yuyo en el celular: título, presupuesto gratis por WhatsApp y retrato con una desmalezadora en una columna.', caption: 'Versión en el celular', phone: true },
          { src: beforeAfter, alt: 'Sección Trabajos recientes de Cero Yuyo: fotos lado a lado de un jardín con pasto alto y del mismo jardín después del corte.', caption: 'Antes y después de trabajos reales' },
        ],
      },
      en: {
        slug: projectSlugs.ceroYuyo.en,
        title: 'Cero Yuyo case study | Tacuara Lab, Uruguay',
        description: 'A one-page site for Cero Yuyo, my lawn care service in Tacuarembó, Uruguay: real jobs and contact through WhatsApp.',
        label: 'Case study · Own project',
        heading: 'Cero Yuyo: a site for my lawn care service',
        cardLabel: 'Own project',
        summary: 'A one-page site for my lawn care service in Tacuarembó.',
        intro: 'Cero Yuyo is my lawn care and gardening service in the city of Tacuarembó. I built the site so that anyone who needs the service understands quickly what I do and can message me on WhatsApp.',
        sections: [
          { heading: 'What I needed', text: 'Someone looking for a person to cut their grass wants three things: to know if I cover their area, to see real work, and to ask for a quote without back and forth.' },
          { heading: 'What I did', items: [
            'A single page designed for phones, which is where people will look at it.',
            'One way to reach me: send a photo of the yard on WhatsApp and get a free quote.',
            'Four real jobs with before and after photos.',
            'A clear service area: only the city of Tacuarembó.',
          ] },
          { heading: "How it's built", text: "Astro and Tailwind CSS. It's a static site that needs no JavaScript in the browser, with optimized images, hosted on Cloudflare. On mobile Lighthouse it scores 100 for performance, accessibility and best practices." },
          { heading: "What I don't know yet", text: "I don't have data on inquiries or on clients coming from the site yet, so I won't promise results." },
        ],
        images: [
          { src: desktop, alt: 'Cero Yuyo desktop homepage: lawn care in Tacuarembó, a WhatsApp button and a portrait holding a brush cutter.', caption: 'Desktop version' },
          { src: mobile, alt: 'Cero Yuyo phone homepage: heading, free quote through WhatsApp and a portrait holding a brush cutter in a single column.', caption: 'Phone version', phone: true },
          { src: beforeAfter, alt: 'Cero Yuyo recent jobs section: side-by-side photos of a garden with tall grass and the same garden after mowing.', caption: 'Before and after of real jobs' },
        ],
      },
    },
  },
  {
    content: {
      es: {
        slug: projectSlugs.tacuaraLab.es,
        title: 'Caso de estudio: Tacuara Lab | Diseño web en Uruguay',
        description: 'Cómo hice el sitio de Tacuara Lab en Uruguay: español e inglés, navegación simple en el celular, precios a la vista y contacto directo por WhatsApp.',
        label: 'Caso de estudio · Proyecto propio',
        heading: 'Tacuara Lab: el sitio que estás viendo',
        cardLabel: 'Proyecto propio',
        summary: 'El sitio de mi estudio, hecho para mostrar cómo trabajo: claro, rápido y sin vueltas.',
        intro: 'Un sitio para que un negocio de Tacuarembó entienda en un minuto qué hago, cuánto cuesta y cómo escribirme.',
        screenshots: [
          { src: homeEs, alt: 'Inicio de Tacuara Lab en español en el celular: diseño web para negocios de Tacuarembó y contacto por WhatsApp.' },
          { src: servicesEs, alt: 'Servicios y precios de Tacuara Lab en español en el celular: paquete Presencia, precio de lanzamiento y lo que incluye.' },
        ],
        facts: [
          { label: 'Español e inglés', text: 'Rutas separadas para cada idioma' },
          { label: 'Celular primero', text: 'Navegación simple' },
          { label: 'Precios a la vista', text: 'Con qué incluye cada paquete' },
          { label: 'WhatsApp directo', text: 'Un toque y escribís' },
        ],
        buildNote: 'Hecho con Astro y Tailwind, alojado en Cloudflare.',
      },
      en: {
        slug: projectSlugs.tacuaraLab.en,
        title: 'Tacuara Lab case study | Web design in Uruguay',
        description: 'How I built the Tacuara Lab website in Uruguay: Spanish and English, simple mobile navigation, upfront prices and direct contact through WhatsApp.',
        label: 'Case study · Own project',
        heading: "Tacuara Lab: the site you're looking at",
        cardLabel: 'Own project',
        summary: "My studio's website, built to show how I work: clear, fast, no fluff.",
        intro: 'A site so a business in Tacuarembó can understand in one minute what I do, what it costs and how to reach me.',
        screenshots: [
          { src: homeEn, alt: 'Tacuara Lab homepage in English on a phone: web design for businesses in Tacuarembó and contact through WhatsApp.' },
          { src: servicesEn, alt: 'Tacuara Lab services and pricing in English on a phone: the Presence package, launch price and what it includes.' },
        ],
        facts: [
          { label: 'Spanish and English', text: 'Separate routes for each language' },
          { label: 'Mobile first', text: 'Simple navigation' },
          { label: 'Prices upfront', text: 'What each package includes' },
          { label: 'Direct WhatsApp', text: "One tap and you're writing" },
        ],
        buildNote: 'Built with Astro and Tailwind, hosted on Cloudflare.',
      },
    },
  },
  {
    content: {
      es: {
        slug: projectSlugs.barberoMaykol.es,
        title: 'Caso de estudio: Barbero Maykol | Tacuara Lab, Uruguay',
        description: 'Sitio de una página para una barbería en Tacuarembó: reservas por WhatsApp, HTML y Tailwind CSS, alojado en Netlify.',
        label: 'Caso de estudio',
        heading: 'Barbero Maykol',
        cardLabel: 'Caso de estudio',
        summary: 'Sitio de una página para una barbería en Tacuarembó.',
        intro: 'Barbero Maykol es una barbería de Tacuarembó. Hice un sitio de una página para que quien lo busca vea los servicios, los horarios y reserve turno por WhatsApp.',
        liveSite: 'https://barberomaykol.netlify.app/',
        showInvitation: false,
        images: [
          { src: barberoDesktop, alt: 'Inicio de Barbero Maykol en escritorio, con el botón Reservar turno por WhatsApp.', caption: 'Inicio del sitio · escritorio' },
          { src: barberoMobile, alt: 'Inicio de Barbero Maykol en el celular, con el botón Reservar turno por WhatsApp.', caption: 'Inicio del sitio · celular', phone: true },
          { src: barberoServices, alt: 'Sección Servicios del sitio de Barbero Maykol.', caption: 'Sección Servicios del sitio' },
        ],
        facts: [
          { label: 'Rendimiento', text: '98' },
          { label: 'Accesibilidad', text: '100' },
          { label: 'Buenas prácticas', text: '100' },
          { label: 'SEO', text: '100' },
        ],
        buildNote: 'PageSpeed Insights del sitio de Barbero Maykol, en móvil.',
        sections: [
          { heading: 'Qué hice', items: ['«Reservar turno» por WhatsApp como acción principal.', 'Servicios, galería, horarios y ubicación en la misma página.'] },
          { heading: 'Cómo está hecho', text: 'HTML y Tailwind CSS, alojado en Netlify.' },
          { heading: 'Con permiso del dueño', text: 'Muestro este proyecto porque el dueño me lo permitió.' },
        ],
      },
      en: {
        slug: projectSlugs.barberoMaykol.en,
        title: 'Barbero Maykol case study | Tacuara Lab, Uruguay',
        description: 'A one-page website for a barbershop in Tacuarembó: WhatsApp booking, HTML and Tailwind CSS, hosted on Netlify.',
        label: 'Case study',
        heading: 'Barbero Maykol',
        cardLabel: 'Case study',
        summary: 'One-page website for a barbershop in Tacuarembó.',
        intro: 'Barbero Maykol is a barbershop in Tacuarembó. I built a one-page site so people can see the services and hours and book through WhatsApp.',
        liveSite: 'https://barberomaykol.netlify.app/',
        showInvitation: false,
        images: [
          { src: barberoDesktop, alt: 'Barbero Maykol desktop homepage with the Reservar turno WhatsApp booking button.', caption: 'Website homepage · desktop' },
          { src: barberoMobile, alt: 'Barbero Maykol phone homepage with the Reservar turno WhatsApp booking button.', caption: 'Website homepage · phone', phone: true },
          { src: barberoServices, alt: 'Services section on the Barbero Maykol website.', caption: 'Website Services section' },
        ],
        facts: [
          { label: 'Performance', text: '98' },
          { label: 'Accessibility', text: '100' },
          { label: 'Best Practices', text: '100' },
          { label: 'SEO', text: '100' },
        ],
        buildNote: 'PageSpeed Insights for the Barbero Maykol website, on mobile.',
        sections: [
          { heading: 'What I did', items: ['Reservar turno on WhatsApp as the main action.', 'Services, gallery, opening hours and location on the same page.'] },
          { heading: "How it's built", text: 'HTML and Tailwind CSS, hosted on Netlify.' },
          { heading: "Shown with the owner's permission", text: "I'm showing this project because the owner allowed it." },
        ],
      },
    },
  },
];

export function caseStudyUrl(lang: Language, study: CaseStudy): string {
  return `${pageUrl(lang, 'projects')}${study.content[lang].slug}/`;
}

export interface ProjectCard {
  name: string;
  cover: ImageMetadata;
  href: Record<Language, string>;
  external?: boolean;
  content: Record<Language, { summary: string; alt: string }>;
}

export const projectCards: ProjectCard[] = [
  {
    name: 'Barbero Maykol',
    cover: barberoCover,
    href: { es: caseStudyUrl('es', caseStudies[2]), en: caseStudyUrl('en', caseStudies[2]) },
    content: {
      es: { summary: 'Barbería en Tacuarembó. Se reserva turno por WhatsApp y todo está en una página.', alt: 'Inicio de Barbero Maykol en el celular: nombre de la barbería y botón para reservar turno por WhatsApp.' },
      en: { summary: 'A barbershop in Tacuarembó. Customers book through WhatsApp and everything is on one page.', alt: 'Barbero Maykol mobile homepage: the barbershop name and a button to book an appointment through WhatsApp.' },
    },
  },
  {
    name: 'Cero Yuyo',
    cover: ceroCover,
    href: { es: caseStudyUrl('es', caseStudies[0]), en: caseStudyUrl('en', caseStudies[0]) },
    content: {
      es: { summary: 'Mi servicio de corte de pasto. Fotos de antes y después y presupuesto gratis por WhatsApp.', alt: 'Inicio de Cero Yuyo en el celular: corte de pasto y jardinería en Tacuarembó y presupuesto gratis por WhatsApp.' },
      en: { summary: 'My lawn care service. Before and after photos and a free quote through WhatsApp.', alt: 'Cero Yuyo mobile homepage: lawn care and gardening in Tacuarembó and a free quote through WhatsApp.' },
    },
  },
  {
    name: 'Tacuara Lab',
    cover: tacuaraCover,
    href: { es: caseStudyUrl('es', caseStudies[1]), en: caseStudyUrl('en', caseStudies[1]) },
    content: {
      es: { summary: 'Este sitio. En español e inglés, con precios a la vista y puntaje 100 en PageSpeed.', alt: 'Sitio de Tacuara Lab en el celular: caña verde y beneficios de un sitio web, con horarios, Google y diseño para celular.' },
      en: { summary: 'This site. In Spanish and English, with upfront prices and a 100 PageSpeed score.', alt: 'Tacuara Lab mobile website: green bamboo and website benefits, including business hours, Google and mobile design.' },
    },
  },
];
