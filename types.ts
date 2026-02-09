
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty: string;
}

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  rating: number;
}
