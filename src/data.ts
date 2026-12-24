// Content for Fig. 1, "the path so far". Edit this file to add or change what appears on the map.
//
// The map is drawn like a railway map:
//  - TRACKS are the lines. The B.Sc. is the trunk; the engineering track and the research tracks branch off it.
//  - SPANS are periods you can click: the degree (drawn as the education track itself) and the job roles
//    (drawn as brackets under the engineering track).
//  - NODES are the stations: projects, placed on their track at the time they happened.

export type TrackId = 'auth' | 'multi' | 'bias' | 'edu' | 'tool' | 'eng'
export type TrackKind = 'edu' | 'eng' | 'research'

export interface Track {
  id: TrackId
  label: string
  kind: TrackKind
  /** Start and end as fractional years (2024.5 = mid-2024); `to: null` means it is still going. */
  from: number
  to: number | null
  /** Where this track leaves another one (drawn as a rounded bend), with a short caption. */
  branch?: { from: TrackId; label: string }
  /** For the education track: the span whose details it shows when selected. */
  span?: string
}

interface Detail {
  id: string
  label: string
  /** Shorter label used where the full one doesn't fit (mostly phones). */
  short?: string
  /** First line of the detail panel: what it is, where, and when. */
  when: string
  text: string
  pts: string[]
}

export interface PathSpan extends Detail {
  kind: 'edu' | 'role'
  from: number
  to: number | null
}

export interface PathNode extends Detail {
  track: TrackId
  /** Position on the timeline, as a fractional year. */
  year: number
  /** Id of the role span this project was done in. */
  within?: string
  /** A smaller project: drawn as a minor stop, labelled only where there's room (else on hover or selection). */
  minor?: boolean
}

/** Listed top to bottom as they appear on wide screens. */
export const TRACKS: Track[] = [
  { id: 'eng', label: 'Engineering', kind: 'eng', from: 2023.08, to: null, branch: { from: 'edu', label: 'first job' } },
  { id: 'tool', label: 'Tooling', kind: 'eng', from: 2026.6, to: null, branch: { from: 'eng', label: 'building for builders' } },
  { id: 'edu', label: 'Education', kind: 'edu', from: 2019.0, to: 2024.0, span: 'bsc' },
  { id: 'bias', label: 'Bias & fairness', kind: 'research', from: 2024.0, to: null, branch: { from: 'edu', label: 'thesis' } },
  { id: 'multi', label: 'Vision', kind: 'research', from: 2026.2, to: null },
  { id: 'auth', label: 'Authorship', kind: 'research', from: 2026.6, to: null },
]

export const SPANS: PathSpan[] = [
  { id: 'bsc', kind: 'edu', from: 2019.0, to: 2024.0, label: 'B.Sc., Software Engineering', short: 'B.Sc., SUST', when: 'Education · SUST · 2019–2024',
    text: 'Undergraduate degree at Shahjalal University of Science and Technology (session 2018–22, completed in 2024 after COVID-19 closures).',
    pts: ['Graduated with a CGPA of 3.77 out of 4.00, one of 3 students out of 51 with grade A',
      'Coursework in machine learning, artificial intelligence, data science, statistics and probability, calculus, and linear and abstract algebra',
      'Undergraduate thesis on gender bias detection in Bengali text, which became the WoNBias dataset'] },
  { id: 'assoc', kind: 'role', from: 2023.08, to: 2023.55, label: 'Associate SE', when: 'Role · Vivasoft (also my university internship) · Feb–Jul 2023',
    text: 'My first engineering role, building front-end features for client products while still at university.',
    pts: ['Built about 60% of the component library of Klikit, a restaurant management platform',
      'Built the time-slot view and image uploader for its Menu v2',
      'Left the role to complete the final year of my B.Sc.'] },
  { id: 'l1', kind: 'role', from: 2024.17, to: null, label: 'Software Engineer L-1, Vivasoft', short: 'SE L-1, Vivasoft', when: 'Role · Vivasoft · Mar 2024–present',
    text: 'Front-end engineer delivering React, Next.js and TypeScript applications to international ad tech and fintech clients, fully remote. I now lead front-end work for Azerion’s ad tech platforms.',
    pts: ['Build shared component libraries and design systems, and lead build-tool migrations, across client projects',
      'Built role-based access control, multi-step workflows and interactive data visualizations; improved component rendering performance by 25%',
      'Led NetCapital’s front-end team of 2 junior developers from Sep 2025',
      'Review code, mentor junior developers, and work directly with client teams on requirements and delivery'] },
]

