export type ProjectSection = {
  label: string;
  text: string;
};

export type ProjectMediaItem = {
  src: string;
  alt: string;
  aspect?: "landscape" | "portrait" | "square" | "phone";
  position?: string;
  caption?: string;
};

export type ProjectGalleryBlock = {
  type: "full" | "two-up" | "tool-composition";
  items: ProjectMediaItem[];
  surface?: "default" | "elevated";
};

export type ProjectData = {
  slug: "harpa" | "epli" | "skagi" | "heilsuvera" | "distica" | "velvera" | "sticky-frets";

  title: string;
  category: string;
  description: string;
  externalLink?: string;
  /** Shown as a large feature on the homepage; otherwise listed under More Work. */
  featured?: boolean;
  /** Independent work: shown under Independent Work on the homepage, not in the client lists. */
  personal?: boolean;
  /** One-line blurb for the More Work list. */
  summary?: string;
  role?: string[];
  technologies?: string[];
  cms?: string[];
  heroImage: ProjectMediaItem;
  intro?: string;
  compact?: boolean;
  sections: ProjectSection[];
  galleries: ProjectGalleryBlock[];
};

export const projects: ProjectData[] = [
  {
    slug: "heilsuvera",

    title: "Heilsuvera",
    category: "Interactive health tools · Web",
    description:
      "Interactive health tools for Iceland’s public health platform: assessments that editors configure in Umbraco, and calculators for blood pressure and BMI. One implementation serves many questionnaires, and every tool ends in a clear result with next steps.",
    externalLink: "https://www.heilsuvera.is/heilsuheimur/",
    featured: true,
    role: ["Frontend development"],
    cms: ["Umbraco"],
    compact: true,
    heroImage: {
      src: "/healthtest.webp",
      alt: "Heilsuvera configurable health assessment interface.",
      aspect: "landscape",
      position: "object-top",
    },
    intro:
      "Interactive health tools: configurable assessments and calculators.",
    sections: [
      {
        label: "Overview",
        text: "Heilsuvera is Iceland’s public health platform. Its Heilsuheimur (“health world”) section brings health information and interactive tools together, organised both by who you are (pregnancy, children, young people, adults, 60+, travellers) and by topic such as sleep, nutrition, exercise and dental health.",
      },
      {
        label: "Interactive tools",
        text: "The tools sit among the content as guided, hands-on features: a health test that returns free personalised recommendations once completed, calculators for blood pressure and BMI, and other focused health tools.",
      },
      {
        label: "Configurable assessments",
        text: "Interactive assessments can be configured through the Umbraco backend, allowing different questionnaires and content to be managed without creating a separate frontend implementation for each one.",
      },
      {
        label: "Calculators",
        text: "Calculators such as blood pressure and BMI combine user input, calculation logic and clear result states. Each returns an assessment of the values entered together with recommendations for what to do next.",
      },
      {
        label: "Audience",
        text: "The platform serves the general public in Icelandic, English, Polish and Spanish, so the tools have to be clear for people with very different needs.",
      },
    ],
    galleries: [
      {
        type: "tool-composition",
        items: [
          {
            src: "/healthtest.webp",
            alt: "Heilsuvera configurable health assessment with questions and guided form flow.",
            aspect: "landscape",
            position: "object-top",
            caption: "Configurable health assessment",
          },
          {
            src: "/blood_calc.webp",
            alt: "Heilsuvera blood pressure calculator interface with user input fields.",
            aspect: "portrait",
            position: "object-top",
            caption: "Blood pressure calculator",
          },
          {
            src: "/bmi.webp",
            alt: "Heilsuvera BMI calculator interface showing a focused calculator layout.",
            aspect: "portrait",
            position: "object-top",
            caption: "BMI calculator",
          },
        ],
        surface: "elevated",
      },
    ],
  },
  {
    slug: "skagi",

    title: "Skagi",
    category: "Financial platform · Web",
    description:
      "A corporate and investor platform where live market data arrives through the Keldan API, behind a wrapper layer, and is shown as charts and tables. The page renders first and the data follows, so nothing waits on a feed.",
    externalLink: "https://www.skagi.is",
    featured: true,
    role: ["Frontend development"],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prismic",
      "Keldan API",
      "Recharts",
    ],
    heroImage: {
      src: "/skagi_new.webp",
      alt: "Skagi financial platform interface with charts and live market information.",
      aspect: "landscape",
      position: "object-center",
    },
    intro: "Corporate and investor platform for a listed financial group.",
    sections: [
      {
        label: "Overview",
        text: "Skagi is a financial group listed on Nasdaq Iceland, made up of VÍS (insurance), Fossar (investment bank) and Íslensk verðbréf (funds and asset management). The website is the group’s corporate presence and its investor-relations home.",
      },
      {
        label: "Financial data",
        text: "Market data comes from the Keldan API, consumed through a wrapper layer rather than called directly from the browser. It retrieves and displays current market information: the share price with its one-year high, low and year-to-date change, market value, recent trades, and a table of the twenty largest shareholders that updates daily.",
      },
      {
        label: "Data visualization",
        text: "A six-month share price chart and the interface around it present the numbers clearly. The page itself renders up front while the live tables and charts load afterwards, so content is visible immediately and the data stays current.",
      },
      {
        label: "Content",
        text: "Content is managed in Prismic: pages, navigation and news, plus investor pages covering quarterly results, presentations, financial targets, governance documents and the annual report.",
      },
    ],
    galleries: [
      {
        type: "full",
        items: [
          {
            src: "/skagi_1.webp",
            alt: "Skagi’s website on a phone, showing the logo and menu, the mountain image, the headline ‘Nýtt afl á fjármálamarkaði’ and the introduction.",
            aspect: "phone",
            position: "object-top",
          },
        ],
        surface: "elevated",
      },
    ],
  },
  {
    slug: "harpa",

    title: "Harpa",
    category: "Cultural platform · Web",
    description:
      "The website for Reykjavík’s concert hall, where ticketing data flows in on its own. A custom Gatsby source plugin pulls events from the Tix API into the same data layer as the Contentful content, so the programme is never typed in twice.",
    externalLink: "https://www.harpa.is",
    featured: true,
    role: ["Frontend development"],
    technologies: ["GatsbyJS", "TypeScript", "Tailwind CSS", "Contentful"],
    heroImage: {
      src: "/harpa_new.webp",
      alt: "Harpa cultural platform shown on a laptop in a wide editorial composition.",
      aspect: "landscape",
      position: "object-center",
    },
    intro:
      "A concert hall website where ticketing data flows in automatically.",
    sections: [
      {
        label: "Overview",
        text: "The website for Harpa, Reykjavík’s concert and conference hall. It serves two audiences at once: visitors planning a concert or a day out, and organisations looking to hold conferences, meetings and events in the building.",
      },
      {
        label: "Structure",
        text: "The site is organised around four areas: the programme; visiting (opening hours, parking and transport, dining, tours, accessibility, tickets and gift cards); event hosting (halls and spaces, conferences, meetings, parties and room booking); and Harpa itself, from news and resident organisations to its sustainability policy and music grants.",
      },
      {
        label: "Live information",
        text: "Practical details stay front and centre: opening hours with an open-now indicator, a news feed, and direct routes into the programme and ticket sales. The site is available in Icelandic and English.",
      },
      {
        label: "Integration",
        text: "A custom Gatsby source integration connects the website with the Tix ticketing API. Event data is pulled into Gatsby’s data layer and sits alongside the Contentful content, automating event data and reducing manual content work.",
      },
      {
        label: "Content experience",
        text: "Contentful supports editorial content while the site provides access to event information and Harpa’s annual report.",
      },
    ],
    galleries: [
      {
        type: "full",
        items: [
          {
            src: "/harpa.webp",
            alt: "Harpa’s website on a phone, showing a colourful anniversary campaign with a large headline and a yellow call-to-action button.",
            aspect: "phone",
            position: "object-top",
          },
        ],
      },
    ],
  },
  {
    slug: "epli",

    title: "Epli",
    category: "E-commerce · Web",
    description:
      "A storefront and service hub for Apple’s distributor in Iceland. Every product line has its own buying flow, and trade-in, workshop and store information sit in the same experience as the shop.",
    externalLink: "https://www.epli.is",
    featured: true,
    heroImage: {
      src: "/epli.webp",
      alt: "Epli storefront experience featuring Apple products in a clean retail composition.",
      aspect: "landscape",
      position: "object-center",
    },
    intro:
      "A storefront and service hub for Apple in Iceland.",
    sections: [
      {
        label: "Overview",
        text: "Epli is Apple’s authorised distributor and service provider in Iceland, with stores in Reykjavík and Kópavogur and its own workshop. The website is both a storefront and a service hub.",
      },
      {
        label: "Commerce experience",
        text: "Each product line, from Mac and iPhone to iPad, Watch and AirPods, has its own overview, model pages and buying flow, reached through a mega menu and a cart. New and discounted products are flagged directly in the navigation.",
      },
      {
        label: "Trade-in",
        text: "A trade-in flow lets customers say which device they own, see its trade-in value and use it as credit towards a new Apple product.",
      },
      {
        label: "Service and stores",
        text: "Alongside shopping, the site covers the workshop and service pages, extended warranty and FAQ content, and today’s opening hours for each store.",
      },
    ],
    galleries: [],
  },
  {
    slug: "distica",

    title: "Distica",
    category: "Healthcare / E-commerce · Web",
    description:
      "A web shop and customer portal for a healthcare importer and distributor in Iceland.",
    summary:
      "Web shop and customer portal for a healthcare importer and distributor.",
    externalLink: "https://www.distica.is",
    compact: true,
    heroImage: {
      src: "/distica.webp",
      alt: "Distica homepage with branded boxes in a warehouse cage, a web shop button and a customer login.",
      aspect: "landscape",
      position: "object-top",
    },
    intro: "A web shop for a healthcare distributor.",
    sections: [
      {
        label: "Overview",
        text: "Distica imports, stores and distributes medicines, medical devices and health products in Iceland, supplying pharmacies, healthcare institutions, laboratories, dentists and veterinarians. By its own count it serves around 4,000 customers.",
      },
      {
        label: "Web shop",
        text: "The web shop gives customers a searchable catalogue organised into health and lifestyle categories, such as blood pressure monitors and thermometers, or ear, nose and throat, alongside a customer login.",
      },
      {
        label: "Supply information",
        text: "Around the shop sits the information a supply-chain customer relies on: ordering and delivery details, a price list, opening hours, emergency service and a page for medicines on a waiting list. The site is available in Icelandic and English.",
      },
    ],
    galleries: [],
  },
  {
    slug: "velvera",

    title: "Velvera",
    category: "E-commerce · Web",
    description: "Health and wellness webshop for the whole family.",
    summary: "Health and wellness webshop for the whole family.",
    externalLink: "https://www.velvera.is",
    compact: true,
    heroImage: {
      src: "/velvera.webp",
      alt: "Velvera health and wellness webshop homepage with a headline, category shortcuts and a photo of a woman in a green top.",
      aspect: "landscape",
      position: "object-top",
    },
    intro: "A health and wellness webshop.",
    sections: [
      {
        label: "Overview",
        text: "Velvera is an Icelandic webshop for health and wellness products for the whole family: vitamins and supplements, baby products, dental care, skin and hair, nursing supplies and more.",
      },
      {
        label: "Shopping by need",
        text: "Alongside product categories, customers can browse by need, with dedicated paths for sleep, digestion, energy, cold and flu, menopause, travel and more, plus brand pages and an education section.",
      },
      {
        label: "Product experience",
        text: "Product cards show price and stock status with add to cart, supported by a cart, an offers page and a newsletter sign-up.",
      },
    ],
    galleries: [],
  },
  {
    slug: "sticky-frets",

    title: "Sticky Frets",
    category: "Independent product · Web app",
    description:
      "A guitar fretboard trainer. Hear a note, see where it lives on the neck and name it, with ear training, a microphone tuner and progress that can sync across devices. Notes are synthesised in the browser and the tuner detects pitch from the microphone.",
    externalLink: "https://stickyfrets.app",
    personal: true,
    role: ["Design and development"],
    technologies: ["Next.js", "React", "Web Audio API", "Supabase"],
    heroImage: {
      src: "/sticky-frets.webp",
      alt: "Sticky Frets’ practice screen on a warm dark interface: a guitar fretboard with the first five frets highlighted, left-handed and test sound buttons, a streak counter, the Name it, Find it, Find all and Play it mode selector, and fret and note filters.",
      aspect: "landscape",
      position: "object-top",
    },
    intro: "Learn the guitar fretboard by ear and by eye.",
    sections: [
      {
        label: "Overview",
        text: "Sticky Frets trains one thing: knowing where every note lives on the neck of a guitar. It plays a note, shows a position on the fretboard and asks you to name it, find it or play it. It runs in the browser, works on a phone and can be installed as an app.",
      },
      {
        label: "Practice",
        text: "Four modes (name it, find it, find all, play it) work over the frets, strings and notes the learner chooses. Smart review checks the spots that are due for review, asks more of the ones you miss or answer slowly and less of the ones you remember. There is a left-handed view, sessions run to a set number of questions or against the clock, and answers can be typed with keyboard shortcuts.",
      },
      {
        label: "Ear training",
        text: "Intervals and chords to recognise by ear, played up, down or together. It is still marked as beta. Learners start with an easy set of five intervals, and each one can be learned by its sound or tied to a tune they know.",
      },
      {
        label: "Sound and pitch",
        text: "Notes are synthesised in the browser with the Web Audio API rather than played from audio files. The tuner listens through the microphone and detects pitch, with echo cancellation, noise suppression and automatic gain switched off so the browser does not filter out the note. It supports alternate tunings and an adjustable A4 reference.",
      },
      {
        label: "Reference",
        text: "A full-neck reference shows every note up to the 22nd fret, plus scales and triads. Tapping a note highlights it everywhere on the neck, and tapping one on the neck plays it.",
      },
      {
        label: "Progress",
        text: "History shows your fretboard filling up as you learn it, your week, milestones and your weakest notes. It stays on the device by default. An optional account backs it up and syncs it across devices, progress can be exported to a file and imported from one, and a quiz can be shared as a challenge for a friend.",
      },
      {
        label: "Build",
        text: "A Next.js app with Supabase for accounts and storage. A web manifest and service worker let it install and open like a native app.",
      },
    ],
    galleries: [
      {
        type: "full",
        items: [
          {
            src: "/sticky-frets_quiz.webp",
            alt: "A Sticky Frets quiz question: a white question mark on the D string marks a note to name, with a piano-style row of answer keys below the fretboard.",
            aspect: "landscape",
            position: "object-top",
          },
        ],
      },
      {
        type: "two-up",
        items: [
          {
            src: "/sticky-frets_notes.webp",
            alt: "Sticky Frets’ All notes reference: every note labelled across the whole neck up to the 22nd fret, with note filters and tabs for notes, scales and triads.",
            aspect: "landscape",
            position: "object-top",
            caption: "Whole-neck note reference",
          },
          {
            src: "/sticky-frets_tuner.webp",
            alt: "Sticky Frets’ tuner: a needle meter between flat and sharp, a Start tuner button, string selection and a tuning dropdown with an A4 reference of 440 Hz.",
            aspect: "landscape",
            position: "object-top",
            caption: "Microphone tuner",
          },
        ],
      },
      {
        type: "full",
        items: [
          {
            src: "/sticky-frets_mobile.webp",
            alt: "Sticky Frets on a phone: the fretboard, left-handed and test sound buttons, a streak counter, the mode selector and fret range controls, a Start smart review button and a bottom tab bar.",
            aspect: "phone",
            position: "object-top",
          },
        ],
      },
    ],
  },
];

export const projectBySlug = Object.fromEntries(
  projects.map((project) => [project.slug, project]),
) as Record<ProjectData["slug"], ProjectData>;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: ProjectData["slug"]) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
