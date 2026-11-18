import StoryPage, { type StoryBlock } from "@/components/story/StoryPage";

const blocks: StoryBlock[] = [
  {
    kind: "copy",
    text: [
      "I’ve shot ten seasons of fashion week. Backstage is always chaos: models, makeup artists, dressers, photographers, all doing different jobs that keep colliding. Someone steps on a dress, someone drops something, and sooner or later a designer yells to get all the photographers out.",
    ],
  },
  { kind: "row", cols: 3, photos: ["02-unz-0250.webp", "03-unz-0477.webp", "04-unz-1200.webp"] },
  {
    kind: "strip",
    photos: [
      { file: "05-unz-1069.webp", ratio: "landscape" },
      { file: "06-unz-3327.webp", ratio: "landscape" },
      { file: "07-unz-6370.webp", ratio: "portrait" },
    ],
  },
  { kind: "row", cols: 3, photos: ["08-unz-1231.webp", "09-unz-1303.webp", "10-unz-1521.webp"] },
  {
    kind: "copy",
    text: [
      "Racing backstage is the same chaos. Practice time is short, so when a car pulls into the garage, the mechanics run. Sometimes three cars stand so close that the gap between them fits only one person. Yet several people need to work in that gap at once: changing wheels, pulling data onto a laptop, checking pressures, crawling underneath. So they squeeze past each other and duck under each other. A man with a tyre slips beneath a man with a laptop, and it looks as if the car has swallowed them and only arms and legs are sticking out. Nobody stumbles, nobody taps a shoulder to get past.",
    ],
  },
  { kind: "full", photo: "11-unz-9392.webp" },
  { kind: "row", cols: 3, photos: ["12-unz-7780.webp", "13-unz-2256.webp", "14-unz-6185.webp"] },
  { kind: "row", cols: 3, photos: ["15-unz-9567.webp", "16-unz-6400.webp", "17-unz-8250.webp"] },
  {
    kind: "strip",
    photos: [
      { file: "18-unz-1778.webp", ratio: "landscape" },
      { file: "19-unz-9671.webp", ratio: "portrait" },
      { file: "20-unz-9664.webp", ratio: "portrait" },
      { file: "21-unz-1776.webp", ratio: "landscape" },
    ],
  },
  { kind: "full", photo: "22-unz-3242.webp" },
  { kind: "row", cols: 3, photos: ["23-unz-5579.webp", "24-unz-5375.webp", "25-unz-7326.webp"] },
  {
    kind: "strip",
    photos: [
      { file: "26-unz-2831.webp", ratio: "landscape" },
      { file: "27-unz-3142.webp", ratio: "portrait" },
      { file: "28-unz-1697.webp", ratio: "landscape" },
    ],
  },
  {
    kind: "strip",
    photos: [
      { file: "29-unz-6807.webp", ratio: "portrait" },
      { file: "30-unz-6527.webp", ratio: "landscape" },
    ],
  },
  { kind: "full", photo: "31-unz-6645.webp" },
  {
    kind: "copy",
    text: [
      "Then it started happening to me. Standing between those cars, I passed a guy rolling a tyre by millimetres. Neither of us looked up, we just stepped apart at the same moment. Later, walking behind the garages with music in my headphones, I found myself drifting aside and only then realised I’d glimpsed someone coming up behind me. I moved first and understood afterwards. Most of the time I was looking through the viewfinder with one eye closed, and somehow it still worked.",
    ],
  },
  {
    kind: "row",
    cols: 4,
    photos: ["32-unz-5528.webp", "33-unz-5485.webp", "34-unz-2553.webp", "35-unz-7469.webp"],
  },
  // 07 appears a second time here, as it does on the source page.
  { kind: "row", cols: 3, photos: ["36-unz-5551.webp", "07-unz-6370.webp", "37-unz-5370.webp"] },
  {
    kind: "copy",
    text: [
      "Nobody waits for the car to stop, either. Wings come off while it’s still rolling. Two people, sometimes two women, push it back into the garage by hand. A mechanic kneels on the asphalt, half inside the cockpit, while the car rocks back and forth, as calm as if it were part of his own body.",
    ],
  },
  { kind: "single", size: "md", photo: "38-unz-6343.webp" },
  { kind: "full", photo: "39-unz-3608.webp" },
  { kind: "row", cols: 3, photos: ["40-unz-1275.webp", "41-unz-3254.webp", "42-unz-6192.webp"] },
  {
    kind: "strip",
    photos: [
      { file: "43-unz-7985.webp", ratio: "landscape" },
      { file: "44-unz-7515.webp", ratio: "portrait" },
      { file: "45-unz-7391.webp", ratio: "landscape" },
    ],
  },
  { kind: "row", cols: 2, photos: ["46-unz-1468.webp", "47-unz-6987.webp"] },
  {
    kind: "copy",
    final: true,
    text: [
      "It’s a dance nobody rehearses, performed at speed by people looking the other way. For one day I got to dance it with them.",
    ],
  },
];

export default function PorscheCupBrazilPage() {
  return (
    <StoryPage
      title="Porsche Cup Brazil"
      meta="September 2026"
      base="porsche-cup-brazil"
      heroImage="01-unz-6493.webp"
      blocks={blocks}
    />
  );
}
