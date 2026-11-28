export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Rohit",
    role: "Store Partner",
    company: "Cashify",
    quote:
      "Our Instagram went from inactive to our biggest lead source in under four months. The team actually understands strategy, not just posting.",
    avatar: "R",
  },
  {
    name: "Rajesh Soni",
    role: "Founder",
    company: "Soni Properties",
    quote:
      "The rebrand and the reels they produced completely changed how customers perceive us. Bookings are up and it finally feels premium.",
    avatar: "R",
  },
  {
    name: "Mohan Gobole",
    role: "Founder",
    company: "Tattva Saarthi",
    quote:
      "Clear monthly reporting, a dedicated manager who responds fast, and real growth numbers. Exactly what a small business needs from an agency.",
    avatar: "M",
  },
];
