// All site content lives here. Edit text, links and case studies in this file.

// ⬇ Paste your Google Drive resume link here (sharing: "Anyone with the link can view").
//   While it's empty, the Resume pavilion and nav link show "coming soon".
export const RESUME_URL = "";

// ⬇ Which site model the homepage shows. "warm" is the burgundy-to-apricot model;
//   "original" is the first clay model (terracotta, sage, blue, sand, ochre), kept as a
//   backup in public/model/original and model/original. Switching this one line swaps
//   the renders, the hover lights, the click areas and the matching page colours.
export const MODEL_THEME: "warm" | "original" = "warm";

// Each building's colour (`color`, for the key plan and large marks), a darker
// text-safe version (`ink`, 4.5:1+ on the page and its header) and the soft wash
// at the top of its page (`tint`), per model.
const roomPalettes = {
  warm: {
    work: { color: "#6a1229", ink: "#6a1229", tint: "#f2dadd" },
    about: { color: "#c04e5c", ink: "#a23a4a", tint: "#f7dfe1" },
    play: { color: "#f0885e", ink: "#a84a26", tint: "#fce3d7" },
    contact: { color: "#f0a262", ink: "#93531a", tint: "#fdecd8" },
    resume: { color: "#4a0a10", ink: "#4a0a10", tint: "#eedbdb" },
  },
  original: {
    work: { color: "#b5603a", ink: "#944f30", tint: "#edddd1" },
    about: { color: "#6d7c4f", ink: "#5c6842", tint: "#e3e1d4" },
    play: { color: "#56709a", ink: "#4c6388", tint: "#e0dfdf" },
    contact: { color: "#9a7458", ink: "#7b5d46", tint: "#e9e0d6" },
    resume: { color: "#b48a2e", ink: "#7e6120", tint: "#ede3d0" },
  },
} as const;
const palette = roomPalettes[MODEL_THEME];

export type RoomKey = "work" | "about" | "play" | "contact" | "resume";

// One "room" per building on the site model. `key` must match the Blender export
// (public/model/light-<key>.webp + hotspots.json). Colours come from MODEL_THEME above.
export const rooms = {
  work: {
    number: "01",
    label: "Work",
    caption: "Selected case studies",
    href: "/work",
    ...palette.work,
    title: "Selected work",
    intro: "Case studies in designing for people navigating complex, high-stakes moments.",
  },
  about: {
    number: "02",
    label: "About",
    caption: "The architect turned designer",
    href: "/about",
    ...palette.about,
    title: "A little about me",
    intro: "Trained as an architect, now designing digital products — still obsessed with structure, space and detail.",
  },
  play: {
    number: "03",
    label: "Play",
    caption: "XR, Unity and side experiments",
    href: "/play",
    ...palette.play,
    title: "Play",
    intro: "Experiments in XR, gesture, voice and real-time 3D — where I try things before I know they'll work.",
  },
  contact: {
    number: "04",
    label: "Contact",
    caption: "Say hello",
    href: "/contact",
    ...palette.contact,
    title: "Let's talk.",
    intro: "Open to full-time roles, freelance projects, and coffee chats.",
  },
  resume: {
    number: "05",
    label: "Resume",
    caption: RESUME_URL ? "Opens in a new tab ↗" : "Coming soon",
    href: RESUME_URL,
    ...palette.resume,
    title: "Resume",
    intro: "",
  },
} satisfies Record<RoomKey, Room>;

type Room = {
  number: string;
  label: string;
  caption: string;
  href: string;
  color: string;
  ink: string;
  tint: string;
  title: string;
  intro: string;
};

// Order buildings are listed in (and tabbed through) on the homepage.
export const roomOrder: RoomKey[] = ["work", "about", "play", "contact", "resume"];
export const pageRooms: Exclude<RoomKey, "resume">[] = ["work", "about", "play", "contact"];

