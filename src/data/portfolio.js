import Flyingduck from '../assets/FlyingduckLabsPrivateLimited.png';
import Hplank from '../assets/hplank.png';
import Cubiktech from '../assets/CubiktechLLP.png';
import OneOnOne from '../assets/1on1.png';
import Linsible from '../assets/Linsible.png';

// Tool icons
import figmaIcon from '../assets/figma.png';
import framerIcon from '../assets/framer.png';
import jttrIcon from '../assets/jttr.png';
import rIcon from '../assets/r.png';
import boltIcon from '../assets/bolt.png';
import photoshopIcon from '../assets/photoshop.png';
import xdIcon from '../assets/xd.png';
import aiIcon from '../assets/ai.png'; // Illustrator or AI
import gptIcon from '../assets/gpt.png'; // ChatGPT
import geminiIcon from '../assets/gemini.png';
import claudIcon from '../assets/cluad.png';
import antigravityIcon from '../assets/antigravity.png';
import v0Icon from '../assets/v0.png';
import aIcon from '../assets/a.png';

// Projects
// Planck Network
import project21 from '../assets/project21.webp';
import project22 from '../assets/project22.webp';
import project23 from '../assets/project23.webp';
import project24 from '../assets/project24.webp';
import project25 from '../assets/project25.webp';
// BrightCode Agency
import project47 from '../assets/project47.webp';
import project48 from '../assets/project48.webp';
import project49 from '../assets/project49.webp';
import project50 from '../assets/project50.webp';
import project51 from '../assets/project51.webp';
// Rentesy
import rtType from '../assets/cases/rt-type.webp';
import rtLocation from '../assets/cases/rt-location.webp';
import rtRent from '../assets/cases/rt-rent.webp';
import rtUnits from '../assets/cases/rt-units.webp';
import rtReady from '../assets/cases/rt-ready.webp';
import rtOverview from '../assets/cases/rt-overview.webp';
// YourDOST
import ydC1 from '../assets/cases/yd-c1.webp';
import ydC2 from '../assets/cases/yd-c2.webp';
import ydC3 from '../assets/cases/yd-c3.webp';
import ydC4 from '../assets/cases/yd-c4.webp';
// Specter
import project11 from '../assets/project11.webp';
import project12 from '../assets/project12.webp';
import project13 from '../assets/project13.webp';
import project14 from '../assets/project14.webp';
import project15 from '../assets/project15.webp';
import project16 from '../assets/project16.webp';
import project17 from '../assets/project17.webp';
// Codeft
import cfHero from '../assets/cases/cf-hero.webp';
import cfAbout from '../assets/cases/cf-about.webp';
import cfServices from '../assets/cases/cf-services.webp';
import cfProcess from '../assets/cases/cf-process.webp';
import cfDifference from '../assets/cases/cf-difference.webp';
import cfCta from '../assets/cases/cf-cta.webp';

export const experience = [
  {
    logo: Flyingduck,
    role: 'Product Designer I',
    company: 'Flyingduck Labs Private Limited',
    location: 'Hyderabad',
    duration: 'Feb 2025 - Present'
  },
  {
    logo: Hplank,
    role: 'UI UX Designer',
    company: 'Planck Network',
    location: 'Remote',
    duration: 'Jan 2024 - Feb 2025'
  },
  {
    logo: Cubiktech,
    role: 'UI UX Designer Intern',
    company: 'Cubiktech LLP',
    location: 'Remote',
    duration: 'Aug 2023 - Dec 2023'
  },
  {
    logo: OneOnOne,
    role: 'UI UX Designer Intern',
    company: '1on1 Teaching Friend Technologies Pvt Ltd',
    location: 'Remote',
    duration: 'Jul 2022 - Jan 2023'
  },
  {
    logo: Linsible,
    role: 'UI UX Designer Intern',
    company: 'Linsible Technologies Pvt Ltd',
    location: 'Remote',
    duration: 'Jun 2021 - Feb 2022'
  }
];

