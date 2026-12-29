// Every word the site shows, in English. The other languages follow this
// shape exactly: the type check fails when one of them misses an entry.
// The whole site speaks as "I".
export default {
  // The language tag of the pages, and the locale that formats dates.
  lang: 'en',
  dates: 'en-GB',
  openGraph: 'en_GB',
  // How this language names itself in the language switch.
  name: 'English',
  short: 'EN',

  site: {
    slogan: 'AI that fits the work, and proves it.',
    // One to three words from the slogan, strongest first. They carry the
    // buildings: the first is AI at work, the second the result, the third the plan.
    focus: ['work', 'proves', 'fits'],
    // A caption of two lines under each building, in reading order.
    story: [
      ['Find the steps', 'that suit AI.'],
      ['AI takes those steps.', 'A person still decides.'],
      ['Time the same process', 'again, and show the gap.'],
    ],
    // The same three, as the list shown where the captions do not fit.
    storyList: [
      { word: 'Fits.', text: 'Find the steps that suit AI.' },
      { word: 'Work.', text: 'AI takes those steps. A person still decides.' },
      { word: 'Proves.', text: 'Time the same process again, and show the gap.' },
    ],
    // The small labels inside the drawing.
    labels: { ai: 'AI', person: 'Person', saved: ['Time', 'saved'] },
    lead: 'I help enterprises put AI to work safely, one process at a time.',
    // Two or three sentences for the About section. While it is empty the
    // section and the links to it are left out.
    bio: 'I am a Staff Product Engineer with extensive experience rolling out enterprise AI at Tesco, one of the world’s largest retailers. I have led cross-team initiatives and multiple development teams, moving AI from ambition to secure, working delivery. I help organisations adopt AI that fits the work, and proves it.',
  },

  nav: {
    skip: 'Skip to content',
    home: 'home',
    main: 'Main',
    pages: 'Pages',
    services: 'Services',
    approach: 'Approach',
    insights: 'Insights',
    about: 'About',
    contact: 'Contact',
    site: 'Site',
    email: 'Email',
    top: 'Back to top',
    // The disclaimer at the end of every page.
    madeWithAi: 'This site is fully developed through AI automation.',
    book: 'Book a conversation',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    language: 'Language',
  },

  home: {
    eyebrow: 'Enterprise AI adoption, delivered securely and measured',
    measure: 'See how I measure',
    legend: 'One floor is one step, and its height is the time it takes. An illustration, not a measurement.',
    pause: 'Pause the animation',
    rules: {
      eyebrow: 'How I work',
      title: 'Three rules every engagement keeps.',
      items: [
        { name: 'No pilot without a baseline.', text: 'Before any tool is switched on, we time the process as it runs today.' },
        { name: 'No rollout without an owner.', text: 'Every step has a named person who approves it and can switch it off.' },
        { name: 'No claim without a measure.', text: 'We take the same number again. If it has not moved, we say so.' },
      ],
    },
    services: {
      title: 'Three ways to work together',
      lead: 'Each one starts from a process you already run, and ends with a number you can check.',
      outcome: 'You end up with',
      discuss: 'Discuss this',
      // In the order of the buildings: the plan, the work, the result.
      items: [
        {
          name: 'AI adoption strategy and implementation',
          text: 'Choose the few use cases worth backing, set the baseline, and take them into daily use.',
          results: ['A shortlist of use cases, ranked by value and risk', 'A baseline number for each one', 'A rollout plan with a named owner per step'],
        },
        {
          name: 'Secure AI delivery and value alignment',
          text: 'Put policy, testing and evidence in the pipeline, and tie each release to the value it should deliver.',
          results: ['Security and policy checks inside the pipeline', 'Evidence an auditor can read', 'A value measure on every release'],
        },
        {
          name: 'Team enablement',
          text: 'Give engineers and leaders working habits that last after I leave.',
          results: ['Working sessions on your own code and processes', 'Playbooks your teams keep and update', 'Leaders who can read the numbers'],
        },
      ],
    },
    approach: {
      title: 'Measure before you automate',
      steps: [
        { name: 'Time the work as it is', text: 'We agree on one process and one number, and record it before any tool is switched on.' },
        { name: 'Set where the tool stops', text: 'We write down which steps a person still owns, who approves, and how to turn the tool off.' },
        { name: 'Compare, then decide', text: 'We take the same number again. If it has not moved, we change the approach or stop.' },
      ],
      exhibit: 'Exhibit 1',
      exhibitTitle: 'One process, three times',
      plots: [
        { name: 'As it runs today', text: 'Every step timed. Pale floors suit AI.' },
        { name: 'With AI in place', text: 'Blue floors are AI. Black floors stay with a person.' },
        { name: 'Measured again', text: 'The same steps, timed again.' },
      ],
      note: 'An illustration of the method. It shows no client data.',
    },
    insights: { title: 'Latest thinking', all: 'All articles', draft: 'Draft' },
    about: { title: 'One person, accountable from baseline to result.' },
    talk: {
      title: 'Which process is too slow?',
      text: 'Tell me what it is and how long it takes today. I will tell you whether AI is a good fit, including when it is not.',
    },
  },

  articles: {
    title: 'Articles',
    description: 'Articles on enterprise AI adoption and secure AI delivery.',
    empty: 'The first articles are being written.',
    draft: 'Draft, not published',
    updated: 'Updated',
    // After the number of minutes: "9 min read".
    minutes: 'min read',
    // Names the table of contents.
    contents: 'In this article',
    all: 'All articles',
  },

  // The example case studies: their section on the homepage, their pages and their PDF.
  cases: {
    nav: 'Examples',
    eyebrow: 'Examples',
    home: {
      title: 'The same three rules, in three invented companies.',
      lead: 'The companies and their figures are invented. What they build on is real: published cases, linked in each example, and my own hands-on experience, whose details stay confidential.',
      all: 'About the three examples',
    },
    title: 'Three example case studies',
    description: 'Three invented companies, each with one process that AI could help with: incidents, maintenance notices and leave requests. Every example says who decides, what went wrong and what the numbers show.',
    disclaimer:
      'This is an illustrative example. The company and its figures are invented. The scenario draws on published cases and on lessons from my own work, and it does not describe any employer or client.',
    disclaimerAll:
      'These are illustrative examples. The companies and their figures are invented. The scenarios draw on published cases and on lessons from my own work, and they do not describe any employer or client.',
    label: 'Illustrative example',
    // Stands inside every infographic with invented figures, also when it is cut out and passed on.
    invented: 'Invented for this example',
    exhibit: (n: number) => `Exhibit ${n}`,
    read: 'Read the case study',
    all: 'All three examples',
    next: 'Next example',
    contents: 'In this case study',
    // The three rules of the homepage, as the names of the three facts.
    ledger: { baseline: 'Baseline', owner: 'Owner', measure: 'Measure' },
    ledgerTitle: 'How it keeps the three rules',
    who: { ai: 'AI', rule: 'Fixed rule', person: 'Person' },
    whoShort: { ai: 'AI', rule: 'Rule', person: 'Person' },
    stepsTitle: 'One floor is one step',
    messagesTitle: 'The same job, told twice',
    resultsTitle: 'After six months',
    results: ['Measure', 'Before', 'After'],
    publishedTitle: 'Published results',
    publishedNote: 'Real organisations, as they or their researchers report it',
    pdf: {
      title: 'All three, as a PDF to keep or pass on',
      text: 'The full text, every infographic and all the sources, on A4 pages.',
      link: 'Download the PDF',
      file: '/case-studies/three-ai-case-studies.pdf',
    },
    print: {
      kind: 'Example case studies',
      overview: 'Three companies, three rules',
      overviewLead: 'Every engagement I take on keeps three rules: a baseline, an owner and a measure. Each example shows how a company could keep them.',
      table: 'How they keep the three rules',
      how: 'How to read the drawings',
      howFloor: 'One floor of a building is one step of the work. Its colour shows who does it.',
      howWindow: 'Where a building stands for a count, one window is one of the things counted.',
      howInvented: 'This label marks every drawing with invented figures. Figures without it come from the published source named beside them.',
      sources: 'Sources',
      disclosure: 'These case studies were drafted with the help of Claude, an AI system made by Anthropic.',
      case: 'Example',
    },
  },

  notFound: {
    title: 'Page not found',
    heading: 'This page does not exist.',
    text: 'The address may be mistyped, or the page has moved.',
    link: 'Go to the homepage',
  },
};
