const base = import.meta.env.BASE_URL;

export const site = {
  name: 'DreamerTheory',
  email: 'dreamertheory.india@gmail.com',
  tagline: 'Mischief, made playable',
  promise: 'We build worlds worth dreaming about.',
  logo: `${base}lovable-uploads/231f49f5-e747-47e2-a87f-b3c03c0b414f.png`,
  docs: `${base}DocumentationHome.html`,
  socials: {
    youtube: 'https://www.youtube.com/@DreamerTheoryIndia',
    x: 'https://x.com/Linganagou6097',
    github: 'https://github.com/DreamerTheory',
  },
};

export const navLinks = [
  { label: 'Games', href: '#games' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Contact', href: '#contact' },
];

export type Game = {
  title: string;
  tagline: string;
  description: string;
  image: string;
  status: 'In Development' | 'Coming Soon' | 'Released';
  tags: string[];
  playtime?: string;
  link: string;
  linkLabel: string;
};

export const games: Game[] = [
  {
    title: 'Wildlight Camp',
    tagline: 'A cozy camp in a wild forest',
    description:
      'A cozy simulation game where intelligent animals build, gather, and protect a wild forest camp.',
    image: `${base}lovable-uploads/Wildlight-Camp splash.png`,
    status: 'In Development',
    tags: ['Cozy sim', 'Base building', 'Animals'],
    playtime: '25+ hours',
    link: 'https://www.youtube.com/watch?v=2qcC6elLbk8&list=PLUYNufBU4WRPw6QA87xRTgk0-0PoxhCQv',
    linkLabel: 'Watch the devlogs',
  },
];
