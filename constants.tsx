
import { Service, TeamMember, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Implantología',
    description: 'Recupera la funcionalidad y estética de tu boca con los implantes dentales de última generación más seguros.',
    icon: 'fa-tooth'
  },
  {
    id: '2',
    title: 'Ortodoncia Invisible',
    description: 'Alinea tus dientes de forma discreta y cómoda con tecnología Invisalign para una sonrisa perfecta.',
    icon: 'fa-align-center'
  },
  {
    id: '3',
    title: 'Estética Dental',
    description: 'Blanqueamientos y carillas para que luzcas la sonrisa que siempre has deseado con resultados naturales.',
    icon: 'fa-sparkles'
  },
  {
    id: '4',
    title: 'Odontopediatría',
    description: 'Cuidamos la salud bucodental de los más pequeños en un ambiente cercano, divertido y sin miedos.',
    icon: 'fa-child'
  },
  {
    id: '5',
    title: 'Periodoncia',
    description: 'Tratamiento especializado para las encías, previniendo la pérdida de piezas dentales y mejorando tu salud.',
    icon: 'fa-shield-heart'
  },
  {
    id: '6',
    title: 'Endodoncia',
    description: 'Salvamos tus dientes naturales mediante técnicas avanzadas que eliminan el dolor y la infección.',
    icon: 'fa-microscope'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Dra. Elena García',
    role: 'Directora Médica',
    image: 'https://picsum.photos/seed/doc1/400/500',
    specialty: 'Especialista en Implantología y Cirugía Oral'
  },
  {
    id: '2',
    name: 'Dr. Pablo Martínez',
    role: 'Ortodoncista',
    image: 'https://picsum.photos/seed/doc2/400/500',
    specialty: 'Máster en Ortodoncia Invisible'
  },
  {
    id: '3',
    name: 'Dra. Lucía Fernández',
    role: 'Odontóloga Estética',
    image: 'https://picsum.photos/seed/doc3/400/500',
    specialty: 'Experta en Carillas y Diseño de Sonrisa'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Carlos Rodríguez',
    text: 'Increíble trato y profesionalidad. Me realicé un tratamiento de implantes y el resultado ha sido inmejorable. Sin duda, mi clínica de confianza.',
    rating: 5
  },
  {
    id: '2',
    author: 'María Sánchez',
    text: 'Llevé a mis hijos por primera vez y salieron encantados. La paciencia y el cariño de la Dra. Lucía hicieron que perdieran el miedo al dentista.',
    rating: 5
  },
  {
    id: '3',
    author: 'Jorge Ruiz',
    text: 'El tratamiento de Invisalign ha cambiado mi vida. Muy contenta con el seguimiento y las facilidades de pago que ofrecen.',
    rating: 4
  }
];

export const GALLERY_IMAGES = [
  'https://picsum.photos/seed/clinic1/600/400',
  'https://picsum.photos/seed/clinic2/600/400',
  'https://picsum.photos/seed/clinic3/600/400',
  'https://picsum.photos/seed/clinic4/600/400',
  'https://picsum.photos/seed/clinic5/600/400',
  'https://picsum.photos/seed/clinic6/600/400',
];