export const NODES: PathNode[] = [
  { id: 'klikit', track: 'eng', year: 2023.3, within: 'assoc', label: 'Klikit', when: 'Project · Vivasoft (Associate SE) · Feb–Jul 2023',
    text: 'A platform where restaurants manage their menus and their online orders from several delivery apps in one place.',
    pts: ['Built the time-slot view for Menu v2: a colour-coded week that shows when each menu is available',
      'Built the image uploader for menu items: up to 8 photos, resized automatically during upload',
      'Built about 60% of its component library, including a tooltip, a dropdown, file inputs and a nested sidebar'] },
  { id: 'weselect', track: 'eng', year: 2024.2, within: 'l1', minor: true, label: 'WeSelect', when: 'Project · Vivasoft (SE L-1) · 2024',
    text: 'A campaign and data analysis application.',
    pts: ['Built the applicant tracking (ATS), campaign, company and user features',
      'Built with Next.js, Tailwind CSS and RTK Query'] },
  { id: 'vivakits', track: 'eng', year: 2024.35, within: 'l1', label: 'VivaKits', when: 'Project · Vivasoft (SE L-1) · Mar–Jun 2024',
    text: 'An open-source React component library, started for PiHR alongside it and published on npm as vivakit.',
    pts: ['Designed and published accessibility-compliant components: Input, Select, OTP, Skeleton and Switch',
      'Wrote full API documentation so other teams could adopt the components directly',
      'Built with React, TypeScript and Tailwind CSS'] },
  { id: 'pihr', track: 'eng', year: 2024.6, within: 'l1', label: 'PiHR', when: 'Project · Vivasoft (SE L-1) · May–Oct 2024',
    text: 'Front-end work on an HR and payroll SaaS platform.',
    pts: ['Integrated more than 60 reports across HR modules using a micro-frontend architecture with shared component libraries',
      'Built schema-based form validation, keeping data integrity consistent across modules',
      'Built English, Bangla and Arabic support, including right-to-left layouts that leave left-to-right views intact'] },
  { id: 'circle', track: 'eng', year: 2024.71, within: 'l1', minor: true, label: 'Circle', when: 'Project · Vivasoft (SE L-1) · Jul–Nov 2024',
    text: 'A location-based social media platform built around collections.',
    pts: ['Built account management, including the account deletion flow',
      'Built the support, policy and child-safety pages, and a report-account form with validation',
      'Built with Next.js and Tailwind CSS'] },
  { id: 'piutil', track: 'eng', year: 2024.96, within: 'l1', minor: true, label: 'Pi-Utilities', when: 'Project · Vivasoft (SE L-1) · Nov 2024–Feb 2025',
    text: 'An office management system for meal services and workplace allocation.',
    pts: ['Refactored the meal management module, improving rendering performance by 25%',
      'Built a floor management module with Leaflet.js covering building locations, floorplans and seating',
      'Made seats and workspaces assignable directly on an interactive floorplan'] },
  { id: 'kothon', track: 'eng', year: 2025.25, within: 'l1', minor: true, label: 'Kothon AI', when: 'Project · Vivasoft (SE L-1) · Mar–Apr 2025',
    text: 'A platform that analyses customer service calls, detecting agent and customer sentiment from the recordings.',
    pts: ['Built a secure multi-file upload to AWS S3 that takes 100+ call recordings at once',
      'Built sentiment dashboards in Highcharts so managers can spot trends and training needs',
      'Built customizable PDF reports of sentiment metrics and call summaries with react-pdf'] },
  { id: 'xsolla', track: 'eng', year: 2025.37, within: 'l1', minor: true, label: 'Xsolla', when: 'Project · Vivasoft (SE L-1) · May 2025',
    text: 'Web pages for Xsolla, a global platform for game monetization and distribution.',
    pts: ['Built responsive, pixel-perfect pages from high-fidelity designs',
      'Integrated the Strapi CMS so pages are driven by content editors',
      'Helped supervise releases for smooth deployments and quick fixes'] },
  { id: 'netcap', track: 'eng', year: 2025.65, within: 'l1', label: 'NetCapital', when: 'Project · Vivasoft (SE L-1) · Aug 2025–Mar 2026',
    text: 'Front-end architecture for NetCapital, Azerion’s in-house multi-tenant invoice financing platform. I led the front-end team of 2 junior developers from Sep 2025.',
    pts: ['Built the financing order lifecycle, application approval, multi-account management and settlement workflows on double-entry accounting',
      'Connected the interface to an AI model pipeline that renders predictive outputs on real-time data, and built reusable geospatial visualization modules',
      'Led code reviews, technical mentoring and deployment management for the team'] },
  { id: 'imp', track: 'eng', year: 2026.25, within: 'l1', label: 'Improve Digital', when: 'Project · Vivasoft (SE L-1) · Apr 2026–present',
    text: 'Leading the front-end modernization of an ad tech platform’s Console, Publisher and Marketplace products.',
    pts: ['Migrated Webpack to Vite and npm to Bun, cutting build time by 75%, and moved styling from Bootstrap to a prefixed Tailwind system across 2 platforms',
      'Authored 49 shared React building blocks, including a data table that replaced jQuery DataTables in 15+ modules, while cutting the codebase by a net ~7k lines',
      'Made one token file drive every colour and font size, checked by 13 automated accessibility and style tests',
      'Loaded only the chart types in use instead of the full 605 kB library, cut the main font file by 60%, and made the Console work under a strict Content Security Policy'] },
  { id: 'azui', track: 'tool', year: 2026.63, within: 'l1', label: 'az-ui-components', short: 'UI library', when: 'Project · Vivasoft (SE L-1) · Aug 2026–present',
    text: 'The UI library shared by three of Azerion’s ad tech platforms. I started it, and now co-develop it with a small team.',
    pts: ['Created 4 of its 5 packages: navigation, base components, sign-in pages and design tokens',
      'Built 4 complete sign-in pages, and one typed token source that feeds both Ant Design and Tailwind',
      'Made the components work under a strict Content Security Policy, with tests that guard it',
      'Now building its next set of blocks: an error page, a stat card and a filter bar'] },
  { id: 'plinth', track: 'tool', year: 2026.82, within: 'l1', label: 'Plinth', when: 'Project · Azerion internal tools · Oct 2026–present',
    text: 'A design system, a rule checker and an AI build process in one, so internal tools look and behave the same. Used in 3+ projects, and planned for all of Azerion’s internal tools.',
    pts: ['A 7-stage process where a script, not the AI, decides whether a stage has passed',
      'One source of design tokens for Ant Design, MUI, Tailwind, plain CSS and Figma, which refuses colours that are hard to read',
      '8 page types, 29 numbered rules, and reviewers that never see the builder’s notes',
      '155 automated tests, and a 13-task benchmark for the AI’s output'] },
  { id: 'automation', track: 'tool', year: 2026.9, within: 'l1', label: 'Automation', when: 'Project · Vivasoft (SE L-1) · Nov 2026–present',
    text: 'If a step is repeated and has clear rules, a script should do it and a person should approve it.',
    pts: ['Built the first version of the UI library’s release tool, tested against a fake GitLab so no test can publish by accident',
      'Added a browser speed test to merge requests that logs in and measures only the key pages a change affects',
      'Built a Claude Code command that plans, builds and reviews Console screens against its design system',
      'Set up the UI library’s shared workspace for AI agents from the company template, with checks that run before an agent hands work back'] },
  { id: 'queslog', track: 'tool', year: 2026.94, minor: true, label: 'ques-log', when: 'Personal project · Dec 2026',
    text: 'A Claude Code plugin that frames your own questions in long sessions, lists them, and jumps back to any of them.',
    pts: ['Published under the MIT licence and installable from its own marketplace',
      'Strips terminal control characters from messages; 10 stress tests feed it hostile input',
      'Built with TypeScript'] },
  { id: 'wonbias', track: 'bias', year: 2025.3, label: 'WoNBias', when: 'Research · Bias & fairness · Published at GeBNLP 2025 (co-located with ACL 2025)',
    text: 'A dataset for classifying bias and prejudice against women in Bengali text, which grew out of my undergraduate thesis.',
    pts: ['Began as a thesis on gender bias detection with a fine-tuned BanglaBERT model; my team built the first 11,000+ entries',
      'After graduating, I mentored 2 junior students who extended it to 31,484 entries from social media, blogs, news, surveys and focus groups',
      'I led dataset design, model evaluation and manuscript drafting for the published paper'] },
  { id: 'bias', track: 'bias', year: 2026.55, label: 'Bias vs personalization', short: 'Bias vs personal.', when: 'Research · Bias & fairness · Ongoing',
    text: 'A study of how LLMs write Bangla bedtime stories when asked to personalize them, measured against a corpus of human-written stories built for it.',
    pts: ['Generates stories personalized by the parent’s role and the child’s gender',
      'Aims to separate legitimate personalization from stereotyped bias in the generated stories',
      'Built the human reference: a corpus of Bangla children’s stories (chotoder golpo), extracted with OCR from PDF books',
      'Builds on the bias work begun with WoNBias'] },
  { id: 'meme', track: 'multi', year: 2026.54, label: 'Meme clustering', short: 'Memes', when: 'Research · Vision · Jul 2026 · Submitted to a conference',
    text: 'An unsupervised method that groups memes by meaning, combining what an image shows with the text in and about it.',
    pts: ['Clustered 22,842 memes by fusing CLIP image features, generated captions and OCR-extracted text, then tested with K-Means and HDBSCAN',
      'Adding captions raised the K-Means silhouette score from 0.387 to 0.621, the strongest single improvement',
      'Weight experiments showed fusion helps only when balanced: too much OCR weight made the HDBSCAN clusters collapse'] },
  { id: 'artwork', track: 'multi', year: 2026.85, minor: true, label: 'Artwork Style Explorer', short: 'Artwork styles', when: 'Project · Vision · Nov 2026',
    text: 'Can a model rediscover art movements without being told? Clusters about 10,000 WikiArt paintings, with a live app to explore the result.',
    pts: ['CLIP embeddings match the real styles far better than raw pixels (ARI 0.189 against 0.019)',
      'Most mixed clusters group paintings by subject or medium rather than by movement',
      'The app guesses an uploaded picture’s subject and style from its 15 nearest paintings: right first time for 81% and 58% in leave-one-out tests'] },
  { id: 'torn', track: 'multi', year: 2026.29, label: 'Torn Bangla Letters', short: 'Torn letters', when: 'Research · Vision · Apr–Dec 2026',
    text: 'Recognising handwritten Bangla letters from torn pieces of paper, without putting the pieces back together.',
    pts: ['A model that reads all the pieces together is right 94.7, 93.7 and 92.3% of the time on 2, 3 and 4 pieces, against 95.8% on whole letters',
      'That matches perfect reassembly; a model trained only on whole letters drops to 31.6% on one of two pieces',
      'Limits: the tears are simulated, with one training seed and one dataset; no real torn paper has been tested yet'] },
  { id: 'medrank', track: 'multi', year: 2026.95, label: 'med_rank', when: 'Research · Vision · Dec 2026–present',
    text: 'Accurate, but for whom? Choosing a chest X-ray model that spots fluid around the lung, by more than its accuracy. Not for clinical use.',
    pts: ['Trained and compared models on NIH ChestX-ray14 (112,120 images, 30,805 patients), with no patient in both training and test',
      'A hard safety rule on the worst-served group runs before any ranking, so a cheap model can’t make up for missed diagnoses',
      'ResNet-18 was chosen over ResNet-50 despite a slightly lower test AUROC (0.808 against 0.816): it is better calibrated and about 3× faster'] },
  { id: 'accused', track: 'auth', year: 2026.65, label: 'Accused by Default', short: 'Accused', when: 'Research · Authorship · Aug–Dec 2026',
    text: 'Choosing an AI-text detector when false accusations, cost and explanations matter, not only accuracy.',
    pts: ['Compared Logistic Regression, Linear SVM, XGBoost and DistilBERT on 3,000 texts from the RAID benchmark; at the default threshold DistilBERT caught 98.3% of AI texts but falsely accused 18.0% of human authors',
      'TOPSIS and fuzzy TOPSIS, two ways of ranking options on several criteria at once, both chose Logistic Regression over 7 criteria and put DistilBERT last',
      'On a kind of writing left out of training, detectors falsely accused up to 77% of human texts; refitting the threshold on 20 human texts brought each to about 5%'] },
  { id: 'choto', track: 'auth', year: 2026.85, label: 'Chotogolpo: AI vs human', short: 'Chotogolpo', when: 'Research · Authorship · Ongoing',
    text: 'Telling AI-written Bangla short stories (chotogolpo) apart from human-written ones.',
    pts: ['Uses stylometric methods to find writing patterns that set LLM-generated stories apart from human ones',
      'Extends my English human vs AI text work to Bangla, a low-resource setting',
      'Focuses on literary short fiction rather than question-answer text'] },
]

/**
 * The time axis is not linear: each knot is [year, distance along the axis]. The quiet years 2019–2022 are
 * squeezed together (shown with a ≈ break); 2024, with the most engineering stops, and 2026, the busiest research
 * year, get the most room. The last knot must stay ahead of today, or the "today" line sticks to the map's edge:
 * add a year here (and to TICKS) before it runs out.
 */
export const AXIS: [number, number][] = [[2018.4, 0], [2023, 0.6], [2024, 1.3], [2025, 2.85], [2026, 3.85], [2027, 6.25], [2028, 6.95]]
export const AXIS_BREAK = 2021.4
export const TICKS = [2019, 2023, 2024, 2025, 2026, 2027]
