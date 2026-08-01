import StoryPage, { type StoryBlock } from "@/components/story/StoryPage";

const blocks: StoryBlock[] = [
  { kind: "row", cols: 2, ratio: "landscape", photos: ["photo-00-img-0445.jpg", "photo-01-img-1091.jpg"] },
  { kind: "full", ratio: "landscape", photo: "photo-02-img-1564.jpg" },
  {
    kind: "row",
    cols: 4,
    ratio: "portrait",
    photos: [
      "photo-03-img-0813.jpg",
      "photo-04-img-1006.jpg",
      "photo-05-img-0478.jpg",
      "photo-06-img-1388.jpg",
    ],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-07-img-1880.jpg" },
  { kind: "row", cols: 2, ratio: "landscape", photos: ["photo-08-img-0417.jpg", "photo-09-img-1472.jpg"] },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-10-img-0740.jpg" },
  {
    kind: "row",
    cols: 4,
    ratio: "portrait",
    photos: [
      "photo-11-img-1835.jpg",
      "photo-12-img-1514.jpg",
      "photo-13-img-1701.jpg",
      "photo-14-img-1765.jpg",
    ],
  },
  { kind: "full", ratio: "portrait", photo: "photo-15-img-3058.jpg" },
  { kind: "mixed", photos: ["photo-16-img-2006.jpg", "photo-17-img-1714.jpg"] },
  { kind: "full", ratio: "landscape", photo: "photo-18-img-2078.jpg" },
  {
    kind: "row",
    cols: 3,
    ratio: "portrait",
    photos: ["photo-19-img-2115.jpg", "photo-20-img-2098.jpg", "photo-21-img-2069.jpg"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-22-img-2166.jpg" },
  {
    kind: "row",
    cols: 4,
    ratio: "portrait",
    photos: [
      "photo-23-img-2307.jpg",
      "photo-24-img-2485.jpg",
      "photo-25-img-2721.jpg",
      "photo-26-img-2654.jpg",
    ],
  },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["photo-27-img-3132.jpg", "photo-28-img-3320.jpg"] },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-29-img-3190.jpg" },
  { kind: "full", ratio: "landscape", photo: "photo-30-img-4081.jpg" },
  {
    kind: "row",
    cols: 4,
    ratio: "portrait",
    photos: [
      "photo-31-img-4428.jpg",
      "photo-32-img-4281.jpg",
      "photo-33-img-4200.jpg",
      "photo-34-img-4304.jpg",
    ],
  },
  { kind: "full", ratio: "landscape", photo: "photo-35-img-4095.jpg" },
  { kind: "row", cols: 2, ratio: "landscape", photos: ["photo-36-img-3697.jpg", "photo-37-img-4600.jpg"] },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-38-img-3821.jpg" },
  { kind: "row", cols: 2, ratio: "landscape", photos: ["photo-39-img-4147.jpg", "photo-40-img-4180.jpg"] },
  { kind: "single", size: "md", ratio: "portrait", photo: "photo-41-img-4198.jpg" },
  { kind: "row", cols: 2, ratio: "landscape", photos: ["photo-42-img-4097.jpg", "photo-43-img-4548.jpg"] },
  { kind: "full", ratio: "landscape", photo: "photo-44-img-4499.jpg" },
  { kind: "mixed", photos: ["photo-45-img-4710.jpg", "photo-46-img-4673.jpg"] },
];

export default function IowaPage() {
  return (
    <StoryPage
      title="Iowa"
      meta="Moscow, 1 December 2016"
      base="iowa"
      heroImage="bg-00-img-4633-jpg.webp"
      bright
      blocks={blocks}
    />
  );
}
