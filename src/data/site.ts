export type Product = {
  name: string;
  icon: string;
  real: number;
  offer: number;
  badge: string;
  description?: string;
  features?: string[];
  reviews: string;
  rating: number;
};

export const products: Product[] = [
  {
    name: "Insta Tool",
    icon: "📱",
    real: 150,
    offer: 100,
    badge: "🔥 SALE",
    description: "Grow and manage your Instagram presence with automated workflows.",
    reviews: "45+ reviews",
    rating: 4.9,
  },
  {
    name: "Snapchat Tool",
    icon: "👻",
    real: 150,
    offer: 100,
    badge: "🔥 SALE",
    description: "Audience growth and automation suite built for Snapchat creators.",
    reviews: "38+ reviews",
    rating: 4.8,
  },
  {
    name: "Gallery Tool",
    icon: "🖼️",
    real: 160,
    offer: 100,
    badge: "🔥 SALE",
    description: "Bulk media handling, sorting and processing in one interface.",
    reviews: "32+ reviews",
    rating: 4.9,
  },
  {
    name: "Full Device Tool (iOS + Android)",
    icon: "📲",
    real: 300,
    offer: 149,
    badge: "🔥 SALE",
    description: "Complete cross-platform device toolkit for research labs.",
    reviews: "55+ reviews",
    rating: 4.9,
  },
  {
    name: "Nex Society Tools — 3000+ Modules",
    icon: "🧠",
    real: 500,
    offer: 350,
    badge: "💎 BEST VALUE",
    description: "Access to 3000+ powerful modules for automation, security, and AI.",
    reviews: "70+ reviews",
    rating: 4.9,
  },
  {
    name: "All Bundle",
    icon: "🎯",
    real: 1200,
    offer: 499,
    badge: "🔥 ULTIMATE DEAL",
    description: "Everything we build — all tools, all AI, all modules. One massive bundle.",
    reviews: "85+ reviews",
    rating: 5.0,
  },
];

export const automation: Product[] = [
  {
    name: "Falcon — Automation AI for Computers",
    icon: "🦅",
    real: 300,
    offer: 200,
    badge: "🔥 SALE",
    description: "Automate your PC workflows — from data entry to complex tasks.",
    features: ["24/7 operation", "Task scheduling", "API integration"],
    reviews: "28+ reviews",
    rating: 4.8,
  },
  {
    name: "Jarvis — Automation AI for Phones",
    icon: "🤖",
    real: 250,
    offer: 150,
    badge: "🔥 SALE",
    description: "Your personal assistant for mobile automation.",
    features: ["App automation", "Voice commands", "Task triggers"],
    reviews: "42+ reviews",
    rating: 4.9,
  },
  {
    name: "Nex AI Automation — Premium AI Suite",
    icon: "🧬",
    real: 500,
    offer: 300,
    badge: "💎 PREMIUM",
    description: "Next-generation AI automation for enterprise-level workflows.",
    features: ["Multi-agent orchestration", "Custom model training", "Auto-scaling"],
    reviews: "15+ reviews",
    rating: 4.9,
  },
];

export const webDev: Product = {
  name: "Custom Web Development",
  icon: "🌐",
  real: 500,
  offer: 300,
  badge: "🔥 LIMITED OFFER",
  description: "Modern, fast, and responsive websites and web applications.",
  features: ["React & Next.js", "Firebase backend", "Tailwind CSS", "Deployment included"],
  reviews: "20+ projects",
  rating: 5.0,
};

export const comparison = [
  { name: "Insta Tool", real: 150, offer: 100, rating: 4.9 },
  { name: "Snapchat Tool", real: 150, offer: 100, rating: 4.8 },
  { name: "Gallery Tool", real: 160, offer: 100, rating: 4.9 },
  { name: "Full Device Tool", real: 300, offer: 149, rating: 4.9 },
  { name: "Nex Society Tools", real: 500, offer: 350, rating: 4.9 },
  { name: "All Bundle", real: 1200, offer: 499, rating: 5.0 },
  { name: "Falcon AI", real: 300, offer: 200, rating: 4.8 },
  { name: "Jarvis AI", real: 250, offer: 150, rating: 4.9 },
  { name: "Nex AI Automation", real: 500, offer: 300, rating: 4.9 },
  { name: "Web Development", real: 500, offer: 300, rating: 5.0 },
];

