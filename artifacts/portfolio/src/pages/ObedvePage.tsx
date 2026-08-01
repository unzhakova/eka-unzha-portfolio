import StoryPage, { type StoryBlock } from "@/components/story/StoryPage";

const blocks: StoryBlock[] = [
  { kind: "single", size: "sm", photo: "00-img-0340.webp" },
  { kind: "single", size: "sm", photo: "00-img-0285.webp" },
  {
    kind: "copy",
    text: [
      'For years, the universe arranged an event whenever Obe Dve played in Moscow, so I could never attend: Fashion Week, a wedding, a workshop. When I realized on March 6 that the evening was free, I arranged a shoot with Katya. It was time to face my fears. My hands shook, the photos failed, and foolish thoughts raced through my head. During soundcheck, I tried to find my "on" switch and photograph people I loved.',
    ],
  },
  { kind: "cover", height: "tall", image: "img-0244.webp", label: "Soundcheck photo" },
  {
    kind: "row",
    cols: 3,
    ratio: "portrait",
    photos: ["00-img-9803.webp", "00-img-0123.webp", "img-9815.webp"],
  },
  { kind: "cover", height: "tall", image: "img-0295.webp", label: "Venue photo" },
  { kind: "single", size: "md", photo: "img-0367.webp" },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["img-0565.webp", "img-0392.webp"] },
  { kind: "single", size: "lg", photo: "img-0573.webp" },
  { kind: "single", size: "md", photo: "img-0551.webp" },
  {
    kind: "cover",
    height: "tall",
    image: "img-0502.webp",
    copy: [
      "Fifteen minutes before the show, I ran into the dressing room. The girls were nervous, glitter was everywhere, and I faced the photojournalist's dilemma: help or shoot. I put down the camera, applied glitter around Ksyusha's eyes, reassured her, held my film light by the mirror in a dark corner, and shifted from my fears to supporting others.",
    ],
  },
  { kind: "single", size: "xs", photo: "img-0627.webp" },
  { kind: "single", size: "md", photo: "img-0695.webp" },
  { kind: "full", photo: "img-0688.webp" },
  {
    kind: "quote",
    lines: [
      "The sea will not wash away",
      "Your tan, this grief,",
      "Or this summer story,",
      "It will only upset us. The sea!",
    ],
  },
  { kind: "full", photo: "img-1653.webp" },
  { kind: "single", size: "md", photo: "img-2118.webp" },
  { kind: "full", ratio: "banner", photo: "noroot-stage-wide.webp" },
  { kind: "single", size: "md", photo: "img-2141.webp" },
  { kind: "full", ratio: "panorama", photo: "noroot-panorama.webp" },
  { kind: "single", size: "md", photo: "img-1821.webp" },
  { kind: "cover", height: "giant", image: "img-1086.webp", label: "Concert photo" },
  { kind: "cover", height: "screen", image: "img-2244.webp", label: "Stage photo" },
  { kind: "cover", height: "screen", image: "img-2222.webp", label: "Audience photo" },
  { kind: "single", size: "md", photo: "img-2301.webp" },
  { kind: "full", photo: "img-2576.webp" },
  { kind: "single", size: "md", photo: "img-1429.webp" },
  { kind: "single", size: "md", photo: "img-1157-1.webp" },
  { kind: "cover", height: "screen", image: "img-1323.webp", label: "Final concert photo" },
  {
    kind: "copy",
    final: true,
    text: [
      "All in one breath. I forgot I existed. There was only one flow: songs, Katya, lights, raised hands, the girls in front, familiar lines and their stories, my feelings and reactions, and our shared lightness.",
      "And if I wasn't exhausted afterward, was it really a shoot?",
    ],
  },
  { kind: "single", size: "md", photo: "img-2695.webp" },
];

export default function ObedvePage() {
  return (
    <StoryPage title="Obe Dve" meta="Moscow, March 7, 2016" base="obedve" blocks={blocks} />
  );
}
