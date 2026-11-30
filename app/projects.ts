export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  collection: 'personal' | 'professional';
  label: string;
  description: string;
  accent: string;
  coverImage?: string;
  galleryImages?: { src: string; alt: string; caption: string }[];
  overview?: string;
  process?: string;
  role?: string;
  tools?: string[];
  contextNote?: string;
};

export const projects: Project[] = [
  { slug: 'poster-study', title: 'Poster Study', category: 'Poster design / Typography', year: '2026', collection: 'personal', label: '01', description: 'A placeholder for the story behind this personal poster project. The concept, creative direction and process will be added when the real work is ready.', accent: '#D5FF00' },
  { slug: 'type-experiment', title: 'Type Experiment', category: 'Experimental typography', year: '2026', collection: 'personal', label: '02', description: 'A placeholder for an experimental type project. Add the idea, tools, process and final outcome here later.', accent: '#F04B45' },
  { slug: 'visual-play', title: 'Visual Play', category: 'Visual exploration', year: '2026', collection: 'personal', label: '03', description: 'A placeholder for a personal visual exploration. The full project description and artwork can be added later.', accent: '#4776C9' },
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
  { slug: 'campaign-study', title: 'Campaign Study', category: 'Campaign design', year: '2026', collection: 'professional', label: '02', description: 'A placeholder for a campaign project. Add the brief, audience, creative approach and final applications later.', accent: '#F04B45' },
  { slug: 'art-direction', title: 'Art Direction', category: 'Art direction', year: '2026', collection: 'professional', label: '03', description: 'A placeholder for an art direction project. The concept, collaborators, credits and visual assets will be added later.', accent: '#4776C9' },
];

export const getProjects = (collection: Project['collection']) =>
  projects.filter((project) => project.collection === collection);
