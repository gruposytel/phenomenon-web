'use client';
import { Builder } from '@builder.io/react';
import { BUILDER_API_KEY } from '../lib/builder';

// Import all components
import NavBar from './NavBar';
import Header from './Header';
import Hero from './Hero';
import BestCases from './BestCases';
import ProblemsWeSolve from './ProblemsWeSolve';
import ServicesDark from './ServicesDark';
import CasesSection from './CasesSection';
import Industries from './Industries';
import OurTeam from './OurTeam';
import WhyChooseUs from './WhyChooseUs';
import Testimonials from './Testimonials';
import Awards from './Awards';
import ContactForm from './ContactForm';
import Footer from './Footer';

// Register each section as a Builder.io custom component
Builder.registerComponent(NavBar, {
  name: 'NavBar',
  friendlyName: 'Barra de Navegación',
});

Builder.registerComponent(Header, {
  name: 'Header',
  friendlyName: 'Header / Cabecera',
});

Builder.registerComponent(Hero, {
  name: 'Hero',
  friendlyName: 'Hero / Sección Principal',
});

Builder.registerComponent(BestCases, {
  name: 'BestCases',
  friendlyName: 'Mejores Casos',
});

Builder.registerComponent(ProblemsWeSolve, {
  name: 'ProblemsWeSolve',
  friendlyName: 'Problemas que Resolvemos',
});

Builder.registerComponent(ServicesDark, {
  name: 'ServicesDark',
  friendlyName: 'Servicios (Oscuro)',
});

Builder.registerComponent(CasesSection, {
  name: 'CasesSection',
  friendlyName: 'Casos de Estudio',
});

Builder.registerComponent(Industries, {
  name: 'Industries',
  friendlyName: 'Industrias',
});

Builder.registerComponent(OurTeam, {
  name: 'OurTeam',
  friendlyName: 'Nuestro Equipo',
});

Builder.registerComponent(WhyChooseUs, {
  name: 'WhyChooseUs',
  friendlyName: 'Por Qué Elegirnos',
});

Builder.registerComponent(Testimonials, {
  name: 'Testimonials',
  friendlyName: 'Testimonios',
});

Builder.registerComponent(Awards, {
  name: 'Awards',
  friendlyName: 'Premios',
});

Builder.registerComponent(ContactForm, {
  name: 'ContactForm',
  friendlyName: 'Formulario de Contacto',
});

Builder.registerComponent(Footer, {
  name: 'Footer',
  friendlyName: 'Footer / Pie de Página',
});

// Export all components for use
export {
  NavBar, Header, Hero, BestCases, ProblemsWeSolve,
  ServicesDark, CasesSection, Industries, OurTeam,
  WhyChooseUs, Testimonials, Awards, ContactForm, Footer
};
