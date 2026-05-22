export interface Project {
  number: string;
  title: string;
  description: string;
  meta: string;
  slug: string;
  triangle: string;
  triangleRight?: boolean;
  triangleOffset?: string;
  triangleSize?: string;
}

export const projects: Project[] = [
  {
    number: "01/",
    title: "LANY SHOW",
    description:
      "A documentary sequence on the collective hunger for connection, where the spiritual intensity meets the raw truth of sweat and flesh.",
    meta: "Sao Paulo, Brazil | 2026",
    slug: "20260311_lany",
    triangle: "/photos/lany_show.png",
    triangleRight: true,
    triangleOffset: "22%",
    triangleSize: "56%",
  },
  {
    number: "02/",
    title: "THE VOICE",
    description:
      "Observing the unseen stakes and human vulnerability behind the television gloss. A documentary sequence on how people process extreme pressure in the shadows of an industrial set.",
    meta: "2 seasons | 2016–2017",
    slug: "20171230_thevoice",
    triangle: "/photos/the_voice.png",
    triangleOffset: "-18%",
    triangleSize: "56%",
  },
  {
    number: "03/",
    title: "FASHION WEEK",
    description:
      "The absolute contrast between a 15-minute glossy illusion and the brutal mechanics required to build it. Observing the unseen exhaustion and chaos of the fashion industry.",
    meta: "10 seasons | 2013–2017",
    slug: "20170312_MBFW",
    triangle: "/photos/fashion_week.png",
    triangleRight: true,
    triangleOffset: "16%",
    triangleSize: "56%",
  },
  {
    number: "04/",
    title: "ART JAM",
    description:
      "The complete collapse of boundaries between creator and observer. A visual study of extreme intimacy and shifted sensory perception within a chaotic, collective creative process.",
    meta: "Bangkok, Thailand | 2025",
    slug: "20250406_lukso",
    triangle: "/photos/art_jam.png",
    triangleRight: true,
    triangleOffset: "19%",
    triangleSize: "56%",
  },
];
