export interface Project {
  number: string;
  title: string;
  description: string;
  meta: string;
  slug: string;
  triangle: string;
  triangleRight?: boolean;
  triangleSize?: string;
  triangleSizeMd?: string;
  triangleBleed?: string;
  triangleBleedMd?: string;
}

export const projects: Project[] = [
  {
    number: "01/",
    title: "LANY SHOW",
    description:
      "Spiritual intensity meets the raw truth of sweat and flesh.",
    meta: "Sao Paulo, Brazil | 2026",
    slug: "20260311_lany",
    triangle: "/photos/lany_show.png",
    triangleRight: true,
    triangleSize: "65%",
    triangleSizeMd: "58%",
    triangleBleed: "80px",
    triangleBleedMd: "80px",
  },
  {
    number: "02/",
    title: "THE VOICE",
    description:
      "How people process extreme pressure in the shadows of an industrial set.",
    meta: "2 seasons | 2016–2017",
    slug: "20171230_thevoice",
    triangle: "/photos/the_voice.png",
    triangleSize: "58%",
    triangleSizeMd: "58%",
    triangleBleed: "55px",
    triangleBleedMd: "75px",
  },
  {
    number: "03/",
    title: "FASHION WEEK",
    description:
      "Contrast between a 15-minute glossy illusion and the brutal mechanics required to build it.",
    meta: "10 seasons | 2013–2017",
    slug: "20170312_MBFW",
    triangle: "/photos/fashion_week.png",
    triangleRight: true,
    triangleSize: "58%",
    triangleSizeMd: "58%",
    triangleBleed: "55px",
    triangleBleedMd: "75px",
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
    triangleSize: "58%",
    triangleSizeMd: "58%",
    triangleBleed: "60px",
    triangleBleedMd: "80px",
  },
];
