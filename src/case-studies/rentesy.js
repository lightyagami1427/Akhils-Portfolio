/*
  Rentesy: Add Property. A self-initiated concept redesign.
  Every fact here comes from Akhil's Figma file: his walkthrough of a Rentesy
  trial account (Nov 2026), his competitor board, takeaways, imagined personas,
  the redesign screens and his before/after table. Nothing is invented.
*/
import type from '../assets/cases/rt-type.webp';
import location from '../assets/cases/rt-location.webp';
import rent from '../assets/cases/rt-rent.webp';
import units from '../assets/cases/rt-units.webp';
import ready from '../assets/cases/rt-ready.webp';
import overview from '../assets/cases/rt-overview.webp';

const rentesy = {
  slug: 'rentesy',
  draft: false,
  kind: 'Concept redesign',
  number: '01',
  year: 'Nov 2026',
  title: 'Rentesy',
  summary:
    'I added one house to Rentesy and got four different answers about it. This self-initiated redesign makes the property type decide the form, so every property is created ready to lease.',
  shows: 'Finding a data-model problem hiding inside a form, and designing it away',
  tags: ['Rentesy', 'Prop-tech', 'Concept redesign'],
  meta: [
    { label: 'Role', value: 'Solo designer, self-initiated' },
    { label: 'Timeline', value: 'Nov 2026' },
    { label: 'Scope', value: 'Manager portal: Add property' },
    { label: 'Platform', value: 'Web app · Figma' },
  ],
  cover: type,
  coverLabel: 'add-property · step 1',

  card: {
    problem: 'Houses saved with nothing to rent',
    did: ['Type-first form', 'Units created for you', 'Ready-to-lease screen'],
  },

  trio: {
    problem:
      'Adding one house took four steps and ended at a dead end. The house could be saved with zero rentable units, and every screen then described it differently.',
    call: 'Let the property type decide the form. Create the unit for a house automatically, generate a building’s units from a count, and end on next steps instead of a locked door.',
    outcome: 'Fields to a rentable house: 15 → 9. Properties with 0 units: impossible. Design results from the redesign, not yet tested with landlords.',
  },

  sections: [
    {
      id: 'walkthrough',
      label: 'The walkthrough',
      eyebrow: 'Where it started',
      title: 'One house, four different answers',
      lede:
        'I opened a Rentesy trial account and did the most common thing a landlord does: added one independent house. I skipped the optional units step, the way a busy owner would. Then every screen told a different story about the same house.',
      blocks: [
        {
          type: 'quoteCards',
          items: [
            { quote: 'Occupied, with 0 of 0 units', where: 'Overview' },
            { quote: 'No units yet', where: 'Properties list' },
            { quote: 'Active, with 0 active units', where: 'Property page' },
            { quote: 'Add properties: Completed', where: 'Get Started checklist' },
          ],
          note: 'Observed in the live Rentesy manager portal trial account, Nov 2026.',
        },
      ],
    },

    {
      id: 'journey',
      label: 'Journey',
      eyebrow: 'Current-state journey',
      title: 'From curious to stuck in six steps',
      lede: 'Mapping the walkthrough stage by stage showed where confidence drops: the moment a single house is asked for “units”, and again after saving, when nothing can be leased.',
      blocks: [
        {
          type: 'journey',
          note: 'Doing and pain points: observed in the trial account. Thinking and feeling: my reading of each moment, assumed, not measured.',
          stages: [
            { name: 'Get started', doing: 'Opens Get Started; sees 9 tasks and a merchant-account banner', thinking: 'Where do I even start?', feeling: 3, mood: 'Curious', pains: ['Payment setup pushed before any property exists'], opportunities: ['Payments offered later, as optional'] },
            { name: 'Basics', doing: 'Enters a name, picks Residential, then Single Home', thinking: 'Isn’t residential the same as a home?', feeling: 2, mood: 'Unsure', pains: ['Class and type ask the same thing', '“Year built” blocks Continue but isn’t marked required'], opportunities: ['One question: what are you adding?', 'Year built moved to the property page'] },
            { name: 'Address', doing: 'Types street and PIN; city and state fill in', thinking: 'OK, that was easy.', feeling: 4, mood: 'Relieved', pains: ['PIN comes after street; country after PIN'], opportunities: ['Country, then PIN fills city and state', 'Name defaults to the street'] },
            { name: 'Units', doing: 'Sees “No units yet” and “Add another unit”; continues', thinking: 'It’s one house. What’s a unit?', feeling: 1, mood: 'Confused', pains: ['A single home is asked for units', '“Add another unit” when there are none'], opportunities: ['Unit created automatically for a house', 'Generator for buildings'] },
            { name: 'Review and create', doing: 'Reads “Units: None, add them later”; clicks Create', thinking: 'Later is fine, I guess.', feeling: 1.5, mood: 'Doubtful', pains: ['No warning that 0 units can’t be leased', 'Tenants step promised, never shown'], opportunities: ['Summary builds up beside the form'] },
            { name: 'After saving', doing: 'Lands on the list; tries to add her tenant', thinking: 'Why is leasing locked? Is it saved?', feeling: 0.5, mood: 'Stuck', pains: ['Overview says “Occupied, 0 of 0 units”', 'Leases locked behind KYC; Delete is the main action'], opportunities: ['Ready screen with next steps', 'One status on every screen'] },
          ],
        },
      ],
    },

    {
      id: 'why',
      label: 'Why it happens',
      eyebrow: 'The root cause',
      title: 'The form asks landlords to think like the database',
      lede: 'To Rentesy, a house is a property that contains one unit. To a landlord, it is just a house. Because the units step is optional, it is easy to skip it and save a property with nothing to rent.',
      blocks: [
        {
          type: 'findings',
          title: 'Three moments, one cause',
          items: [
            { title: 'Asks a house for units', text: 'A single home gets the same units step as a 40-flat building, with “Add another unit” when there are none.' },
            { title: 'Saves it broken', text: 'Review says “Units: None, add them later”. Nothing warns that the property cannot be leased.' },
            { title: 'Ends at a locked door', text: 'Saving leads nowhere, and leases stay locked until merchant KYC is complete.' },
          ],
        },
      ],
    },

    {
      id: 'competitors',
      label: 'Competitors',
      eyebrow: 'Desk research',
      title: 'How five other rental tools handle “add a property”',
      lede: 'I compared five landlord tools on exactly the decisions that broke Rentesy’s flow, using each product’s public help documentation.',
      blocks: [
        {
          type: 'matrix',
          columns: ['Product', 'Property type asked first?', 'Single home: how is the unit set up?', 'Multi-unit: how are units added?', 'Tenant or lease during setup?', 'Shortcut offered', 'After saving'],
          rows: [
            { name: 'Rentesy today', sub: 'Current flow', highlight: 'red', cells: [{ text: 'Yes, plus a separate class question', tone: 'good' }, { text: 'Asks for units; skippable, so it can save with 0 units', tone: 'bad' }, { text: 'Typed one by one in the wizard' }, { text: 'Promised in copy, not present; leases locked behind KYC', tone: 'bad' }, { text: 'Spreadsheet import (Super AI)' }, { text: 'Back to the list' }] },
            { name: 'Rentesy redesign', sub: 'Proposed', highlight: 'blue', cells: [{ text: 'Yes, 6 types; class inferred', tone: 'good' }, { text: 'One unit created automatically', tone: 'good' }, { text: 'Generated from a count and numbering pattern' }, { text: 'Next step: add tenant and lease, no KYC needed', tone: 'good' }, { text: 'Import card on step 1' }, { text: 'Ready screen with next steps' }] },
            { name: 'RentRedi', cells: [{ text: 'Not asked', tone: 'none' }, { text: 'Unit details step: name, rent, lease terms' }, { text: 'Added one at a time from the property page' }, { text: 'Yes: tenant details and invite', tone: 'good' }, { text: 'AI fills property, unit and tenant from a lease PDF' }, { text: 'Confirm, then optional listing' }] },
            { name: 'TurboTenant', cells: [{ text: 'Yes; can’t be changed later', tone: 'good' }, { text: 'Beds and baths entered with the address' }, { text: 'Separate multi-unit setup' }, { text: 'Asks “Vacant or Occupied”; occupied adds lease end and tenants', tone: 'good' }, { text: 'Duplicate an existing property' }, { text: 'Vacant: rent, deposit, photos, listing' }] },
            { name: 'TenantCloud', cells: [{ text: 'Single family or multi unit; can’t convert later', tone: 'good' }, { text: 'Market rent in the same form; units not allowed' }, { text: 'Multi-unit type holds units, commercial units or rooms' }, { text: 'Not in setup', tone: 'none' }, { text: 'Currency set from country' }, { text: 'Property tabs: summary, owners, utilities, files' }] },
            { name: 'Hemlane', cells: [{ text: 'Yes, chosen with the address', tone: 'good' }, { text: 'Not stated in docs' }, { text: 'Labelled one by one with “+ Add another unit”' }, { text: 'Not in setup', tone: 'none' }, { text: 'Manual address if not found' }, { text: 'Team, package and add-ons, then Save' }] },
            { name: 'Landlord Studio', cells: [{ text: 'HMO / multi-unit toggle (mobile)', tone: 'good' }, { text: 'Not stated in docs' }, { text: 'Each unit named one by one' }, { text: 'Lease added afterwards', tone: 'none' }, { text: 'Google address autofill' }, { text: 'Property page; add a lease next' }] },
          ],
          legend: [['good', 'Supports the redesign’s direction'], ['bad', 'Problem found in Rentesy today'], ['none', 'Not offered or not documented']],
          note: 'From each product’s public help pages, read in Nov 2026, not hands-on use. Buildium and Avail were reviewed, but their public pages had no step-level detail, so they’re left out.',
        },
        {
          type: 'cards',
          items: [
            { tag: 'Borrowed', tone: 'green', title: 'Asking the property type first is the norm', text: '4 of the 5 tools ask for the type before anything else. The redesign makes it the whole of step 1, and drops Rentesy’s separate “class” question.' },
            { tag: 'Avoided', tone: 'amber', title: 'Locking the type forever is a trap', text: 'TurboTenant and TenantCloud don’t let you change it later. Owners do convert houses into rooms or floors, so the redesign keeps “Renting rooms separately?” one tap away.' },
            { tag: 'Differentiator', tone: 'green', title: 'Nobody documents auto-creating the unit', text: 'Everywhere it’s documented, units are typed one at a time. Creating the unit for a home, and generating a building’s units from a count, is where Rentesy can be faster than all five.' },
            { tag: 'Borrowed', tone: 'green', title: 'Setup should lead to the tenant', text: 'RentRedi collects the tenant inside setup, and TurboTenant moves straight to the lease. The Ready screen points to “Add tenant and lease”, without payments set up first.' },
          ],
        },
      ],
    },

    {
      id: 'people',
      label: 'Who it’s for',
      eyebrow: 'Imagined personas',
      title: 'Two landlords, two paths',
      lede: 'One person for the single-home path, one for the multi-unit path. Imagined from the walkthrough and competitor research, not from interviews.',
      blocks: [
        {
          type: 'personas',
          note: 'Names and details are fictional. They’d be replaced by real findings after talking to landlords.',
          items: [
            {
              name: 'Kavitha, the accidental landlord',
              who: '46 · Hyderabad · 1 house and 2 flats · rent comes by UPI',
              line: 'Wants her rentals in one place without learning property-management words.',
              color: 'blue',
              rows: [
                ['Wants', 'To add a house in plain words, and record her current tenant first.'],
                ['Struggles with', '“Units” and “property class”; bank KYC before seeing any value.'],
                ['Shaped', 'The single-home path: unit created automatically, Ready screen points to her tenant.'],
              ],
            },
            {
              name: 'Arjun, the PG operator',
              who: '31 · Bengaluru · 1 building, 24 rooms · tenants change monthly',
              line: 'Wants every room set up in one go, numbered the way his building is.',
              color: 'violet',
              rows: [
                ['Wants', 'Rooms 101, 102… created together, numbered the way his building is; one rent for all, edited per room.'],
                ['Struggles with', 'Typing 24 units one by one; tools that can’t change type later.'],
                ['Shaped', 'The multi-unit path: a generator with count, numbering and shared rent.'],
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'redesign',
      label: 'The redesign',
      eyebrow: 'The redesign',
      title: 'The property type decides the form',
      lede: 'Three steps, then a screen that says what to do next. Pick a screen to see it.',
      blocks: [
        {
          type: 'walkthrough',
          site: 'Rentesy manager portal',
          items: [
            { title: 'Step 1: What are you adding?', text: 'Six real-world types replace “class” and “type”. Each card says how many units it becomes, and a banner confirms: “We create 1 rentable unit for you”.', image: type },
            { title: 'Step 2: Where is it?', text: 'Country, then PIN code fills city and state. The property name defaults to the street address. The summary on the right builds up as you go.', image: location },
            { title: 'Step 3: Set the rent (a house)', text: 'The whole house is one rentable unit, with “Renting rooms separately?” for owners who split it. The side card shows what a tenant pays to move in.', image: rent },
            { title: 'Step 3: Set up the units (a building)', text: 'Pick a numbering pattern, a count and one rent. Every unit is generated at once, previewed in a table you can edit row by row.', image: units },
            { title: 'Done: ready to lease', text: 'No dead end. The property is “Vacant · Ready to lease”, with next steps: add a tenant and lease (recommended), collect rent online and add photos (both optional).', image: ready },
            { title: 'Overview, now in agreement', text: 'The overview now agrees with the property page and the setup checklist: one house, one status.', image: overview },
          ],
        },
      ],
    },

    {
      id: 'details',
      label: 'The details',
      eyebrow: 'The details',
      title: 'Small decisions that remove the dead ends',
      blocks: [
        {
          type: 'findings',
          title: 'Visible in the screens',
          items: [
            { title: 'Payments made optional', text: 'Leases work without online payments. “Collect rent online” is an optional next step, not a gate before a property even exists.' },
            { title: 'Draft saved, always', text: '“Draft saved” and “Save and exit” sit in the header of every step, so leaving halfway never loses work.' },
            { title: 'A summary that builds beside the form', text: 'Type, units, location and rent fill in as each step is answered, so landlords can see exactly what will be created.' },
            { title: 'An escape hatch, not a lock', text: '“Renting rooms separately?” lets a house become several units later, avoiding the trap of tools that lock the type forever.' },
            { title: 'Movers aren’t forgotten', text: '“Import all your properties from a spreadsheet” sits on step 1 for landlords coming from another tool.' },
            { title: 'Money shown in landlord terms', text: '“Tenant pays to move in: ₹1,80,000” and “Monthly rent when fully let: ₹1,76,000” turn form fields into numbers owners care about.' },
          ],
        },
      ],
    },

    {
      id: 'outcome',
      label: 'Outcome',
      eyebrow: 'The outcome',
      title: 'Every property is created ready to lease',
      blocks: [
        {
          type: 'metrics',
          note: 'From my comparison of the current flow and the redesign. Design results, not measured with landlords yet.',
          rows: [
            { label: 'Steps to add a house', before: '4, then a dead end', after: '3, then next steps' },
            { label: 'Fields to a rentable house', before: '15', after: '9' },
            { label: 'Properties with 0 units', before: 'Possible', after: 'Impossible' },
            { label: 'Status across screens', before: 'Contradicts itself', after: 'One status' },
            { label: 'Leases before bank KYC', before: 'Locked', after: 'Allowed' },
          ],
        },
        {
          type: 'impact',
          noteConfirm: false,
          items: [
            { value: '15 → 9', label: 'Fields to a rentable house', text: 'Six fewer questions before a property can be leased.', kind: 'Design result' },
            { value: '4 → 3', label: 'Steps to add a house', text: 'And a Ready screen instead of a dead end.', kind: 'Design result' },
          ],
        },
        {
          type: 'list',
          items: ['What I would measure: share of properties saved with 0 units (target: none).', 'Median time to create a property.', 'Share of new properties with a lease within 7 days.'],
        },
      ],
    },

    {
      id: 'next',
      label: 'What’s next',
      eyebrow: 'What’s next',
      title: 'Parked for the next iteration',
      blocks: [
        {
          type: 'cards',
          items: [
            { tag: 'Next iteration', tone: 'blue', title: '“Vacant or occupied?” may be the real fork', text: 'Many Indian landlords onboard homes that already have tenants. Worth testing as a question on the Ready screen.' },
            { tag: 'Idea to explore', tone: 'violet', title: 'Start from the lease document', text: 'Rentesy’s Super AI already imports spreadsheets. Accepting a rent agreement PDF would make that shortcut useful for one-property landlords too.' },
            { tag: 'Before building', tone: 'amber', title: 'Talk to real landlords', text: 'Replace Kavitha and Arjun with what landlords actually say, and test the type-first step with both kinds of owner.' },
          ],
        },
      ],
    },
  ],
};

export default rentesy;
