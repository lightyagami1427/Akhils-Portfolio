/*
  YourDOST: a concept redesign of sign in, home and booking.
  Facts come from Akhil's research doc (desk research, heuristic evaluation,
  app store reviews, competitor review) and his redesigned screens.
  Company figures are self-reported by YourDOST; sources are named in the text.
*/
import splash from '../assets/cases/yd-splash.webp';
import signin from '../assets/cases/yd-signin.webp';
import home from '../assets/cases/yd-home.webp';
import next from '../assets/cases/yd-next.webp';
import match from '../assets/cases/yd-match.webp';
import topic from '../assets/cases/yd-topic.webp';
import topicSelected from '../assets/cases/yd-topic-selected.webp';
import subtopic from '../assets/cases/yd-subtopic.webp';
import mode from '../assets/cases/yd-mode.webp';
import time from '../assets/cases/yd-time.webp';
import review from '../assets/cases/yd-review.webp';
import confirmed from '../assets/cases/yd-confirmed.webp';
import cover from '../assets/cases/yd-c1.webp';

const LAVENDER = '#ece8ff';

const yourdost = {
  slug: 'yourdost',
  draft: false,
  kind: 'Concept redesign',
  number: '08',
  year: 'Nov 2026',
  title: 'YourDOST',
  summary:
    'People open a counselling app on their hardest days, when every extra decision is a chance to give up. This concept redesign of YourDOST’s sign in, home and booking gives each screen one clear next step.',
  shows: 'Research-led redesign, where every decision traces back to an insight',
  tags: ['YourDOST', 'Mental health', 'Concept redesign'],
  meta: [
    { label: 'Role', value: 'Solo designer, self-initiated' },
    { label: 'Timeline', value: 'Nov 2026' },
    { label: 'Scope', value: 'Sign in, Home, Book a session' },
    { label: 'Platform', value: 'Mobile app · Figma' },
  ],
  cover,
  coverLabel: 'splash · sign in · home',

  card: {
    problem: 'Help hard to find; 7 screens to book',
    did: ['One next step per screen', '24/7 help in the header', '4-step booking'],
  },

  trio: {
    problem:
      'Booking sits mid-scroll among four look-alike cards, the 24/7 helpline looks like any other service, anonymity is one line of small print, and booking takes seven screens with little guidance.',
    call: 'One clear next step per screen: urgent help pinned to the header, real experts’ faces, a four-step booking flow with visible progress, and a review screen where every choice can be edited.',
    outcome: 'Booking goes from 7 screens to 4 explained steps. A concept: the validation plan is ready, but it hasn’t been tested with users yet.',
  },

  sections: [
    {
      id: 'context',
      label: 'Context',
      eyebrow: 'Context',
      title: 'A huge need, and a hard first step',
      lede:
        'YourDOST is an online counselling platform. Colleges, companies and government bodies subscribe, and their students and employees get counselling for free. The founders set out to remove two barriers: stigma, and not knowing what counselling is.',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '70–92%', label: 'Don’t get proper treatment', text: 'Of Indian adults with a mental disorder. NIMHANS National Mental Health Survey, via PIB.' },
            { value: '14,488', label: 'Student suicides in 2024', text: '8.5% of all suicides in India, a record high. NCRB, via The Wire.' },
            { value: '39%', label: 'Held back by stigma', text: 'Of affected employees in India. Deloitte India 2022, via CSIS.' },
          ],
        },
        {
          type: 'stats',
          items: [
            { value: '1,000+', label: 'Experts, available 24x7', text: 'Company-reported, Startup India profile.' },
            { value: '500+', label: 'Colleges and companies', text: 'Institutions that subscribe for their people.' },
            { value: '20 lakh+', label: 'People supported', text: 'Since launch in December 2014.' },
          ],
        },
        { type: 'callout', text: 'The app’s job isn’t only to offer services. It has to lower the effort and fear of asking for help, often for the first time.' },
      ],
    },

    {
      id: 'people',
      label: 'Who it’s for',
      eyebrow: 'Proto-personas',
      title: 'Two kinds of user, and the person who pays',
      lede: 'Built from desk research, not interviews, so they’re hypotheses to test, not findings.',
      blocks: [
        {
          type: 'personas',
          items: [
            {
              name: 'Riya, 20',
              who: 'Engineering student',
              color: 'amber',
              rows: [
                ['Opens the app', 'Late at night before exams or placements; often a first-time help seeker.'],
                ['Holds back', 'Doesn’t know what counselling involves or which topic fits.'],
                ['Design must', 'Offer “Not sure yet”, explain session modes, keep late slots.'],
              ],
            },
            {
              name: 'Karthik, 29',
              who: 'Software engineer',
              color: 'violet',
              rows: [
                ['Opens the app', 'After a tough week, on his phone during a break.'],
                ['Holds back', 'Fear that his employer could see what he shares.'],
                ['Design must', 'Make confidentiality visible at sign in and before booking.'],
              ],
            },
            {
              name: 'Meera, 41',
              who: 'HR wellbeing lead (the buyer)',
              color: 'green',
              rows: [
                ['Opens the app', 'Reviewing usage reports each quarter.'],
                ['Holds back', 'Low uptake makes the programme hard to justify.'],
                ['Design must', 'Make the first session easy to reach from home; cut booking drop-off.'],
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'methods',
      label: 'Research',
      eyebrow: 'Research approach',
      title: 'Four methods, no access to users',
      lede: 'None of this used YourDOST’s users or analytics, so findings are strongest where two or more methods agree.',
      blocks: [
        {
          type: 'table',
          columns: ['Method', 'What I looked at', 'Limits'],
          rows: [
            ['Desk research', 'Company profile, national mental health surveys, workplace and student studies, press coverage', 'Secondary data; company figures are self-reported'],
            ['Heuristic evaluation', '13 screens of the live app: sign in, home and the full booking flow, scored against Nielsen’s 10 heuristics', 'One evaluator; screenshots, not a live session'],
            ['App store reviews', 'Public reviews on the App Store and Google Play, via review previews', 'Small, self-selected sample; some reviews are old'],
            ['Competitor review', 'How BetterHelp and Wysa handle matching and crisis support', 'Public material, not hands-on testing'],
          ],
        },
      ],
    },

    {
      id: 'issues',
      label: 'The old app',
      eyebrow: 'Heuristic evaluation',
      title: '17 usability issues, 5 of them high severity',
      lede: 'The high-severity issues cluster around two things: finding help, and feeling safe enough to use it.',
      blocks: [
        {
          type: 'severity',
          counts: [['High', 5], ['Medium', 9], ['Low', 3]],
          note: 'Severity reflects how likely the issue is to stop someone getting help.',
          items: [
            { area: 'Sign in', text: 'The anonymity promise, the main reason to trust the app, is one small line between buttons.' },
            { area: 'Home', text: 'Booking sits mid-scroll, split across four look-alike service cards.' },
            { area: 'Home', text: 'The 24/7 helpline is styled like any other service card.' },
            { area: 'Booking', text: 'No “not sure” option; sensitive topics listed without reassurance.' },
            { area: 'Booking', text: '24 hourly slots including midnight; unavailable slots still look tappable.' },
          ],
        },
        {
          type: 'flowCompare',
          beforeLabel: 'Booking today: seven screens, while the progress bar shows four steps',
          afterLabel: 'Redesign: four steps, each explained, with the progress bar telling the truth',
          before: [
            { title: 'Choose expert', text: 'Nearly empty screen' },
            { title: 'Topic', text: 'Long list, no “not sure”' },
            { title: 'Sub-topic', text: 'Same icon on every row' },
            { title: 'Mode', text: 'Differ only by “45 minutes”' },
            { title: 'Date and time', text: '24 hourly slots' },
            { title: 'Review', text: '“Expert: To be assigned”' },
            { title: 'Confirmed', text: 'Asks for more details' },
          ],
          after: [
            { label: 'Start', title: 'Find my match', text: 'Recommended by default' },
            { label: 'Step 1', title: 'What’s on your mind?', text: 'With “Not sure yet”' },
            { label: 'Optional', title: 'A little more room', text: 'Or skip to the session', optional: true },
            { label: 'Step 2', title: 'A conversation your way', text: 'Each mode explained' },
            { label: 'Step 3', title: 'Date and time', text: 'Morning, Afternoon, Evening' },
            { label: 'Step 4', title: 'Review', text: 'Every choice editable' },
          ],
        },
      ],
    },

    {
      id: 'voices',
      label: 'What users say',
      eyebrow: 'App store reviews',
      title: 'People love the counsellors, not the app around them',
      lede: 'Sentiment is split: a review preview scored Google Play at a Net Promoter Score of −14 (30 recent reviews) and the App Store at +40 (20 recent reviews). Both samples are small.',
      blocks: [
        {
          type: 'findings',
          title: 'What reviewers report, paraphrased',
          items: [
            { title: 'Counsellors are the core value', text: 'Users praise helpful counsellors and being able to talk whenever they want. So people and “talk now” belong at the centre of home.' },
            { title: 'Finding the right expert is hard', text: 'Search worked only on names, not language or specialty. So “Find my match” leads, and expert cards show languages.' },
            { title: 'Continuity breaks', text: 'When their psychologist is unavailable, people start again and repeat their story. So your own expert comes first.' },
            { title: 'Reliability', text: 'Google sign-in failing on iOS; messages and bookings not going through. So error and retry states are on the list for next.' },
          ],
        },
      ],
    },

    {
      id: 'insights',
      label: 'Insights',
      eyebrow: 'Five insights',
      title: 'What the research added up to',
      lede: 'Each insight is backed by at least two methods, and turned into a question to design against.',
      blocks: [
        {
          type: 'insights',
          items: [
            { title: 'People reach for help when they’re least able to decide.', evidence: '7 screens to book and no “not sure” option. BetterHelp matches by default; 89% of members stay with their first match.', hmw: '…get from “I’m struggling” to a booked session with as few decisions as possible?' },
            { title: 'Privacy is the price of entry.', evidence: 'Stigma held back 39% of affected employees. Some avoid company counsellors entirely.', hmw: '…make confidentiality felt at every step, not stated once in small print?' },
            { title: 'Distress peaks at night, and rarely ends in a call.', evidence: 'Wysa: 59% of SOS uses come after work hours; only 2.4% of people in crisis called a helpline.', hmw: '…keep urgent help one tap away at any hour, with more than one way to use it?' },
            { title: 'People trust people, not feature lists.', evidence: 'Reviewers praise counsellors most, and complain they can’t find the right one.', hmw: '…put real experts at the centre of the app, before the tools?' },
            { title: 'Continuity matters.', evidence: 'Users dislike repeating their story when their expert is unavailable.', hmw: '…help people return to the same expert without starting over?' },
          ],
        },
      ],
    },

    {
      id: 'redesign',
      label: 'The redesign',
      eyebrow: 'The redesign',
      title: 'A warm welcome, a calmer home, four clear steps',
      lede: 'Scroll sideways through each part. The tall home screen scrolls inside its frame.',
      blocks: [
        {
          type: 'gallery',
          background: LAVENDER,
          items: [
            { title: 'Splash', text: 'A real person and a warm line set the tone before anything is asked.', image: splash },
            { title: 'Sign in', text: 'One primary action, Apple and Google side by side, email as a quiet link. Real expert faces around the chat icon.', image: signin },
            { title: 'Home', text: '24/7 help in the header, a mood check-in that leads to “Let’s talk”, the next session, and real experts online now.', image: home, tall: true },
            { title: 'Your next session', text: 'Who, when and how long, with one button to manage it.', image: next },
          ],
        },
        {
          type: 'gallery',
          background: LAVENDER,
          items: [
            { title: 'Your person, your pace', text: '“Find my match” is recommended; “I’ll choose my expert” is one tap away.', image: match },
            { title: 'What’s on your mind?', text: 'Two-column topics, each with one gentle line, and “Not sure yet: we can figure it out together”.', image: topicSelected },
            { title: 'A little more room', text: 'Choose up to three, or “I’d rather talk about it in my session”.', image: subtopic },
            { title: 'A conversation your way', text: 'Video, voice and chat explained in plain words. Session length stated once: 45 minutes, dedicated to you.', image: mode },
            { title: 'Choose date and time', text: 'A week strip, then Morning, Afternoon and Evening, with taken slots struck out.', image: time },
            { title: 'Review appointment', text: '“Your right-fit expert” explains matching. Every choice has an edit button.', image: review },
            { title: 'Confirmed', text: 'Expert, date, time and mode in one card, plus Add to calendar.', image: confirmed },
          ],
        },
      ],
    },

    {
      id: 'decisions',
      label: 'Decisions',
      eyebrow: 'Decisions, traced to insights',
      title: 'Every change answers an insight',
      lede: 'Numbers in the last column refer to the five insights above.',
      blocks: [
        {
          type: 'table',
          columns: ['Area', 'Before', 'After', 'Insight'],
          emphasis: [2],
          rows: [
            ['Sign in', 'Three equal routes split by two “OR” dividers; greyed main button', 'One primary action (mobile number), Apple and Google side by side, email as a quiet link', '1'],
            ['Sign in', 'Plain form, no sense of who is behind the app', 'Real expert faces around a chat icon, after a warm splash screen', '4'],
            ['Home', 'Helpline styled as a service card', '“24/7 help” pinned to the header on every visit', '3'],
            ['Home', 'Mood check-in ends in text', '“Let’s talk” link straight from the check-in', '1'],
            ['Home', 'Booking split across four look-alike cards mid-scroll', 'One “A little support, your way” block: Book a session and Chat now first; in person, doctor and CareBot smaller', '1'],
            ['Home', 'No view of upcoming care', 'Next session card with the expert’s photo, time, mode, message and reschedule', '5'],
            ['Home', 'Experts hidden behind a tab', '“Someone who gets it”: experts online now, with languages', '4'],
            ['Home', 'Floating CareBot button and mixed visual styles', 'CareBot as a regular option; one type family, one palette, a labelled tab bar', '1'],
            ['Booking', 'Nearly empty expert-choice screen', '“Find my match” recommended, “I’ll choose my expert” as the alternative', '1'],
            ['Booking', 'Long single-column topic list, no way out', 'Two-column topic cards with one-line descriptions and “Not sure yet”', '1, 2'],
            ['Booking', 'Repeated icon on every sub-topic', 'Choose up to three, or skip with “I’d rather talk about it in my session”', '1'],
            ['Booking', 'Modes differ only by “45 minutes”', 'Each mode described in plain words; length stated once', '1'],
            ['Booking', '24 hourly slots, unclear unavailable state', 'Week strip, Morning, Afternoon and Evening tabs, taken slots struck out', '1'],
            ['Booking', '“Expert: To be assigned” and legal text', '“Your right-fit expert” with a line on matching; every choice editable in place', '2'],
            ['Booking', 'Confirmation asks for more information; no next steps', 'Expert, date, time and mode in one card, plus Add to calendar', '5'],
          ],
        },
      ],
    },

    {
      id: 'states',
      label: 'States',
      eyebrow: 'The details',
      title: 'States that guide without pushing',
      blocks: [
        {
          type: 'gallery',
          background: LAVENDER,
          items: [
            { title: 'Nothing chosen yet', text: 'Continue stays muted until a topic is picked, so the next step is never a dead click.', image: topic },
            { title: 'A topic chosen', text: 'The card fills, a check appears, and Continue becomes the strongest thing on screen.', image: topicSelected },
            { title: 'Taken slots', text: 'Unavailable times are struck out and greyed, not just a different shade.', image: time },
          ],
        },
      ],
    },

    {
      id: 'next',
      label: 'What’s next',
      eyebrow: 'Honest gaps',
      title: 'What I’d close in the next iteration',
      lede: 'Reviewing the redesign against the insights showed where it still falls short.',
      blocks: [
        {
          type: 'list',
          items: [
            'Bring back a confidentiality line on sign in and before confirming a booking. The redesign dropped the old “you stay anonymous” message (insight 2).',
            'Add a Night tab, or make Evening run past midnight, in the time picker (insight 3).',
            'Give the 24/7 help screen grounding exercises and trusted contacts beside the helpline (insight 3).',
            'Add “Book again with [expert]” to the next session card and after confirmation (insight 5).',
            'Design error and retry states for sign in, chat and booking, from the review complaints.',
            'Add a short post-session rating and a way to report a problem.',
            'Keep the session-recording consent, rewritten in plain language on the review screen.',
          ],
        },
      ],
    },

    {
      id: 'validation',
      label: 'Validation',
      eyebrow: 'How we’ll know it’s working',
      title: 'Metrics and a validation plan',
      lede: 'Success means more people who open the app reach a first session, and find urgent help faster. Baselines would come from YourDOST’s current analytics.',
      blocks: [
        {
          type: 'table',
          columns: ['Metric', 'What it tells us', 'Goal'],
          rows: [
            ['Booking completion rate', 'Share of people who start booking and confirm', 'Up'],
            ['Drop-off by booking step', 'Which step loses people', 'Lower at every step'],
            ['Time to find urgent help', 'Whether help is truly one tap away', 'Under 5 seconds in a first-click test'],
            ['First-session rate per organisation', 'Uptake, the buyer’s measure', 'Up'],
            ['Repeat sessions with the same expert', 'Continuity of care', 'Up'],
            ['Perceived privacy', 'Whether people feel safe sharing', 'Most testers agree'],
          ],
        },
        {
          type: 'findings',
          title: 'Validation plan',
          items: [
            { title: 'Moderated usability test', text: '5 to 8 students and 5 to 8 employees: book a first session, find urgent help, reschedule.' },
            { title: 'First-click test', text: 'Old vs new home: “Where would you go if you needed to talk to someone right now?”' },
            { title: 'Privacy wording test', text: 'Two or three confidentiality messages, compared for clarity and reassurance.' },
            { title: 'Staged rollout', text: 'One or two partner institutions first, compared with the old flow.' },
          ],
        },
        {
          type: 'impact',
          noteConfirm: false,
          items: [
            { value: '7 → 4', label: 'Screens to book become explained steps', text: 'Plus an optional step people can skip.', kind: 'Design result' },
            { value: '17', label: 'Usability issues found', text: '5 high severity, each answered or listed as a gap.', kind: 'Research' },
          ],
        },
      ],
    },
  ],
};

export default yourdost;
