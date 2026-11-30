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
// Podtoposts
import project31 from '../assets/project31.webp';
import project32 from '../assets/project32.webp';
import project33 from '../assets/project33.webp';
import project34 from '../assets/project34.webp';
import project35 from '../assets/project35.webp';
import project36 from '../assets/project36.webp';
import project37 from '../assets/project37.webp';
// Joynt Delivery
import project41 from '../assets/project41.webp';
import project42 from '../assets/project42.webp';
import project43 from '../assets/project43.webp';
import project44 from '../assets/project44.webp';
import project45 from '../assets/project45.webp';
import project46 from '../assets/project46.webp';
// Multibagg.ai
import mbLogo from '../assets/cases/mb-logo.webp';
import mbC1 from '../assets/cases/mb-c1.webp';
import mbC2 from '../assets/cases/mb-c2.webp';
import mbC3 from '../assets/cases/mb-c3.webp';
import mbC4 from '../assets/cases/mb-c4.webp';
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

// group decides which tab a project appears under in the work section:
// 'saas' (SaaS), 'websites' (Websites) or 'mobile' (Mobile apps)
export const projects = [
  {
    id: 6,
    group: 'saas',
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
    id: 3,
    group: 'saas',
    title: 'Podtoposts',
    category: 'Product Design',
    shortDescription: 'The first version of an AI podcast-to-posts tool.',
    description: 'A free-flow first product that turns one episode into carousels, quote cards and posts.',
    industry: 'Content Creation',
    tags: ['UI DESIGN', 'STRATEGY'],
    year: '2025',
    image: project31,
    images: [project31, project32, project33, project34, project35, project36, project37],
    caseStudy: 'podtoposts',
    link: '#'
  },
  {
    id: 4,
    group: 'saas',
    title: 'Joynt Delivery',
    category: 'Product Design',
    shortDescription: 'An online store for cannabis dispensaries.',
    description: 'A clearer store for a regulated category: location, patients, medical cards and checkout.',
    industry: 'E Commerce',
    tags: ['PRODUCT DESIGN', 'UX SYSTEM'],
    year: '2025',
    image: project41,
    images: [project41, project42, project43, project44, project45, project46],
    caseStudy: 'joynt',
    link: '#'
  },
  {
    id: 1,
    group: 'websites',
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
    group: 'websites',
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
    group: 'websites',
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
  {
    id: 5,
    group: 'websites',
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
    id: 7,
    group: 'mobile',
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
    id: 8,
    group: 'mobile',
    title: 'Multibagg.ai',
    category: 'Product Design',
    shortDescription: 'A stock market screen that answers “how’s the market?” first.',
    description: 'A redesign of the Market screen in an AI stock research app.',
    industry: 'Fintech',
    tags: ['MOBILE APP', 'DATA DESIGN'],
    year: '2026',
    image: mbLogo,
    images: [mbLogo, mbC1, mbC2, mbC3, mbC4],
    caseStudy: 'multibagg',
    link: '#'
  }
];