export type Review = {
  name: string;
  location: string;
  text: string;
  product: string;
  date: string;
};

export const reviews: Review[] = [
  {
    name: "Ahmed Al-Fahd",
    location: "Riyadh, Saudi Arabia",
    text: "Tools Labs delivered exactly what we needed. The Nex AI automation transformed our workflow. We went from 10 hours of manual work to just 2 hours. Highly recommended!",
    product: "Nex AI Automation",
    date: "Mar 2025",
  },
  {
    name: "Fatima Hassan",
    location: "Dubai, UAE",
    text: "The Insta Tool is incredible. I've been able to grow my social media presence organically. It's a game-changer for content creators. Best investment I've made this year.",
    product: "Insta Tool",
    date: "Apr 2025",
  },
  {
    name: "Yusuf Malik",
    location: "London, UK",
    text: "I was skeptical at first, but the Full Device Tool works flawlessly. The customer support is top-notch. They helped me set up everything within an hour.",
    product: "Full Device Tool",
    date: "Feb 2025",
  },
  {
    name: "Aisha Noor",
    location: "Kuala Lumpur, Malaysia",
    text: "Jarvis AI has been a lifesaver for my business. I can automate all my phone-based tasks and focus on growth. It's like having a personal assistant 24/7.",
    product: "Jarvis AI",
    date: "May 2025",
  },
  {
    name: "Omar Al-Qahtani",
    location: "Doha, Qatar",
    text: "The Web Development service from Tools Labs is outstanding. They built us a stunning website in just 2 weeks. The quality is beyond what we expected.",
    product: "Web Development",
    date: "Jan 2025",
  },
  {
    name: "Zara Hussain",
    location: "Toronto, Canada",
    text: "Nex Society Tools is a goldmine. 3000+ modules that cover everything I need for my automation projects. The price is unbeatable for what you get.",
    product: "Nex Society Tools",
    date: "Mar 2025",
  },
  {
    name: "Bilal Ahmed",
    location: "Manchester, UK",
    text: "Falcon AI is a beast. I've automated 80% of my repetitive tasks. It's reliable, fast, and the support team is always there when I need them.",
    product: "Falcon AI",
    date: "Apr 2025",
  },
  {
    name: "Mariam Ali",
    location: "Cairo, Egypt",
    text: "The Snapchat Tool helped me grow my audience in just 3 weeks. I've gained 10,000+ followers organically. Highly recommend this tool to anyone serious about social media.",
    product: "Snapchat Tool",
    date: "Feb 2025",
  },
  {
    name: "Ibrahim Noor",
    location: "Istanbul, Turkey",
    text: "I bought the All Bundle and it's the best decision I've made. Everything in one place, massive savings, and the quality is top-tier. Worth every penny.",
    product: "All Bundle",
    date: "May 2025",
  },
  {
    name: "Sofia Rahman",
    location: "Jakarta, Indonesia",
    text: "Jarvis AI is my favorite. I can automate my entire mobile workflow. It saves me 3-4 hours every day. Absolutely love it!",
    product: "Jarvis AI",
    date: "Jun 2025",
  },
];

export const stats = [
  { value: 200, suffix: "+", label: "Clients Served Worldwide" },
  { value: 20, suffix: "+", label: "Digital Products Launched" },
  { value: 3000, suffix: "+", label: "Modules in Nex Society" },
  { value: 98, suffix: "%", label: "Client Satisfaction Rate" },
  { value: 50, suffix: "+", label: "Projects Completed" },
];
