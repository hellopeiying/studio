/**
 * -------------------------------------------------
 *  PEIYING LOH — CONTENT
 *  Edit everything here. No need to touch HTML.
 *
 *  ACCENT CLASSES (use inside prose strings):
 *    <span class="ag">word</span>  ->  green
 *    <span class="ay">word</span>  ->  yellow highlight
 * -------------------------------------------------
 */

const CONTENT = {

  /* -- SITE META ------------------------------- */
  meta: {
    name:       "Peiying Loh",
    role:       "Co-Founder & Data Storyteller",
    location:   "Singapore & Uppsala, Sweden",
    linkedin:   "https://linkedin.com/in/peiyingloh",
    // studio:     "https://datasaga.se",
    year:       "2026",
  },

  /* -- ABOUT ------------------------------------ */
  about: {
    chapter: "About",
    // Each string = one paragraph. Use <span class="ag"> for green, <span class="ay"> for yellow highlight.
    prose: [
      `I co-founded <span class="ag"><a href="https://kontinentalist.com" target="_blank" rel="noopener">Kontinentalist</a></span>, an award-winning data-informed editorial studio focused on Asian stories. I work with organisations of all shapes and sizes to improve their public communication.`,
      `As a <span class="ag">data storyteller</span> and visualisation practitioner, my expertise lies in  making complex information accessible and easy to understand.`,
      `I'm passionate about telling stories with <span class="ay">history</span>, exploring cultural contexts, and unpacking systems that societies inherit and continue.`,
    ],
    // Replace null with your photo path, e.g. "images/peiying.jpg"
    photo: "peiying.jpg",
  },

  /* -- WORK ------------------------------------- */
  work: {
    chapter: "Experiences",
    heading:  "Work, education &amp; roles",
    // First previewCount items show by default; the rest expand on click
    previewCount: 4,
    roles: [
      { title: "Co-Founder",                                  org: "Kontinentalist",                                period: "Mar 2017–Jan 2027" },
      { title: "Management Consultant",                       org: "Olof AB",                                       period: "May 2025–present" },
      { title: "Board Member",                                org: "Society for News Design",                      period: "2024–2026"      },
      { title: "MSc Data, Inequality & Society",              org: "University of Edinburgh | Chevening Scholar", period: "2024" },
      { title: "Singapore Representative",                    org: "IATSS Forum Leadership Programme, 62nd batch",  period: "Sep–Nov 2019"      },
      { title: "Curatorial Research Assistant",               org: "Asian Civilisations Museum",                    period: "Oct 2014–Jan 2017" },
      { title: "BA (Hons), History (Minor in European Studies)",       org: "National University of Singapore | Second Class Upper", period: "2010–2014" },
      // Add more roles here:
      // { title: "", org: "", period: "" },
    ],
  },

  /* -- AWARDS ----------------------------------- */
  awards: {
    chapter: "Awards",
    heading:  "Prizes &amp; recognition",
    // First previewCount items show by default; the rest expand on click
    previewCount: 4,
    items: [
      { title: "Bronze — Outstanding Studio", org: "Information is Beautiful Awards", year: "2024", url: "https://www.informationisbeautifulawards.com/news/680-announcing-the-2024-winners" },
      { title: "Final Shortlist", org: "Sigma Data Journalism Awards", year: "2024", project: "Rubber, Race, and Colonial Exploitation", url: "https://kontinentalist.com/stories/rubber-race-and-colonial-exploitation" },
      { title: "Rising Star Young Digital Journalist Award", org: "Singapore Press Club", year: "2023", project: "", url: "" },
      { title: "Award of Excellence — Design: Regional/Local", org: "Society for News Design", year: "2023", project: "How attainable is the Singapore dream: An investigation into public housing", url: "https://kontinentalist.com/stories/affordability-of-hdb-housing-policies-and-living-cost-for-low-income-singaporeans" },
      { title: "Silver — Best News Website or Mobile Service", org: "WAN-IFRA Asian Digital Media Awards", year: "2022", project: "", url: "" },
      { title: "Gold — Best Data Visualisation", org: "WAN-IFRA Asian Digital Media Awards", year: "2022", project: "Sexual Violence in Singapore: a crisis", url: "https://kontinentalist.com/stories/sexual-assault-and-abuse-in-singapore-need-more-than-the-law" },
      { title: "Gold — Humanitarian Category", org: "Information is Beautiful Awards", year: "2022", project: "Abandoned at Sea: The desperate journey of Rohingya refugees", url: "https://kontinentalist.com/stories/the-rohingya-in-myanmar-a-refugee-crisis-at-sea/" },
      { title: "Award of Excellence — Design: Features", org: "Society for News Design", year: "2021", project: "Pasar: What makes Singapore's wet markets unique?", url: "https://kontinentalist.com/stories/wet-markets-in-singapore-are-our-heritage-and-tradition" },
      { title: "Award of Excellence — Use of Maps", org: "Society for News Design", year: "2020", project: "A River Drained: Fish, Rice and Food Security in the Mekong", url: "https://cdn-images.kontinentalist.com/static-html/food-security-mekong-river-hydropower-dam-climate-change/index.html" },
      { title: "Benjamin Batson History Prize", org: "Best Student in History Examination, B.A. (Hons) Programme, NUS", year: "AY2013–14", project: "", url: "" },
      { title: "Dean's Scholars List & Dean's List", org: "Top 1% in the Faculty of Arts and Social Sciences, NUS", year: "AY2013–14", project: "", url: "" },
      { title: "George Edwin Bogaars Memorial Book Prize", org: "Best Student in History, Arts 3 Examination, NUS", year: "AY2012–13", project: "", url: "" },
      // Add more awards here:
      // { title: "", org: "", year: "", project: "", url: "" },
    ],
        photo: "peiying_3.jpg",
  },

  
  /* -- FEATURES --------------------------------- */
  features: {
    chapter: "Features",
    heading:  "Talks, articles &amp; published works",
    // First previewCount items show by default; the rest expand on click
    previewCount: 4,
    // type options: "podcast" | "article" | "interview" | "newsletter" | "talk"
    // Sorted chronologically, most recent first.
    items: [

      // -- 2026 --
      { type: "talk",      title: "The Value of Depth: Speaking Our Truths and Unearthing Hidden Stories", publisher: "Singapore Writers Festival", year: "2026", url: "https://singaporewritersfestival.com/programmes/the-value-of-depth-speaking-our-truths-and-unearthing-hidden-stories" },
      { type: "talk",      title: "Tech Talks: The Art of Visual Journalism", publisher: "Singapore Writers Festival", year: "2026", url: "https://singaporewritersfestival.com/programmes/tech-talks-the-art-of-visual-journalism" },
      { type: "talk",      title: "Telling Data-Informed Stories on Climate Change", publisher: "AlterCOP", year: "2026", url: "https://www.altercop.com/schedule-climate-week-2026" },
      { type: "podcast",   title: "Startup Spotlight",                        publisher: "The Close, RTHK",      year: "2026", url: "https://www.rthk.hk/radio/radio3/programme/the_close/episode/1138467" },
      { type: "talk",      title: "Threading Uncertainty: Co-Creating a Participatory Data Experience", publisher: "Workshop with Shirley Wu", year: "2026", url: "" },
 
      // -- 2025 --
      { type: "article", title: "Rejecting Colonial Practices in Data Storytelling", publisher: "IEEE VISAP", year: "2025", url: "https://ieeexplore.ieee.org/document/11298987" },
      { type: "talk",      title: "Rejecting colonial practices in data storytelling",            publisher: "IEEE Visualizing Arts Programme (VISAP)",            year: "2025", url: "https://www.youtube.com/watch?v=NZ0Wwrqv6fA" },
      { type: "talk",      title: "Telling data stories with care",                                publisher: "Visualizing for Hope, On Data and Design",           year: "2025", url: "https://youtu.be/gr7aZXolH0c" },
      { type: "article",   title: "Asia Focus: Why data journalism in newsrooms needs more evidence", publisher: "Global Investigative Journalism Network (GIJN)",  year: "2025", url: "https://gijn.org/stories/asia-focus-data-journalism-newsrooms-evidence/" },
      { type: "interview", title: "Charting myths, debt, and monkey farms: How Kontinentalist is reimagining data journalism in Asia", publisher: "Nieman Journalism Lab | Reuters Institute for the Study of Journalism", year: "2025", url: "https://www.niemanlab.org/2025/07/charting-myths-debt-and-monkey-farms-how-kontinentalist-is-reimagining-data-journalism-in-asia/" },
      { type: "interview", title: "Making Meaning: Metrics, Climate Data & Storytelling",          publisher: "Stockholm Environment Institute (SEI)",              year: "2025", url: "https://www.sei.org/perspectives/making-meaning-metrics-climate-data-storytelling/" },
      { type: "podcast",   title: "Work with Data ethically w/Loh Pei Ying",                        publisher: "Finding Common Ground, S4EP7",      year: "2025", url: "https://open.spotify.com/episode/0IboSB9kxFjjpkYaBWzTFR" },
      
      // -- 2024 --
      { type: "talk",      title: "A decolonial approach to data storytelling",                    publisher: "CEST-LA-VIZ, Graphic Hunters, Utrecht",              year: "2024", url: "" },
      { type: "talk",      title: "Running Feminist Data Studios",                                  publisher: "Outlier 2024, Data Visualisation Society, Chicago", year: "2024", url: "https://youtu.be/w_C9o-lbN8I?si=APFBzeCFNBpxHr6q" },
      { type: "talk",      title: "Data is just texture",                                          publisher: "Knowledge Praxis, AcademiaSG, Singapore",            year: "2024", url: "https://www.youtube.com/watch?v=0s1RjHrNYUs" },
 
      // -- 2023 --
      { type: "interview", title: "Diversity through Data: A Conversation with Kontinentalist's Pei Ying Loh", publisher: "Global Investigative Journalism Network (GIJN) | In Old News", year: "2023", url: "https://gijn.org/stories/diversity-data-kontinentalist/" },
      { type: "podcast",   title: "Conversations with Data, Episode 54",                            publisher: "European Journalism Centre",        year: "2023", url: "https://ejc.net/resources/conversations-with-data-episode-54" },
      { type: "podcast",   title: "Talk Data to me w/Loh Pei Ying",                                 publisher: "Finding Common Ground, S2EP4",       year: "2023", url: "https://open.spotify.com/episode/1r1gmlUNPWBlcLi8GDTKpZ?si=679685fe588d4339&nd=1&dlsi=2681315fe23847a3" },

      // -- 2022 --
      { type: "article",   title: "Asia's Data Scene Deserves Greater Attention. That's Why We're Starting a Movement", publisher: "Nightingale", year: "2022", url: "https://nightingaledvs.com/asias-data-scene-deserves-greater-attention/" },
      { type: "podcast",   title: "Pei Ying Loh, Kontinentalist",                                  publisher: "Potluck",                                            year: "2022", url: "https://www.buzzsprout.com/734903/episodes/10250078-pei-ying-loh-kontinentalist" },
 
      // -- 2021 --
      { type: "podcast",   title: "Kontinentalist's Peiying Loh talks about creating data-driven stories on Asia", publisher: "Splice Lo-Fi", year: "2021", url: "https://open.spotify.com/show/5xH2addh28n7AVnt32mpsB" },
  
      // -- 2016–2015 --
      { type: "article",   title: "Christianity in 19th-century Singapore",                         publisher: "Christianity in Asia: Sacred Art and Visual Splendour, Asian Civilisations Museum", year: "2016", url: "" },
      { type: "article",   title: "The Evolving Narrative",                                         publisher: "ISSUE: The History, Substation",                     year: "2015", url: "" },
      { type: "article",   title: "An Unlikely Tool",                                               publisher: "ISSUE: Propaganda, Substation",                      year: "2015", url: "" },
      // Add more items here:
      // { type: "podcast", title: "", publisher: "", year: "", url: "" },
    ],
    // Replace null with a photo path, e.g. "images/features.jpg"
    photo: "peiying_2.jpg",
  },

  /* -- STUDIO ----------------------------------- */
  studio: {
    chapter: "My Works",
    // Each string = one paragraph
    prose: [
      `My work is at the intersection of <span class="ag">data</span>, <span class="ay">feminism</span>, craft &amp; history.`,
      `I love processing knowledge and stories through tacticle and slow experiences, exploring what it means to work across digital and the physical.`,
    ],
    // -----------------------------------------------------------------
    //  PROJECTS
    //  Each project appears in the homepage carousel AND the overview
    //  page (projects.html) AND gets its own page at project.html?id=ID
    //
    //  IMAGE NAMING — put all images in the same folder as your HTML:
    //    imageSrc   ->  cover image (carousel + overview + project hero)
    //    images[]   ->  body images on the individual project page
    //                  Suggested naming: [imageSrc-base]-1.jpg, -2.jpg ...
    //                  e.g. rubber-1.jpg, rubber-2.jpg for the rubber project
    //
    //  EXTENDED TEXT
    //    longDescription  ->  array of paragraphs for the project page body
    //                        Replace or expand the placeholder text below.
    //    url              ->  link to live story (shown as "Read the full story")
    // -----------------------------------------------------------------
    projects: [
      {
        id:          "museum-orang-laut",
        title:       "Lawan Lupa (Fight the Forgetting): Orang Laut and Modes of Memory",
        tags:        ["history", "decolonisation", "indigenity", "memory"],
        year:        "2024",
        description: "A two-fold epistemic conversation around Singapore's Orang Laut and their representations in modes of memory — explored through a knowledge product and supporting paper.",
        imageSrc:    "lawanlupa.jpg",   // cover image file
        accentColor: "#F2D94E",
        url:         "",                // link to live story, if any
        longDescription: [
          "A group of Indigenous seafarers in the seas around Singapore, the Orang Laut's presence has been erased from the nation-state's collective memory and landscapes, and described as \"forgotten\". In recent years, a rise in Indigenous activism has brought their narratives to greater awareness.",
          "This project and study adopts an interdisciplinary and decolonial approach, blending historical and narrative critique, qualitative text and data analysis, and participatory methods. I unpack how coloniality is constructed in Singapore through epistemic, material, and symbolic dimensions through an analysis of the state's mechanisms of erasure in narratives and institutionalised memories. I argue that the Orang Laut are not forgotten, but erased, through these knowledge and narrative instruments.",
          "As a response and means to disrupt coloniality, my knowledge product draws on collective knowledge and wisdom of Orang Laut communities, and collaborates with them to offer a counter-mapping memory repository of inherently different construction.",
        ],
        images: [
          // { src: "lawanlupa-1.jpg", caption: "Optional caption" },
          // { src: "lawanlupa-2.jpg", caption: "" },
          // { src: "lawanlupa-3.jpg", caption: "" },
        ],
      },
      {
        id:          "rubber-race",
        title:       "Rubber, Race & Colonial Exploitation",
        tags:        ["data", "history", "colonialism"],
        year:        "2023",
        description: "How the rubber industry in Singapore and Malaysia was built on colonial extraction: a story of land, labour, and racial hierarchy that shaped the modern economy.",
        imageSrc:    "rubber.jpg",      // cover image file
        accentColor: "#4BA840",
        url:         "https://kontinentalist.com/stories/rubber-race-and-colonial-exploitation",
        longDescription: [
          // Replace this placeholder with your own paragraphs:
          "Rubber, Race, and Colonial Exploitation explores the historical significance of the rubber industry in Singapore and its deep-rooted impact on the present discourse surrounding migrant workers in the country. The article highlights how European dominance in rubber supply, discriminatory land policies, rigged quotas, and labour systems have led to enduring inequalities, shaping the socio-economic landscape of modern Singapore. The legacy of such exploitation is traced through generational wealth disparities, particularly affecting the Malay population, and the continued reliance on migrant labour. This story was shortlisted for a Sigma Data Journalism Award in 2024.",
        ],
        images: [
          // { src: "rubber-1.jpg", caption: "" },
          // { src: "rubber-2.jpg", caption: "" },
          // { src: "rubber-3.jpg", caption: "" },
        ],
      },
      {
        id:          "mekong",
        title:       "A River Drained: Fish, Rice, and Food Security in the Mekong",
        tags:        ["data", "environment", "food systems", "climate change"],
        year:        "2020",
        description: "Food security along the Mekong River: how damming, climate change, and geopolitics are threatening fish stocks and the livelihoods of millions.",
        imageSrc:    "mekong.jpg",      // cover image file
        accentColor: "#F2D94E",
        url:         "https://cdn-images.kontinentalist.com/static-html/food-security-mekong-river-hydropower-dam-climate-change/index.html",
        longDescription: [
          "The project draws attention to pressing developments of the region that will ultimately affect the most disadvantaged. It also attempts to highlight potential remedies and ways forward for communities in the region to follow and mitigate the impact of climate change. This map-driven piece takes the reader through the Mekong terrain, its key staples such as fish and rice, and how infrastructure developments and climate change are endangering food security for the region. Covering a wide range of topics, from fish migration to climate change and poverty, the reader is introduced to the various stakeholders involved in the Mekong.",
        ],
        images: [
          // { src: "mekong-1.jpg", caption: "" },
          // { src: "mekong-2.jpg", caption: "" },
          // { src: "mekong-3.jpg", caption: "" },
        ],
      },
      {
        id:          "pasar",
        title:       "Pasar: What makes Singapore's wet markets unique?",
        tags:        ["culture", "singapore", "heritage", "society"],
        year:        "2021",
        description: "What makes Singapore's wet markets unique: their history, social role, and why they persist in a city defined by modernity.",
        imageSrc:    "pasar.jpg",       // cover image file
        accentColor: "#111111",
        url:         "https://kontinentalist.com/stories/wet-markets-in-singapore-are-our-heritage-and-tradition",
        longDescription: [
          "This story was designed to celebrate the uniqueness and diversity of wet markets. From the visual language, to the use of various forms of data visualisation, we wanted to acknowledge Singapore’s rich history and find spaces where ethnic differences are genuinely recognised and appreciated. Using a hybrid of video, scrollytelling, illustrations, and maps, we designed this immersive story to mimic the sensory overload one experiences when they visit a wet market.",
        ],
        images: [
          // { src: "pasar-1.jpg", caption: "" },
          // { src: "pasar-2.jpg", caption: "" },
          // { src: "pasar-3.jpg", caption: "" },
        ],
      },
      {
        id:          "housing",
        title:       "How attainable is the Singapore dream? An investigation into public housing",
        tags:        ["housing", "inequality", "data"],
        year:        "2022",
        description: "An investigation into public housing and the gap between the dream and the reality for different communities.",
        imageSrc:    "housing.jpg",     // cover image file
        accentColor: "#4BA840",
        url:         "https://kontinentalist.com/stories/affordability-of-hdb-housing-policies-and-living-cost-for-low-income-singaporeans",
        longDescription: [
          "This story does a deep dive into Singapore’s public housing programme. It investigates how the programme has evolved, and how accessible or attainable public housing is to the country’s poorest. It reveals, through data, research, and interviews, that the lowest income group lives in small rental flats, which are of a significantly lower standard of living and quality compared to the rest of the country. ",
        ],
        images: [
          // { src: "housing-1.jpg", caption: "" },
          // { src: "housing-2.jpg", caption: "" },
          // { src: "housing-3.jpg", caption: "" },
        ],
      },
      // Add more projects here:
      // {
      //   id: "my-project", title: "", tags: [], year: "", description: "",
      //   imageSrc: "my-project.jpg", accentColor: "#4BA840", url: "",
      //   longDescription: ["Paragraph one.", "Paragraph two."],
      //   images: [{ src: "my-project-1.jpg", caption: "" }],
      // },
    ],
  },

  /* -- CONTACT ----------------------------------- */
  contact: {
    chapter: "Contact",
    prose: `I'm open to collaborations, speaking engagements, consultancy, workshops, and conversations about <span class="ag">data</span>, decolonial perspectives, <span class="ay">history</span>, and Asia.`,
    links: [
      { label: "LinkedIn",    value: "Peiying Loh",          href: "https://linkedin.com/in/peiyingloh", external: true  },
      // { label: "Studio",      value: "DataSaga",       href: "https://datasaga.se",          external: true  },
    ],
  },

};