export const portfolio = {
  name: "Arpitha Prasad",
  hero: {
    headline: ["From building spaces", "to shaping", "experiences."],
    bio: "Designing digital products that help people navigate complexity — with an architect's eye and a coder's hands.",
    hint: "Hover a building to switch its lights on. Click to step inside.",
    hintTouch: "Tap a building to step inside.",
  },
  about: {
    paragraphs: [
      "I'm a product designer with an MS in Human-Computer Interaction from Pratt Institute. My background in architecture shapes how I approach design — with attention to structure, space, and detail.",
      "I care about the moments most people skip — the micro-interaction, the just-right spacing, the detail that makes something feel considered. I've also taught myself to code, because understanding the medium makes me a better designer.",
    ],
    facts: [
      { label: "Education", value: "MS HCI · Pratt Institute" },
      { label: "Background", value: "Architecture" },
      { label: "Based in", value: "New York City" },
      { label: "Status", value: "Open to full-time roles" },
    ],
  },
  contact: {
    email: "arpitha19.prasad@gmail.com",
    linkedin: "https://www.linkedin.com/in/arpitha-prasad19",
  },
  play: [
    {
      id: "living-pattern",
      name: "The Living Pattern",
      description: "Voice and hand-gesture web prototype for learning Tamil Nadu kolam.",
      tags: ["Gesture + voice", "Web prototype"],
    },
    {
      id: "creature-chase",
      name: "The Great Creature Chase",
      description: "AR scavenger hunt designed for an XR UX course.",
      tags: ["AR", "XR UX"],
    },
    {
      id: "one-room-many-lives",
      name: "One Room Many Lives",
      description: "VR spatial storytelling experience, from design document to Unity prototype.",
      tags: ["VR", "Unity"],
    },
    {
      id: "oden-stall",
      name: "Oden Stall",
      description: "A Spirited Away–inspired night-market scene built in Unity URP.",
      tags: ["Unity URP", "Environment"],
    },
  ],
};

// Tools listed in the footer's "Built with" row.
export const builtWith = ["Figma", "Blender", "Next.js", "React", "Tailwind CSS", "Framer Motion", "Vercel"];

// Case studies. Each one gets a page at /work/<slug>.
// Text in [square brackets] is a placeholder — replace it with your own.
// A screen or board exported from Figma into public/. `w`/`h` are the frame's
// size, so the page reserves the right space. Missing files show a labelled plate.
export type Figure = { src: string; alt: string; caption?: string; w: number; h: number; crisp?: boolean }; // crisp: serve the file as-is, no resizing

// An interactive figure drawn by app/components/cypher/CypherVisual.tsx.
export type VisualName = "survey" | "audit" | "follow" | "contrast" | "mode" | "layers" | "waveform" | "player" | "before-after" | "docs" | "drawn" | "principles" | "color-audit" | "heard";

export type ProjectLink = { kind: "figma" | "zeroheight" | "slides"; kicker: string; label: string; href: string };

export type CaseSection = {
  heading: string;
  body?: string | string[];
  points?: string[]; // short list under the body
  findings?: { title: string; body: string }[]; // numbered list of findings
  quote?: { text: string; cite: string };
  visuals?: VisualName[]; // interactive figures, shown after the text
  figures?: Figure[];
  links?: ProjectLink[]; // small outbound cards, shown last in the section
};

