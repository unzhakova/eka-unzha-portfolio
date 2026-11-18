/** Site structure: the four categories are the navigation, the stories are the
 *  content. A story names its parent category rather than living under it in the
 *  URL, so a shoot that belongs to two worlds never has to pick one forever. */

export type CategorySlug = "fashion-week" | "music" | "on-set" | "motorsport";

export interface Category {
  slug: CategorySlug;
  /** Menu wording — always upper case in the type scale, so stored plainly. */
  label: string;
  blurb: string;
}

export interface Story {
  slug: string;
  title: string;
  category: CategorySlug;
  /** Path under /photos used as the tile image. */
  cover: string;
  /** One line, always present — it keeps the tile bottoms in a shared rhythm. */
  context: string;
  /** The handwritten aside. Optional on purpose: repeated down a grid it stops
   *  reading as an accent, so a story with nothing to say here goes without. */
  note?: string;
}

export const categories: Category[] = [
  {
    slug: "fashion-week",
    label: "Fashion Week",
    blurb: "Ten seasons behind a fifteen-minute illusion.",
  },
  {
    slug: "music",
    label: "Music",
    blurb: "Soundcheck to encore, and the hours nobody photographs.",
  },
  {
    slug: "on-set",
    label: "On Set",
    blurb: "Television and film crews under pressure.",
  },
  {
    slug: "motorsport",
    label: "Motorsport",
    blurb: "Heat, noise, and the waiting between them.",
  },
];

export const stories: Story[] = [
  {
    slug: "vougal",
    title: "Vougal",
    category: "music",
    cover: "/photos/vougal/photo-24-img-3770.jpg",
    context: "Backstage and stage on the same night, in two roles at once.",
    note: "I do not like being two people in one room.",
  },
  {
    slug: "cclive",
    title: "The Friction of Access",
    category: "on-set",
    cover: "/photos/cclive/photo-09-img-0447.webp",
    context:
      "A documentary photography of a music video production, capturing the uncurated reality of a working crew.",
    note: "The boundary between the desire to be seen and the need to work unseen.",
  },
  {
    slug: "obedve",
    title: "Immersive Observation",
    category: "music",
    cover: "/photos/obedve/img-0573.webp",
    context:
      "Concert reportage of an indie music performance, documenting the environment from soundcheck through the live show.",
    note: "Is the photographer an invisible observer, or just a human in the room who gets involved?",
  },
  {
    slug: "lany031918",
    title: "Fluid Distance",
    category: "music",
    cover: "/photos/lany031918/15-lany.webp",
    context:
      "Concert reportage of LANY in Moscow, March 2018 — a fan meet and greet, then the club show, shot the same day.",
    note: "How do the boundaries and responsibilities shape the resulting images, who determines that relationship, and how quickly can it change?",
  },
  {
    slug: "iowa",
    title: "Iowa",
    category: "music",
    cover: "/photos/iowa/bg-00-img-4633-jpg.webp",
    context: "A December show, from the empty hall onward.",
  },
  {
    slug: "porsche-cup-brazil",
    title: "Porsche Cup Brazil",
    category: "motorsport",
    cover: "/photos/porsche-cup-brazil/01-unz-6493.webp",
    context: "One practice day in the garages of Porsche Cup Brazil, September 2026.",
  },
];

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function storyBySlug(slug: string) {
  return stories.find((story) => story.slug === slug);
}

export function storiesIn(slug: CategorySlug) {
  return stories.filter((story) => story.category === slug);
}

/** The story after this one inside its own category, if there is one. When there
 *  is not, the story page falls back to sending the reader up to the category. */
export function nextStory(story: Story) {
  const siblings = storiesIn(story.category);
  const index = siblings.findIndex((item) => item.slug === story.slug);
  return index >= 0 ? siblings[index + 1] : undefined;
}
