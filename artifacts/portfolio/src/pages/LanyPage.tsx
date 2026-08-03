import StoryPage, { type StoryBlock } from "@/components/story/StoryPage";

const blocks: StoryBlock[] = [
  {
    kind: "copy",
    text: [
      "Drawing a boundary so absolute it's as if the other person doesn't exist, then dissolving into the crowd, body against body. Working with another person like a perfectly synced machine toward a shared goal, then shutting them out of the process entirely.",
      "That day, for the first time in my life, I worked with someone who shifts distance this fluidly, depending on the situation and on the role of the person in front of him.",
    ],
  },
  { kind: "row", cols: 2, photos: ["02-unz-8815.webp", "03-unz-7525.webp"] },
  { kind: "single", size: "md", photo: "04-unz-8533.webp" },
  { kind: "row", cols: 2, photos: ["05-lany.webp", "06-lany.webp"] },
  { kind: "full", photo: "07-lany.webp" },
  {
    kind: "copy",
    text: [
      "During the concert, I took a strategic position on the stairs, slightly above, and stayed there for a long time. The moment I left, the frontman started interacting with those stairs — running up to them several times, even jumping onto them once. While I was sitting there, he acted as if those stairs didn't exist. He shut me out of his own event, out of everything he was creating and everything happening to him. A distance the size of a canyon, but only with the photographer.",
    ],
  },
  { kind: "row", cols: 2, photos: ["08-lany.webp", "09-lany.webp"] },
  {
    kind: "row",
    cols: 5,

    photos: [
      "10-lany.webp",
      "11-unz-9159.webp",
      "12-unz-7998.webp",
      "13-unz-9163.webp",
      "14-unz-9178.webp",
    ],
  },
  { kind: "full", photo: "15-lany.webp" },
  {
    kind: "copy",
    text: [
      "His closeness with the audience grew as the concert went on, and it all ended in a scene straight out of Perfume movie: bodies, the desire to reach the vocalist, skin touching the skin of strangers, density, sweat, pleasure. No boundaries at all.",
    ],
  },
  {
    kind: "mixed",
    reverse: true,
    photos: ["16-unz-9091.webp", "17-unz-9080.webp"],
  },
  { kind: "single", size: "md", photo: "18-unz-8181.webp" },
  {
    kind: "row",
    cols: 3,

    photos: ["19-lany.webp", "20-lany.webp", "21-unz-8592.webp"],
  },
  { kind: "single", size: "md", photo: "22-unz-8385.webp" },
  {
    kind: "row",
    cols: 3,

    photos: ["23-lany.webp", "24-lany.webp", "25-lany.webp"],
  },
  { kind: "row", cols: 2, photos: ["26-lany.webp", "27-unz-8236.webp"] },
  { kind: "full", photo: "28-lany.webp" },
  {
    kind: "copy",
    text: [
      "At the meet and greet before the concert, it was the exact opposite: he brought me into what was happening, we worked like a perfectly synced machine toward one shared goal. He saw me, and made sure I knew it. He adjusted his actions based on mine. We exchanged signals constantly for an hour and a half. Why? Because he took responsibility for what would end up in my photographs — for the people, for the objects on the table, for whether everyone was looking at the camera. He'd turn each fan toward the camera, wait for me to get the shot and nod, and only then go back to talking with them, signing the poster — and he did this with every single person. The girls who came for the meet and greet couldn't hear me trying to speak to them. He, meanwhile, could tell what I wanted just from the tilt of my head or a glance, without any deliberate gesture. Fluid, two-way, and strictly professional boundary.",
    ],
  },
  // The signing session. Portraits and landscapes alternate here, so a masonry
  // rather than rows: nothing gets cropped and nothing leaves a gap.
  {
    kind: "masonry",
    cols: 3,
    photos: [
      "29-unz-7230.webp",
      "30-unz-6418.webp",
      "31-unz-6532.webp",
      "32-unz-6816.webp",
      "33-unz-6794.webp",
      "34-unz-6801.webp",
      "35-unz-6704.webp",
      "36-unz-7141.webp",
      "37-unz-7140.webp",
      "38-unz-6631.webp",
      "39-unz-7130.webp",
      "40-unz-6981.webp",
    ],
  },
];

export default function LanyPage() {
  return (
    <StoryPage
      title="LANY"
      meta="Moscow, March 19, 2018"
      base="lany031918"
      heroImage="01-lany.webp"
      blocks={blocks}
    />
  );
}
