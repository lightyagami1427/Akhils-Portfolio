/*
  Codeft: website redesign.
  "Before" comes from the live codeft.io homepage (read Nov 2026); "after" from
  Akhil's redesign. Whether this was client work or self-initiated is unconfirmed,
  so the page is a draft until Akhil confirms.
*/
import hero from '../assets/cases/cf-hero.webp';
import about from '../assets/cases/cf-about.webp';
import services from '../assets/cases/cf-services.webp';
import process from '../assets/cases/cf-process.webp';
import difference from '../assets/cases/cf-difference.webp';
import faq from '../assets/cases/cf-faq.webp';
import cta from '../assets/cases/cf-cta.webp';

const codeft = {
  slug: 'codeft',
  draft: true,
  kind: 'Website redesign',
  kindConfirm: true,
  number: '06',
  year: '2026',
  title: 'Codeft',
  summary:
    'Codeft’s website said what every agency says. Its real difference, designers and developers working as one team, was nowhere on the page. This redesign builds the whole site around it.',
  shows: 'Positioning: finding the one true thing and letting it lead the page',
  tags: ['Codeft', 'Studio website', 'Positioning'],
  meta: [
    { label: 'Role', value: 'Designer', confirm: true },
    { label: 'Timeline', value: '2026', confirm: true },
    { label: 'Scope', value: 'Website, homepage' },
    { label: 'Platform', value: 'Web · Figma' },
  ],
  cover: hero,
  coverLabel: 'codeft · homepage',

  card: {
    problem: 'Generic claims, buried proof',
    did: ['Positioning', 'Outcome-led services', 'Process and FAQ'],
  },

  trio: {
    problem:
      'The homepage opened with a line any agency could use, listed seven services and six generic promises, and left its proof (100+ projects, 50+ clients) for the last paragraph.',
    call: 'Lead with the thing only Codeft can say: the people designing it talk to the people building it. Then cut every list down to what a founder actually needs to decide.',
    outcome: 'Services 7 → 4, claims 6 → 3, and proof moved from the last paragraph to the first scroll. Design results from the redesign.',
  },

  sections: [
    {
      id: 'before',
      label: 'Before & after',
      eyebrow: 'Before & after',
      title: 'What the page says, before and after',
      lede: 'The fastest way to see the problem is to read the old homepage next to the new one.',
      blocks: [
        {
          type: 'copyCompare',
          beforeLabel: 'codeft.io today',
          afterLabel: 'Redesign',
          rows: [
            { label: 'Opening line', before: '“Your digital companion on the road to success”', after: '“Your next move. Designed. Developed.”' },
            { label: 'Who they are', before: '“Full-scale software product and app development company”', after: '“The people designing it talk to the people building it.”' },
            { label: 'Services', before: 'Seven: web design, consulting, UI/UX, product, mobile, digital transformation, cloud', after: 'Four outcomes: Digital experiences, Products that perform, Systems that scale, A partner in your corner' },
            { label: 'Why them', before: 'Six paragraphs of promises: expertise, human-centric, cost-effective, future-proof, on-time, agility', after: 'Three specific ones: craft over shortcuts, your goals as their goals, built for the long run' },
            { label: 'Proof', before: '“over 100 projects and 50+ happy clients”, in the last paragraph', after: '100+ ideas brought to life and 50+ happy partnerships, right after the intro' },
            { label: 'Process', before: 'Three generic steps: brainstorm, prototype, deliver', after: 'Discover → Design → Develop → Launch & evolve, each with what you walk away with' },
            { label: 'The ask', before: '“So contact us right away and build the dream you envision.”', after: '“What are you working on?” with the email address' },
          ],
        },
        {
          type: 'findings',
          title: 'What was holding the old page back',
          items: [
            { title: 'It could be anyone', text: 'Every line was true of any agency. Nothing said why a founder should pick Codeft.' },
            { title: 'Jargon for the wrong reader', text: 'Microservices, headless architecture, hybrid cloud and low-code, written for engineers, read by people deciding who to hire.' },
            { title: 'Proof at the bottom', text: 'The most convincing facts, 100+ projects and a Hyderabad team, sat in the final paragraph.' },
            { title: 'Leftover layer names', text: 'Next to the stats, the page’s text reads “Group (4)” and “Group 39571”: design-file layer names that screen readers and search engines pick up instead of the numbers.' },
          ],
        },
      ],
    },

    {
      id: 'idea',
      label: 'The idea',
      eyebrow: 'Positioning',
      title: 'Finding the one true thing',
      lede: 'Codeft is a small Hyderabad studio where designers and developers work as one team. That’s rare, and it answers the fear every founder has about agencies: the design gets lost on the way to the build.',
      blocks: [
        { type: 'callout', text: 'The people designing it talk to the people building it. No passing the brief down the line. No design lost in translation.' },
      ],
    },

    {
      id: 'redesign',
      label: 'The redesign',
      eyebrow: 'The redesign',
      title: 'The homepage, section by section',
      lede: 'Pick a section to see it.',
      blocks: [
        {
          type: 'walkthrough',
          site: 'codeft.io (redesign)',
          items: [
            { title: 'Hero: the promise in three words', text: '“Your next move. Designed. Developed.” A studio-window visual shows design and build side by side, with Design, Build and Launch as the path.', image: hero },
            { title: 'The way we think', text: 'The positioning line, a short explanation, and the proof straight after: 100+ ideas, 50+ partnerships, one team.', image: about },
            { title: 'What we do', text: 'Four outcomes in an accordion, one open at a time, each with the work it includes.', image: services },
            { title: 'How we work', text: 'Discover, Design, Develop, Launch & evolve as tabs, each showing what you walk away with.', image: process },
            { title: 'The Codeft difference', text: 'Three specific promises on a light band: craft over shortcuts, your goals as theirs, built for the long run.', image: difference },
            { title: 'Good questions, straight answers', text: 'An FAQ answering what buyers actually ask: who they work with, existing teams, timelines, after launch.', image: faq },
            { title: 'What are you working on?', text: 'One warm ask, the email address, nothing else competing.', image: cta },
          ],
        },
      ],
    },

    {
      id: 'details',
      label: 'The details',
      eyebrow: 'The details',
      title: 'Small choices that make it read like a studio',
      blocks: [
        {
          type: 'findings',
          title: 'Visible in the design',
          items: [
            { title: 'Numbered wayfinding', text: 'Small mono labels (“01 / The way we think”, “02 / What we do”) let a skimming reader know where they are.' },
            { title: 'Proof as real text', text: 'The stats are live text, so screen readers and search engines read 100+ and 50+, not layer names.' },
            { title: 'One accent colour', text: 'Orange is kept for action and emphasis: the main button, “Developed.”, and the closing band.' },
            { title: 'Objections answered on the page', text: 'The FAQ handles the questions a founder would otherwise save for the first call.' },
          ],
        },
      ],
    },

    {
      id: 'outcome',
      label: 'Outcome',
      eyebrow: 'The outcome',
      title: 'Less to read, more to believe',
      blocks: [
        {
          type: 'impact',
          items: [
            { value: '7 → 4', label: 'Services, rewritten as outcomes', text: 'Each one says what the client gets, not what the studio does.', kind: 'Design result' },
            { value: '6 → 3', label: 'Generic claims, made specific', text: 'Fewer promises, each one checkable.', kind: 'Design result' },
          ],
          note: 'If the redesign has launched, add any real numbers here, like enquiries or calls booked.',
        },
      ],
    },
  ],
};

export default codeft;