export type CaseStudy = {
  slug: string;
  sheet: string; // drawing-sheet number shown on the card
  name: string;
  title?: string; // page title, if different from the name
  description: string;
  tags: string[];
  color: string;
  hero?: Figure; // also used as the card image
  heroVideo?: { src: string; label: string }; // plays in place of the hero image (hero is its poster)
  cover?: { still: string; video: string }; // work-card cover: still scene, clip plays on hover
  card?: string; // static work-card image (takes priority over cover and hero)
  locked?: boolean; // true = card shows "coming soon" and goes nowhere; no page is built
  meta: { label: string; value: string }[];
  tldr?: { label: string; text: string }[];
  links?: ProjectLink[]; // outbound cards under the title block
  sections: CaseSection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "cypher",
    sheet: "A-104",
    name: "Cypher",
    title: "Slightly out of tune: a design system for SoundCloud",
    description:
      "SoundCloud had seven versions of its Follow button and one overworked orange. We tuned it into one system.",
    card: "/work/cypher/cover-sheet-v2.webp",
    links: [
      { kind: "figma", kicker: "Figma", label: "Cypher UI kit v1.2", href: "https://www.figma.com/design/ZhCOg7HFu2wwCyJAeREPpt" },
      { kind: "zeroheight", kicker: "zeroheight", label: "Cypher documentation", href: "https://zeroheight.com/6e6893db6/p/6983de-cypher" },
      { kind: "slides", kicker: "Figma Slides", label: "Pitch deck", href: "https://www.figma.com/slides/OqpnWjEhY93qvCmFrrDbx0" },
    ],
    tags: ["Design Systems", "Component Design", "Consumer Apps"],
    color: "#cc4302",
    hero: {
      src: "/work/cypher/poster-4k.webp",
      alt: "The Cypher album player, built from the UI kit's real components",
      w: 3840,
      h: 2160,
    },
    heroVideo: {
      src: "/work/cypher/cypher-ui-kit-4k.mp4",
      label: "The Cypher UI kit as an exploded drawing: color tokens, artwork, waveform and controls stack up, then collapse into the album player.",
    },
    meta: [
      { label: "Role", value: "Color, waveform, comments, players, media" },
      { label: "Timeline", value: "Sept to Dec 2026" },
      { label: "Team", value: "Yungwei (Amy) Chen, Chloe Dahan, Christina Lu, me" },
      { label: "Tools", value: "Figma, zeroheight" },
    ],
    tldr: [
      { label: "The question", text: "Can SoundCloud feel like one app and still feel like SoundCloud?" },
      { label: "My part", text: "100 primitives and 193 semantic tokens, the waveform, 11 comment components, five players, media and their zeroheight pages." },
      { label: "The answer", text: "Yes, if the system decides what things mean instead of copying what they look like." },
    ],
    sections: [
      {
        heading: "The question",
        body: [
          "Earlier this semester I rebuilt SoundCloud inside Porsche's design system. Everything came through except orange, which went neutral, and SoundCloud stopped feeling like SoundCloud. I left with a question: when does consistency start erasing identity?",
          "Cypher was my second try, a system built for SoundCloud from scratch by four of us. It's an unofficial redesign of the core listener experience on desktop web. A cypher is the circle where everyone gets a turn on the mic.",
        ],
      },
      {
        heading: "Listeners could hear it",
        body: "We surveyed 16 listeners. They called SoundCloud underground, niche and self-made. They also rated its consistency 2.9 out of 5. One said the comment overlay was annoying. Hold that thought.",
        visuals: ["survey"],
      },
      {
        heading: "The audit found the off notes",
        body: "We took the desktop site apart into 15 categories. Five problems kept coming up, and each one came down to the same thing: a decision nobody wrote down, made again on every page.",
        visuals: ["audit", "follow"],
      },
      {
        heading: "Why redesign, not just unify",
        body: [
          "Unifying meant picking one of the seven buttons and copying it everywhere. But a lot of what we found was wrong, not just mismatched, so copying it would spread the problems. And I'd already seen what perfect consistency did in Porsche.",
        ],
        quote: { text: "The audit decides what's wrong. The listeners decide what stays.", cite: "How we split the job" },
        visuals: ["principles"],
      },
      {
        heading: "Four layers and house rules",
        body: "Three principles held it together: easy to navigate, accessible (WCAG AA) and flexible. The guides are what make Cypher a system and not just a UI kit. They say what to call things, when to use them and how they behave.",
        visuals: ["layers"],
        links: [{ kind: "figma", kicker: "Figma", label: "Cypher UI kit v1.2", href: "https://www.figma.com/design/ZhCOg7HFu2wwCyJAeREPpt" }],
      },
      {
        heading: "Tuning orange",
        body: "Color was my part. The deconstruction showed what was off, so I started there.",
        points: [
          "Some contrast fixes were one pointer change. The comment bubble timestamp now points to color-text-secondary and reads at 5.0:1.",
          "Takeaway: a clear token name is tiny documentation.",
        ],
        visuals: ["color-audit", "contrast", "mode"],
      },
      {
        heading: "Finding the beat",
        body: "Dots beat LED, purely on looks. Then I split the waveform into parts, so every player shares the same pieces and Playback tokens. The hardest component got easier once it stopped being one component. To a screen reader the dots say nothing; what it hears is the time.",
        visuals: ["waveform"],
      },
      {
        heading: "Turning down the crowd noise",
        body: "I built 11 comment components, from a single dot to a full thread, and five players out of everything above. The team's favorite piece was the off switch: comments go away and the waveform stays. Remember the annoyed listener? Sorted. Comments that change during playback are never read out on their own either.",
        visuals: ["player"],
      },
      {
        heading: "Cutting a note",
        body: "When I merged into the team file, my Action button turned out to do the same job as an existing Badge. On a project about duplicate buttons, I'd made a duplicate button. I cut it.",
      },
      {
        heading: "Writing down the tuning",
        body: "Every zeroheight page I wrote follows one template: description, anatomy, size, usage, states and accessibility.",
        visuals: ["docs"],
        links: [{ kind: "zeroheight", kicker: "zeroheight", label: "Cypher documentation", href: "https://zeroheight.com/6e6893db6/p/6983de-cypher" }],
      },
      {
        heading: "Tuned for every listener",
        body: "Accessibility wasn't a last check. Each page ends with an accessibility tab: keyboard, screen reader, focus and contrast, then every WCAG criterion with a way to test it. Writing it changed the components. The waveform became a keyboard slider, and comment dots became one Tab stop instead of hundreds.",
        visuals: ["heard"],
      },
      {
        heading: "Drawing the parts",
        body: "I drew the pieces of Cypher that aren't boxes with text in them: the logo, the zeroheight covers and the waveform and comment pieces.",
        visuals: ["drawn"],
      },
      {
        heading: "In tune, still SoundCloud",
        body: "So, can SoundCloud feel like one app and still feel like SoundCloud? Yes, if the system decides what things mean instead of copying what they look like. In Porsche, function survived and identity shifted. In Cypher, function improved and identity stayed.",
        visuals: ["before-after"],
      },
      {
        heading: "If I did it again",
        body: [
          "SoundCloud had seven versions of its Follow button and one orange doing too many jobs. Cypher brings those decisions into one system while keeping the parts that make listening on SoundCloud feel familiar, like following the waveform and seeing what someone said at a specific moment in a track.",
          "Building the color tokens made me decide what orange was doing in each place we used it. Once those roles were clear, Listener and Artist mode could have distinct accents and still use the same components.",
          "I picked dots for the waveform because I liked how they looked. Writing the accessibility guidance made me think more carefully about how listeners find their way through a track, from knowing where they are to knowing when a comment appears. I’d bring those questions into the first sketches next time. I’d also document the Comments toggle while designing it. Writing down what it’s called, how someone knows whether it’s on and what changes when they use it helped me see how much of the interaction I’d left implicit in Figma.",
          "With the Figma kit and zeroheight docs in place, I’d put the player in front of listeners and see how easily they can jump to a specific moment, when they turn comments off and what makes them want to bring them back. I’d want to keep the feeling of finding a comment right as the beat drops, with the option to get lost in the track on your own.",
        ],
        links: [{ kind: "slides", kicker: "Figma Slides", label: "Pitch deck", href: "https://www.figma.com/slides/OqpnWjEhY93qvCmFrrDbx0" }],
      },
    ],
  },
  {
    slug: "path",
    sheet: "A-102",
    name: "Path",
    title: "Making career transitions feel guided",
    description: "A usability study and redesign of Path, helping people moving into software development feel oriented, confident and supported.",
    tags: ["Usability testing", "UX Design", "Career Tech"],
    color: "#4a6fa5",
    hero: {
      src: "/work/path/frame-16.webp",
      alt: "Redesigned Path screens: the checkpoint roadmap, coaching profile, onboarding and plans.",
      w: 2560,
      h: 1440,
    },
    meta: [
      { label: "Role", value: "UX research & design" },
      { label: "Timeline", value: "6 weeks" },
      { label: "Team", value: "4 UX designers" },
      { label: "Methods", value: "Moderated usability testing, affinity mapping" },
    ],
    tldr: [
      {
        label: "Problem",
        text: "People understood that Path was personalized, but couldn't see how it was guiding them. Next steps felt unclear, onboarding felt long, and coaching felt hard to trust.",
      },
      {
        label: "Approach",
        text: "We ran moderated usability tests with 8 people moving into software development, found five patterns across sessions, and redesigned the flows behind them.",
      },
      {
        label: "Outcome",
        text: "A usability report and redesign presented to Path. The client responded especially well to the trust-building, simpler onboarding and restructured roadmap.",
      },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "Path is a startup that helps early-career people move into software development through personalized roadmaps, guided activities and coaching. Its promise is personal guidance, but in practice users struggled to tell where they were, what to do next, and why the app was recommending it.",
          "Over six weeks, our team of four tested the product with people in the middle of a career transition and redesigned the parts that broke their trust. I planned the research, moderated sessions, led synthesis with the team, redesigned onboarding, the roadmap and the information architecture, and kept communication going with the client.",
        ],
      },
      {
        heading: "Research",
        body: [
          "We recruited 8 participants through a screener survey: self-taught developers, students, career switchers and people moving over from non-technical fields. Each joined a 30 to 40 minute, in-person moderated session with a high-fidelity prototype.",
          "We asked them to complete onboarding, explore their roadmap, use the coaching features and find their way between activities. Afterwards we affinity-mapped every session and ranked issues by how often they came up, how much they hurt confidence, how much they blurred progress, and how far they undercut Path's promise of personalization.",
        ],
        figures: [
          {
            src: "/work/path/frame-3.webp",
            alt: "Three screener survey charts: participants' current career background, job search satisfaction and confidence in their career direction.",
            caption: "Screener results: who we tested with and how they felt about their search.",
            w: 2048,
            h: 464,
          },
          {
            src: "/work/path/frame-4.webp",
            alt: "Affinity map grouping observations into coaching, plans and pricing, onboarding, roadmap and activities, and navigation.",
            caption: "Affinity map across all 8 sessions.",
            w: 2560,
            h: 1440,
          },
        ],
      },
      {
        heading: "What we found",
        body: "Most problems weren't on a single screen. They came from effort piling up across the experience, and from the app not explaining what it was doing.",
        findings: [
          {
            title: "Onboarding fatigue",
            body: "Onboarding felt long and repetitive: near-identical screens for ranking roles and industries, no sense of how long it would take, and no view of how answers shaped the roadmap.",
          },
          {
            title: "Unclear roadmap",
            body: "People couldn't tell where they were in the journey, what was relevant right now, or how recommendations tied back to what they'd said in onboarding.",
          },
          {
            title: "Low trust in coaching",
            body: "Coaching scored highest as an idea, but participants hesitated to book because they couldn't see who the coach was, how sessions worked or why they'd been matched.",
          },
          {
            title: "Hidden navigation",
            body: "The hamburger menu hid the roadmap, coaching and profile, so participants kept losing the parts of the app that mattered most.",
          },
          {
            title: "Confusing plans",
            body: "Tiers looked alike, locked features had no explanation, and nobody could tell whether upgrading would actually help.",
          },
        ],
        quote: {
          text: "It felt like more than 20 questions.",
          cite: "Participant, on onboarding",
        },
        figures: [
          {
            src: "/work/path/frame-1.webp",
            alt: "The five usability themes: navigation and discoverability, roadmap clarity, coaching trust, subscription transparency and onboarding fatigue.",
            w: 2560,
            h: 1440,
          },
        ],
      },
      {
        heading: "Onboarding",
        body: "We kept every question Path needs, but cut the effort it takes to answer them, and showed people what their answers were turning into.",
        points: [
          "A time estimate up front and a progress tracker that stays visible to the end",
          "Role and industry choices on one scrollable multi-select screen each, with optional role descriptions behind an info icon",
          "An “Undecided” option for people still exploring",
          "Work style, company size and location grouped into one “Ideal Work Setup” screen, with location search only for people open to relocating",
          "Drag-to-rank priorities in place of an open-ended text question, and an optional resume upload to fill in the rest",
          "A “Current Direction” summary and a screen explaining what Path analyses before it builds the roadmap",
        ],
        figures: [
          {
            src: "/work/path/frame-7.webp",
            alt: "Original onboarding: each role and industry on its own screen, ranked one at a time.",
            caption: "Before: one role per screen, ranked one by one.",
            w: 2560,
            h: 1268,
          },
          {
            src: "/work/path/frame-8.webp",
            alt: "Redesigned onboarding: roles and industries on single multi-select screens with a progress tracker and time remaining.",
            caption: "After: one screen each for roles and industries, with time remaining.",
            w: 2560,
            h: 1193,
          },
          {
            src: "/work/path/frame-9.webp",
            alt: "Original work-preference questions spread across several screens, ending in an open-ended priorities question.",
            caption: "Before: work preferences spread across screens, then an open text question.",
            w: 2560,
            h: 1193,
          },
          {
            src: "/work/path/frame-10.webp",
            alt: "Redesigned Ideal Work Setup screen, drag-to-rank priorities and optional resume upload.",
            caption: "After: one Ideal Work Setup screen, drag-to-rank priorities and resume upload.",
            w: 2560,
            h: 1103,
          },
          {
            src: "/work/path/frame-5.webp",
            alt: "Original onboarding start and completion screens with no time estimate and a generic congratulations message.",
            caption: "Before: no time estimate, and a generic finish.",
            w: 2560,
            h: 1482,
          },
          {
            src: "/work/path/frame-6.webp",
            alt: "Redesigned start screen with a five-minute estimate, a Current Direction summary and a roadmap-building screen.",
            caption: "After: a time estimate, a summary of their direction, and what Path does with it.",
            w: 2560,
            h: 1268,
          },
        ],
      },
      {
        heading: "Roadmap",
        body: "The old dashboard tried to show everything at once. We reframed the roadmap as a journey of checkpoints, from Basecamp to Summit, and gave each screen one job.",
        points: [
          "Checkpoints marked completed, current or locked, so people always know where they stand",
          "A “Current Checkpoint” card that points to the next action",
          "An “Active Snapshot” of matched companies, open roles and skills to work on",
          "The overview separated from the detailed journey to cut information density",
        ],
        figures: [
          {
            src: "/work/path/frame-11.webp",
            alt: "Original long-scrolling dashboard next to the redesigned Basecamp and Journey screens with checkpoints and progress.",
            caption: "Before and after: the dashboard becomes Basecamp and a checkpoint Journey.",
            w: 2560,
            h: 1438,
          },
        ],
      },
      {
        heading: "Coaching",
        body: "People liked the idea of a coach but not booking a stranger. We put the trust signals they asked for in front of every decision to schedule, message or pay.",
        points: [
          "A coach profile with name, role, ratings and specialties",
          "Outcome stats and the reason for the match, before anyone commits",
          "Session descriptions, hosts and spots left on group sessions",
          "Prices and plan context shown inline, no longer hidden in a tooltip",
        ],
        figures: [
          {
            src: "/work/path/frame-12.webp",
            alt: "Original coaching screen annotated with missing coach identity, unexplained sessions and hidden pricing.",
            caption: "Before: an anonymous coach and sessions without context.",
            w: 2202,
            h: 876,
          },
          {
            src: "/work/path/frame-13.webp",
            alt: "Redesigned coaching screen with Sarah Reeves' profile, ratings, matching reason, session details and inline pricing.",
            caption: "After: a real coach, a reason for the match, and prices up front.",
            w: 2560,
            h: 876,
          },
        ],
      },
      {
        heading: "Navigation",
        body: "We replaced the hamburger menu with a bottom nav bar for the four places people return to most: Basecamp, Journey, Coaching and Profile, and reorganized the information architecture around it.",
        figures: [
          {
            src: "/work/path/frame-14.webp",
            alt: "Old hamburger menu beside the new bottom navigation bar and the suggested information architecture.",
            caption: "From hamburger menu to bottom nav, with the suggested information architecture.",
            w: 3850,
            h: 2160,
          },
        ],
      },
      {
        heading: "Plans and pricing",
        body: "We rebuilt the plan page so each tier explains itself and the differences do the comparing for you.",
        points: [
          "A clear “Your plan” label and a one-line summary of each tier",
          "Locked features shown with a lock and strikethrough",
          "Small comparison tags like “vs 2/day in Free”",
          "A “Most popular” tier, a free trial and quotes from our sessions",
        ],
        figures: [
          {
            src: "/work/path/frame-15.webp",
            alt: "Original plan options with no detail beside the redesigned Free, Plus and Pro plan cards.",
            caption: "Before and after: three tiers that explain themselves.",
            w: 2560,
            h: 843,
          },
        ],
      },
      {
        heading: "Outcome",
        body: [
          "We delivered a detailed usability report and presented the redesign to the Path team. They responded especially well to the trust-building in coaching, the simpler onboarding and the restructured roadmap.",
          "Participants also asked for community, networking and ways to keep each other accountable. Those are where I'd take Path next.",
        ],
      },
      {
        heading: "What I learned",
        points: [
          "Trust shapes usability. People weren't only asking whether a feature worked, but whether the app understood them and could realistically get them there.",
          "Most friction came from effort piling up and from the app not explaining itself, not from any single screen.",
          "Usability testing shows behavior patterns across a whole product, not just friction on one screen.",
        ],
      },
    ],
  },
  {
    slug: "firstspark",
    sheet: "A-101",
    locked: true,
    name: "FirstSpark",
    description: "Designing confidence for first-gen immigrants navigating the U.S. financial system.",
    tags: ["UX Design", "Financial Services"],
    color: "#c4622d",
    meta: [
      { label: "Role", value: "[Your role]" },
      { label: "Timeline", value: "[Duration]" },
      { label: "Team", value: "[Team / solo]" },
      { label: "Tools", value: "[Figma, …]" },
    ],
    sections: [
      { heading: "Overview", body: "[One paragraph: what FirstSpark is, who it's for, and the outcome.]" },
      { heading: "The problem", body: "[What makes the U.S. financial system hard for first-generation immigrants?]" },
      { heading: "Research", body: "[Who you talked to, what you learned, the insight that changed direction.]" },
      { heading: "Design process", body: "[Key iterations and the decisions behind them.]" },
      { heading: "Outcome", body: "[Final design, results, and what you'd do next.]" },
    ],
  },
  {
    slug: "krush",
    sheet: "A-103",
    locked: true,
    name: "Krush",
    title: "We matched. Now what?",
    description:
      "Krush, an Asian and Asian-diaspora centered dating app, is good at getting people matched. We looked at what happens after that.",
    tags: ["Client project", "UX research", "Dating"],
    color: "#b8406a",
    meta: [
      { label: "Role", value: "Design lead" },
      { label: "Timeline", value: "Aug to Dec 2026" },
      { label: "Team", value: "Emma Stephen, Madison Magnani, ShanShan Lai, Zeqian (Cherry) Li, me" },
      { label: "Client", value: "Krush, by Curelation, Co." },
    ],
    sections: [
      { heading: "Overview", body: "[Case study coming soon.]" },
    ],
  },
];
