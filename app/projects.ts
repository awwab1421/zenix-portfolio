export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  collection: 'personal' | 'professional';
  label: string;
  description: string;
  accent: string;
  coverImage: string;
  galleryImages?: { src: string; alt: string; caption: string }[];
  overview?: string;
  process?: string;
  role?: string;
  tools?: string[];
  contextNote?: string;
};

export const projects: Project[] = [
  {
    slug: 'drive-forever',
    title: 'Drive Forever',
    category: 'Experimental conceptual poster design',
    year: '2025',
    collection: 'personal',
    label: '01',
    description: 'A nocturnal collision of two cinematic worlds, reimagined as an experimental poster.',
    accent: '#E3313A',
    coverImage: '/images/projects/drive-forever/drive.png',
    galleryImages: [
      {
        src: '/images/projects/drive-forever/zoomed2.png',
        alt: 'Drive Forever — close-up of the motorcycle, cobalt lighting and layered grain',
        caption: 'Detail — the motorcycle, electric-blue lighting and hand-built surface texture.',
      },
      {
        src: '/images/projects/drive-forever/zoomed.png',
        alt: 'Drive Forever — close-up of the glowing title, rating details and print texture',
        caption: 'Detail — custom title treatment, film-rating details and analog texture.',
      },
    ],
    overview: 'Drive Forever is a self-initiated poster experiment that brings together the visual worlds of the anime film Akira and the film Drive. Set in a nocturnal, high-contrast atmosphere, the composition pairs a red-jacketed figure and a red sport motorcycle with electric-blue light, crimson accents and retro cinema details.',
    process: 'I built the composition by manually manipulating multiple Akira stills alongside visual references, then developed the lighting, grain, surface weave, typography and layout in Photoshop. The glowing script title and condensed display type help pull the two cinematic influences into one deliberately tactile, late-night poster.',
    role: 'Concept development, art direction, graphic design, typography, layout, image manipulation, compositing and texture treatment.',
    tools: ['Adobe Photoshop'],
    contextNote: 'A completed, self-initiated experimental project made in 2025 for personal exploration.',
  },
  {
    slug: 'overflowing',
    title: 'Overflowing',
    category: 'Conceptual editorial / graphic poster design',
    year: '2026',
    collection: 'personal',
    label: '02',
    description: 'A surreal editorial graphic study built around a close-up eye, liquid-like distortion and reflective chrome details.',
    accent: '#A9B8C2',
    coverImage: '/images/projects/overflowing/overflowing.png',
    overview: 'Overflowing is a self-initiated Photoshop piece built around a Pinterest-sourced image and poetic copy written by a friend. A close-up eye, glossy vertical distortion and chrome-like forms sit alongside a split column of stretched imagery, rotated type and bilingual text. The Japanese line, “感情が溢れる,” reinforces the idea of emotions overflowing.',
    process: 'I worked with the source image through vertical stretching, image manipulation and glossy, chrome-like treatments, then built the split editorial composition around it. The provided English copy was placed into the lower-left column, with the vertical wordmark, Japanese lettering and rotated numerals shaping the hierarchy.',
    role: 'Concept development, art direction, graphic design, typography and text layout, composition, image manipulation and visual treatment. The source image was found on Pinterest; the written copy was provided by a content-writer friend.',
    tools: ['Adobe Photoshop'],
    contextNote: 'A completed, self-initiated hobby graphic made in 2026. The small geometric mark is retained as part of the artwork and is not presented as a ZENIX logo.',
  },
  {
    slug: 'unraveling',
    title: 'Unraveling',
    category: 'Conceptual / editorial poster design',
    year: '2025',
    collection: 'personal',
    label: '03',
    description: 'An introspective poster exploring the idea of unraveling your ideal self through expressive type, light and shadow.',
    accent: '#E8A16D',
    coverImage: '/images/projects/unraveling/unraveling%20self.png',
    galleryImages: [
      {
        src: '/images/projects/unraveling/unraveling%20self%201.png',
        alt: 'Unraveling — close-up detail of the rim-lit figure, glowing typography and surface grain',
        caption: 'Detail — the rim light, layered lettering, line work and grain.',
      },
    ],
    overview: 'Unraveling is a 2025 graphic piece that began as a personal hobby social post before being purchased by a poster business. Built around a backlit figure and sweeping warm-and-cool light streaks, the composition explores the phrase “Unraveling Your Ideal Self” through layered serif typography, fine line work and a dreamlike atmosphere.',
    process: 'I generated the base imagery in Gemini using custom master prompts, then developed the composition in Photoshop. I refined the lighting bloom, grain, line accents and typographic contrast, layering the bright swash-heavy “UNRAVELING” headline over the quieter “IDEAL SELF” lettering. A close-up crop brings attention to the surface texture and lighting transitions.',
    role: 'Concept development, art direction, custom Gemini prompting, graphic design, typography, layout, composition, image manipulation and finishing.',
    tools: ['Gemini', 'Adobe Photoshop'],
    contextNote: 'Originally created as a personal hobby social post in 2025; poster rights were later purchased by a poster business.',
  },
  {
    slug: 'the-walls-are-way-too-thin',
    title: 'The Walls Are Way Too Thin',
    category: 'Experimental typographic poster design',
    year: '2024',
    collection: 'personal',
    label: '04',
    description: 'A stripped-back typographic poster built around repetition, distortion and the uneasy feeling of words travelling through walls.',
    accent: '#6FB7D6',
    coverImage: '/images/projects/the-walls-are-way-too-thin/the%20walls%20are%20too%20thin.png',
    overview: 'The Walls Are Way Too Thin is a self-initiated typographic poster from 2024. Six stacked lines of distressed uppercase type carry the entire composition, set against a dark, textured field with a restrained cyan edge treatment. With no imagery to lean on, the scale, rhythm and wear of the lettering do all the work.',
    process: 'I built the type and initial layout in Illustrator, then brought the composition into Photoshop to develop the distressed surface, worn edges and subtle cyan ghosting. The final treatment keeps the poster deliberately minimal while giving the lettering a sense of physical presence.',
    role: 'Concept development, art direction, graphic design, typography, layout, texture treatment and finishing.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    contextNote: 'A completed personal experiment from 2024. The typographic direction later led to an opportunity to create a movie poster using a related visual approach.',
  },
  {
    slug: 'angelique',
    title: 'Angelique',
    category: 'Editorial poster & grid typography study',
    year: '2024',
    collection: 'personal',
    label: '05',
    description: 'A romantic botanical poster study pairing an Angelique pink tulip with an expressive editorial grid and oversized serif typography.',
    accent: '#D98BA8',
    coverImage: '/images/projects/angelique/337f5b5d9ae35678b019bad902c78a13.jpg',
    overview: 'Angelique is a self-initiated editorial poster study named after the Angelique pink tulip. A single tulip photograph anchors the composition, framed by an oversized high-contrast serif headline, a calligraphic “Pink Tulip” detail and small botanical copy. The dark ground and visible grid give the delicate subject a more structured, print-led setting.',
    process: 'I built the layout around a visible seven-column by eleven-row grid, using scale and alignment to balance the tulip image with the tall serif headline and smaller typographic details. I treated the photograph with a halftone effect and used the script lettering and botanical micro-copy as softer counterpoints to the strict editorial structure.',
    role: 'Concept development, art direction, graphic design, typography, layout and composition, image manipulation and print-effect treatment.',
    tools: ['Adobe Photoshop'],
    contextNote: 'A completed, self-initiated hobby poster from 2024. The tulip photograph was sourced from Pinterest; the poster design and text layout were created by me.',
  },
  {
    slug: 'the-echoes-within',
    title: 'The Echoes Within',
    category: 'Conceptual / Thematic Poster Design',
    year: '2026',
    collection: 'professional',
    label: '01',
    description: 'A conceptual poster for International Women’s Day, centred on the difficult realities faced by Afghan women.',
    accent: '#A52D3B',
    coverImage: '/images/projects/the-echoes-within/the%20echoes%20within.png',
    galleryImages: [
      {
        src: '/images/projects/the-echoes-within/Untitled-3.png',
        alt: 'The Echoes Within — tighter poster variation with a glowing red title',
        caption: 'Alternate treatment — tighter framing, larger type, and a red-lit “Echoes”.',
      },
    ],
    overview: 'The Echoes Within began as a self-directed poster exploration for International Women’s Day 2026. A faceless figure wrapped in crimson fabric holds a bouquet of pale flowers against a hazy slate backdrop. The visual contrast gives the piece its tension: concealment and heaviness set against something delicate.',
    process: 'The direction started with Pinterest inspiration and a Gemini-generated baseline image. I then shaped the composition in Photoshop 2020, working through the imagery, lighting, atmosphere, effects, distortions and serif typography. It developed into two treatments: a tighter crop with a glowing red title, and a wider composition with foreground flowers and diagonal light.',
    role: 'Concept development, art direction, graphic design, typography, layout, image manipulation and compositing.',
    tools: ['Adobe Photoshop 2020', 'Gemini'],
    contextNote: 'Originally made as a personal project and released around March 2026. Both poster variations were later acquired by a poster business.',
  },
  ,
  {
    slug: 'zenix-07-football-jersey',
    title: 'Zenix #07',
    category: 'Sports Apparel / Football Jersey Design',
    year: '2026',
    collection: 'professional',
    label: '02',
    description: 'A custom football kit built from hand-drawn ornament, sharp athletic graphics and a little ZENIX identity.',
    accent: '#D7D2C4',
    coverImage: '/images/projects/jersey-1/FRONT.png',
    galleryImages: [
      {
        src: '/images/projects/jersey-1/BACK.png',
        alt: 'Zenix #07 — back view of the finished custom football jersey mockup',
        caption: 'Back view — Zenix lettering and the bold 07 athletic number.',
      },
      {
        src: '/images/projects/jersey-1/niloy jersey-01.png',
        alt: 'Zenix #07 — front flat production layout with chest emblems and number',
        caption: 'Front panel layout — crest, Z-mark and number placement.',
      },
      {
        src: '/images/projects/jersey-1/niloy jersey-03.png',
        alt: 'Zenix #07 — back flat production layout with Zenix lettering and number',
        caption: 'Back panel layout — lettering, numbering and panel graphics.',
      },
      {
        src: '/images/projects/jersey-1/niloy jersey-02.png',
        alt: 'Zenix #07 — close-up of the hand-drawn navy and cream swirl pattern',
        caption: 'Pattern detail — the hand-drawn organic motif.',
      },
    ],
    overview: 'Designed in 2026 for a friend’s team, Zenix #07 is a custom football jersey built around a hand-drawn swirling pattern, deep navy and warm cream detailing, and a crisp athletic graphic system. The kit brings together a custom Z-style mark, a football crest, Zenix lettering and the number 07. The finished jersey was produced and worn in matches.',
    process: 'I created the jersey artwork and layouts from scratch in Illustrator, drawing the organic pattern and building the supporting marks, crest, lettering, numbering and panel graphics by hand. I then moved into Photoshop to refine the artwork and create custom front and back mockups, bringing the flat designs into a more tangible kit presentation.',
    role: 'Concept development, art direction, graphic design, typography, layout and composition, illustration, image manipulation, branding and custom mockup creation.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    contextNote: 'A completed professional project for a friend’s team. The manufactured kit was worn in matches, and the project led to three additional jersey projects.',
  }

];

export const getProjects = (collection: Project['collection']) =>
  projects.filter((project) => project.collection === collection);
