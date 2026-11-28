/*
  Multibagg.ai: Market screen redesign.
  "Before" is the live app's Market screen (Akhil's export); "after" is his
  redesign (the PDF version with the Iris AI tab bar). Client work or
  self-initiated is unconfirmed, so the page is a draft until Akhil confirms.
*/
import oldTop from '../assets/cases/mb-old-top.webp';
import newTop from '../assets/cases/mb-new-top.webp';
import oldFlows from '../assets/cases/mb-old-flows.webp';
import newFlows from '../assets/cases/mb-new-flows.webp';
import oldMovers from '../assets/cases/mb-old-movers.webp';
import newMovers from '../assets/cases/mb-new-movers.webp';
import old52 from '../assets/cases/mb-old-52w.webp';
import new52 from '../assets/cases/mb-new-52w.webp';
import oldBreadth from '../assets/cases/mb-old-breadth.webp';
import newBreadth from '../assets/cases/mb-new-breadth.webp';
import newBottom from '../assets/cases/mb-new-bottom.webp';
import oldFull from '../assets/cases/mb-old-full.webp';
import newFull from '../assets/cases/mb-new-full.webp';
import cover from '../assets/cases/mb-c1.webp';

const multibagg = {
  slug: 'multibagg',
  draft: true,
  kind: 'App redesign',
  kindConfirm: true,
  number: '04',
  year: '2026',
  title: 'Multibagg.ai',
  summary:
    'Multibagg.ai’s Market screen showed everything at the same volume: a red chart on a green day, the same list twice, and numbers without meaning. The redesign answers “how’s the market doing?” at a glance, then lets you dig in.',
  shows: 'Bringing hierarchy to a dense, data-heavy screen',
  tags: ['Multibagg.ai', 'Fintech', 'Mobile app'],
  meta: [
    { label: 'Role', value: 'Designer', confirm: true },
    { label: 'Timeline', value: '2026', confirm: true },
    { label: 'Scope', value: 'Market screen' },
    { label: 'Platform', value: 'Mobile app · Figma' },
  ],
  cover,
  coverLabel: 'market · before and after',

  card: {
    problem: 'Duplicate lists, red chart on a green day',
    did: ['Breadth first', 'Tabs over carousels', 'Labels that explain'],
  },

  trio: {
    problem:
      'The Market screen repeated “Top Losers” twice, drew the chart red while NIFTY was up, hid most stocks off-screen in sideways carousels, and showed FII and DII numbers with no word on what they meant.',
    call: 'Lead with what most people open the screen to learn, the market’s mood, then group the lists into tabs and label every number in plain language.',
    outcome: '5 sideways stock carousels became 2 tabbed lists, and the duplicate section is gone. Design results from the redesign.',
  },

  sections: [
    {
      id: 'today',
      label: 'The screen today',
      eyebrow: 'The screen today',
      title: 'Everything at the same volume',
      lede: 'Multibagg.ai is an AI stock research app. Its Market screen is where people check the day before anything else, and it made them work for the answer.',
      blocks: [
        {
          type: 'findings',
          title: 'What I found on the live screen',
          items: [
            { title: 'A red chart on a green day', text: 'NIFTY is up 0.01%, but the line is drawn red because a one-year period is selected. The colour contradicts the headline number.' },
            { title: 'The same section twice', text: '“Top Losers” appears two times in a row, with identical stocks.' },
            { title: 'Most stocks off-screen', text: 'Gainers, losers and 52-week highs and lows are sideways carousels. Names get cut off (“HDFC Life Insuran…”) and most items are never seen.' },
            { title: 'Numbers without meaning', text: 'FII and DII flows show a figure, but not whether it’s buying or selling. Breadth sits at the very bottom, as a ring cut off by the screen edge.' },
          ],
        },
      ],
    },

    {
      id: 'changes',
      label: 'Changes',
      eyebrow: 'Section by section',
      title: 'Five changes, before and after',
      blocks: [
        {
          type: 'compare',
          items: [
            { title: 'A chart that agrees with the number', text: 'The line no longer turns red on an up day. High, low and previous close sit on the chart, with a live “Market open” status, and the 52-week range shows downside and upside as percentages.', before: oldTop, after: newTop },
            { title: 'Flows you can read', text: 'FII and DII get plain labels, “Net selling” and “Net buying”, with the period stated: last 30 days.', before: oldFlows, after: newFlows },
            { title: 'Three carousels become one list', text: 'Top Gainers, Top Losers and the duplicate Top Losers become “Making Moves”, with Top performing, Worst performing and All sectors as tabs. Full names, all visible.', before: oldMovers, after: newMovers },
            { title: 'Highs and lows, in one place', text: '52 Week High and 52 Week Low merge into one “52W Performance” section with tabs and the same cap filter.', before: old52, after: new52 },
            { title: 'The market’s mood, up front', text: 'Breadth moves from a cut-off ring at the bottom to the top of the screen: “47% of the traded are advancing”, with a bar and plain counts.', before: oldBreadth, after: newBreadth },
          ],
        },
      ],
    },

    {
      id: 'whole',
      label: 'Whole screen',
      eyebrow: 'The whole screen',
      title: 'Top to bottom',
      lede: 'Both screens scroll inside their frames.',
      blocks: [
        {
          type: 'gallery',
          background: '#0a0c12',
          items: [
            { title: 'Before', text: 'The live Market screen.', image: oldFull, tall: true },
            { title: 'After', text: 'The redesign, ending with “Ask Iris about the market…”.', image: newFull, tall: true },
            { title: 'The last screen', text: 'Overall market, advance ratio by cap size, and the Iris AI prompt above the tab bar.', image: newBottom },
          ],
        },
      ],
    },

    {
      id: 'details',
      label: 'The details',
      eyebrow: 'The details',
      title: 'Details that build trust in the numbers',
      blocks: [
        {
          type: 'findings',
          title: 'Visible in the design',
          items: [
            { title: 'Freshness is visible', text: 'A live dot by “Market” shows the data is current.' },
            { title: 'One filter pattern', text: 'Making Moves and 52W Performance share the same Large Cap filter and tab style, so learning one teaches the other.' },
            { title: 'Breadth by cap size', text: 'Advance ratio splits into Large, Mid and Small Cap, each with a bar, instead of one oversized ring.' },
            { title: 'An AI you can ask', text: '“Ask Iris about the market…” sits at the end of the screen, where questions naturally come up, and Iris AI has its own tab.' },
          ],
        },
      ],
    },

    {
      id: 'outcome',
      label: 'Outcome',
      eyebrow: 'The outcome',
      title: 'Less hunting, more reading',
      blocks: [
        {
          type: 'impact',
          items: [
            { value: '5 → 2', label: 'Stock lists, grouped into tabs', text: 'Gainers, losers (twice) and 52-week highs and lows.', kind: 'Design result' },
            { value: '0', label: 'Duplicate sections left', text: 'The repeated Top Losers list is gone.', kind: 'Design result' },
          ],
          note: 'If the redesign has shipped, add any real numbers here, like time on screen or Iris questions asked.',
        },
      ],
    },
  ],
};

export default multibagg;
