import StoryPage, { type StoryBlock } from "@/components/story/StoryPage";

const blocks: StoryBlock[] = [
  {
    kind: "row",
    cols: 3,
    ratio: "portrait",
    photos: ["photo-00-img-0810.jpg", "photo-01-img-1431.jpg", "photo-02-img-0942.jpg"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-03-img-1273.jpg" },
  { kind: "cover", height: "screen", image: "bg-01-img-2272.jpg" },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["photo-04-img-1494.jpg", "photo-05-img-1514.jpg"] },
  {
    kind: "copy",
    text: [
      "I do not like being in two roles at once, but lately I have had to do it more and more often. At the Vougal concert I was both the backstage photographer and the teacher. Imagine this: I had already swapped my camera for a laptop and was practically running down to the students waiting for me downstairs, when I was asked the dream questions I had been waiting so long to hear from musicians: “Katya, what about the visuals? These are the colors, we fixed the light, what else do we need?”",
    ],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-06-img-1511.jpg" },
  { kind: "cover", height: "screen", image: "bg-02-img-2445.jpg" },
  {
    kind: "row",
    cols: 3,
    ratio: "portrait",
    photos: ["photo-07-img-2535.jpg", "photo-08-img-1940.jpg", "photo-09-img-2562.jpg"],
  },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["photo-10-img-1868.jpg", "photo-11-img-2072.jpg"] },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-12-img-2191.jpg" },
  {
    kind: "row",
    cols: 3,
    ratio: "portrait",
    photos: ["photo-13-img-1666.jpg", "photo-14-img-1707.jpg", "photo-15-img-2591.jpg"],
  },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["photo-16-img-3871.jpg", "photo-17-img-2845.jpg"] },
  { kind: "full", ratio: "landscape", photo: "photo-18-img-2781.jpg" },
  {
    kind: "row",
    cols: 3,
    ratio: "landscape",
    photos: ["photo-19-img-4039.jpg", "photo-20-img-4070.jpg", "photo-21-img-4085.jpg"],
  },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["photo-22-img-2739.jpg", "photo-23-img-2923.jpg"] },
  {
    kind: "copy",
    text: [
      "The concert itself added another layer to my simultaneous roles. Usually, even when I work for the musicians themselves and run around the stage, I do not take part in creating the concert in the moment. I record what the musicians and the audience create together, so that the magic can last longer, but I am not part of it right now. With Vougal it turned out differently. The guys included me in that exchange of energy; they looked me in the eyes; they communicated with me, not with my camera. It was new and frightening for me: I felt responsible not only for my future photographs, but also for my current facial expression. What am I adding to the concert right now? Am I helping the musicians hold the room, or only getting in the way? Does my being here beside them work in their favor?",
    ],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-24-img-3770.jpg" },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["photo-25-img-3186.jpg", "photo-26-img-3326.jpg"] },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-27-img-3373.jpg" },
  { kind: "cover", height: "screen", image: "bg-03-img-4098.jpg" },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-28-img-4113.jpg" },
  { kind: "row", cols: 2, ratio: "portrait", photos: ["photo-29-img-4255.jpg", "photo-30-img-4298.jpg"] },
  {
    kind: "copy",
    final: true,
    text: [
      "This concert left me with many questions for myself, and I am grateful to it for that. It is not enough to get good photographs; you have to be able to get them again and again. That is where the need to keep improving, step into the new, and work on yourself appears, which means asking yourself uncomfortable questions.",
    ],
  },
];

export default function VougalPage() {
  return (
    <StoryPage
      title="Vougal"
      meta="Moscow, 11 November 2016"
      base="vougal"
      heroImage="bg-00-img-3751.jpg"
      blocks={blocks}
    />
  );
}
