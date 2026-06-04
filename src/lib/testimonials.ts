export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  rating: number;
  message: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sara Philip",
    role: "Optometry Graduate, 2024",
    avatarUrl: "https://i.pravatar.cc/150?img=47",
    rating: 5,
    message:
      "Iris Academy gave me the practical skills and confidence to start my own optical practice. The mentors are world-class.",
  },
  {
    id: "2",
    name: "Rahul S",
    role: "Vision Care Specialist",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    message:
      "The flexible learning schedule helped me upskill while working. The certification opened up new career opportunities.",
  },
  {
    id: "3",
    name: "Anjali Joseph",
    role: "Student, Diploma in Optometry",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    rating: 4,
    message:
      "Industry-relevant curriculum and supportive faculty. I love how every concept ties back to real clinical practice.",
  },
  {
    id: "4",
    name: "Mohammed M",
    role: "Optical Retail Manager",
    avatarUrl: "https://i.pravatar.cc/150?img=15",
    rating: 5,
    message:
      "The business modules transformed how I run my store. Iris Academy is more than a school — it's a launchpad.",
  },
  {
    id: "5",
    name: "Sneha John",
    role: "Clinical Optometrist",
    avatarUrl: "https://i.pravatar.cc/150?img=49",
    rating: 5,
    message:
      "From basic refraction to advanced contact lens fitting, every course is taught with deep clinical insight.",
  },
  {
    id: "6",
    name: "Arjun P",
    role: "Final Year Student",
    avatarUrl: "https://i.pravatar.cc/150?img=8",
    rating: 5,
    message:
      "The hands-on workshops and live patient demos are unmatched. I feel job-ready already.",
  },
];