export const tools = [
  { name: 'Figma', iconImg: figmaIcon },
  { name: 'Framer', iconImg: framerIcon },
  { name: 'Jitter', iconImg: jttrIcon },
  { name: 'R', iconImg: rIcon },
  { name: 'Bolt', iconImg: boltIcon },
  { name: 'v0', iconImg: v0Icon },
  { name: 'Photoshop', iconImg: photoshopIcon },
  { name: 'Antigravity', iconImg: antigravityIcon },
  { name: 'Adobe XD', iconImg: xdIcon },
  { name: 'Spark', iconImg: geminiIcon },
  { name: 'Illustrator', iconImg: aiIcon },
  { name: 'a', iconImg: aIcon },
  { name: 'ChatGPT', iconImg: gptIcon },
  { name: 'Claude', iconImg: claudIcon },

];

export const projects = [
  {
    id: 6,
    title: 'Rentesy',
    category: 'Product Design',
    shortDescription: 'Adding a property, redesigned so every one is ready to lease.',
    description: 'A self-initiated redesign of the add-property flow in a rental management portal.',
    industry: 'Prop-tech',
    tags: ['PRODUCT DESIGN', 'UX RESEARCH'],
    year: '2026',
    image: rtType,
    images: [rtType, rtLocation, rtRent, rtUnits, rtReady, rtOverview],
    caseStudy: 'rentesy',
    link: '#'
  },
  {
    id: 7,
    title: 'YourDOST',
    category: 'Product Design',
    shortDescription: 'A counselling app made easier to reach on hard days.',
    description: 'A concept redesign of sign-in, home and session booking.',
    industry: 'Mental health',
    tags: ['UX RESEARCH', 'MOBILE APP'],
    year: '2026',
    image: ydC1,
    images: [ydC1, ydC4, ydC2, ydC3],
    caseStudy: 'yourdost',
    link: '#'
  },
  {
    id: 5,
    title: 'BrightCode Agency',
    category: 'UI UX Design',
    shortDescription: 'A white-label studio’s website that sells its process.',
    description: 'A redesign that gives a services company proof it can show without naming a single client.',
    industry: 'Tech Services',
    tags: ['BRANDING', 'UX DESIGN', 'UI DESIGN'],
    year: '2025',
    image: project47,
    images: [project47, project48, project49, project50, project51],
    caseStudy: 'brightcode',
    link: '#'
  },
  {
    id: 1,
    title: 'Specter',
    category: 'Product Design',
    shortDescription: 'The first website for an AI deal-sourcing platform.',
    description: 'Visual design for Specter’s first digital presence, built to turn investor curiosity into a pre-launch waitlist.',
    industry: 'Product Hunt',
    tags: ['UI DESIGN', 'UX RESEARCH', 'BRANDING'],
    year: '2024',
    image: project11,
    images: [project11, project12, project13, project14, project15, project16, project17],
    caseStudy: 'specter',
    link: '#'
  },
  {
    id: 2,
    title: 'Planck Network',
    category: 'UI UX Design',
    shortDescription: 'A website for a decentralised AI cloud.',
    description: 'One site that sells GPU compute to builders, operators and backers at once.',
    industry: 'Technology',
    tags: ['UI DESIGN', 'ANIMATION'],
    year: '2024',
    image: project21,
    images: [project21, project22, project23, project24, project25],
    caseStudy: 'planck',
    link: '#'
  },
  {
    id: 9,
    title: 'Codeft',
    category: 'Web Design',
    shortDescription: 'A studio website that finally says what makes the studio different.',
    description: 'A redesign of the website for a Hyderabad design and development studio.',
    industry: 'Tech Services',
    tags: ['WEB DESIGN', 'POSITIONING'],
    year: '2026',
    image: cfHero,
    images: [cfHero, cfAbout, cfServices, cfProcess, cfDifference, cfCta],
    caseStudy: 'codeft',
    link: '#'
  },
];
