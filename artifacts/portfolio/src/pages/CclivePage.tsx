import StoryPage, { type StoryBlock } from "@/components/story/StoryPage";

const blocks: StoryBlock[] = [
  {
    kind: "row",
    cols: 4,
    ratio: "portrait",
    photos: [
      "photo-00-img-0161.webp",
      "photo-01-img-0313.webp",
      "photo-02-img-0611.webp",
      "photo-03-img-0329.webp",
    ],
  },
  {
    kind: "aside",
    photo: "photo-04-img-0693.webp",
    ratio: "landscape",
    text: [
      "When musicians have a truly difficult, large-scale task, I start getting in the way. They tell me, “Don’t come early,” walk around me, and don’t look into the camera. Concerts are different: once everything is set and the long wait for the audience begins, you can laugh, tell stories, and pose for the camera. Here, I am in the way.",
      "Logical. And still I get upset.",
    ],
  },
  {
    kind: "row",
    cols: 4,
    ratio: "portrait",
    photos: [
      "photo-05-img-0285.webp",
      "photo-06-img-0540.webp",
      "photo-07-img-0389.webp",
      "photo-08-img-0658.webp",
    ],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-09-img-0447.webp" },
  {
    kind: "row",
    cols: 3,
    ratio: "landscape",
    photos: ["photo-10-img-0309.webp", "photo-11-img-0407.webp", "photo-12-img-0490.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-13-img-1929.webp" },
  { kind: "single", size: "md", ratio: "landscape", photo: "photo-14-img-0379.webp" },
  { kind: "full", ratio: "landscape", photo: "photo-15-img-3538.webp" },
  {
    kind: "copy",
    text: [
      "That was the day I quit my job. I was caught between sinking into my own feelings and staying sharply focused on the people I was photographing. I did not know how to handle it all, or how not to let those threads slip away. I needed support more than anything, but my role was different: an invisible photographer, while everyone else had to make a good video.",
    ],
  },
  {
    kind: "row",
    cols: 5,
    ratio: "portrait",
    photos: [
      "photo-16-img-0573.webp",
      "photo-17-img-0638.webp",
      "photo-18-img-0694.webp",
      "photo-19-img-0707.webp",
      "photo-20-img-1188.webp",
    ],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-21-img-1457.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "landscape",
    photos: ["photo-22-img-0456.webp", "photo-23-img-1483.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-24-img-1822.webp" },
  {
    kind: "row",
    cols: 4,
    ratio: "portrait",
    photos: [
      "photo-25-img-1634.webp",
      "photo-26-img-1643.webp",
      "photo-27-img-1870.webp",
      "photo-28-img-2009.webp",
    ],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-29-img-1669.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "landscape",
    photos: ["photo-30-img-3403.webp", "photo-31-img-3617.webp"],
  },
  { kind: "full", ratio: "landscape", photo: "photo-32-img-3800.webp" },
  { kind: "single", size: "xs", ratio: "portrait", photo: "photo-33-img-0051.webp" },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-34-img-0115.webp" },
  {
    kind: "row",
    cols: 3,
    ratio: "portrait",
    photos: ["photo-35-img-1344.webp", "photo-36-img-1346.webp", "photo-37-img-1342.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-38-img-1557.webp" },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-39-img-3341.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "portrait",
    photos: ["photo-40-img-1863.webp", "photo-41-img-1468.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-42-img-3384.webp" },
  {
    kind: "cover",
    height: "screen",
    image: "bg-01-img-4139.webp",
    copy: [
      "The music collided with my own life, and I started crying as soon as the guys began to play. The song’s words became that period’s hashtag: #whatsgoingon. And with the girls from the crowd, strangers then, we arranged a shoot for another project of mine.",
    ],
  },
  {
    kind: "row",
    cols: 2,
    ratio: "landscape",
    photos: ["photo-43-img-2656.webp", "photo-44-img-2892.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-45-img-2186.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "landscape",
    photos: ["photo-46-img-2938.webp", "photo-47-img-2964.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-48-img-2902.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "portrait",
    photos: ["photo-49-img-4304.webp", "photo-50-img-3291.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-51-img-4163.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "landscape",
    photos: ["photo-52-img-4105.webp", "photo-53-img-4134.webp"],
  },
  { kind: "full", ratio: "landscape", photo: "photo-54-img-1874.webp" },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-55-img-3886.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "landscape",
    photos: ["photo-56-img-3350.webp", "photo-57-img-3161.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-58-img-1145.webp" },
  {
    kind: "row",
    cols: 4,
    ratio: "landscape",
    photos: [
      "photo-59-img-3733.webp",
      "photo-60-img-3747.webp",
      "photo-61-img-3753.webp",
      "photo-62-img-3762.webp",
    ],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-63-img-3240.webp" },
  {
    kind: "row",
    cols: 3,
    ratio: "landscape",
    photos: ["photo-64-img-3696.webp", "photo-65-img-3724.webp", "photo-66-img-3703.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-67-img-4006.webp" },
  { kind: "cover", height: "screen", image: "bg-02-img-3729.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "portrait",
    photos: ["photo-68-img-4426.webp", "photo-69-img-4514.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-70-img-1957.webp" },
  {
    kind: "row",
    cols: 3,
    ratio: "portrait",
    photos: ["photo-71-img-3428.webp", "photo-72-img-4187.webp", "photo-73-img-4860.webp"],
  },
  {
    kind: "row",
    cols: 2,
    ratio: "portrait",
    photos: ["photo-74-img-4892.webp", "photo-75-img-4962.webp"],
  },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-76-img-0518.webp" },
  { kind: "single", size: "lg", ratio: "landscape", photo: "photo-77-img-4942.webp" },
  {
    kind: "row",
    cols: 2,
    ratio: "landscape",
    photos: ["photo-78-img-4243.webp", "photo-79-img-4871.webp"],
  },
  {
    kind: "cover",
    height: "screen",
    image: "bg-03-img-5080.webp",
    copy: ["I am here, where I belong."],
  },
];

export default function CclivePage() {
  return (
    <StoryPage
      title="What's going on?"
      meta="Cricket Captains, Moscow, 25 July 2016"
      base="cclive"
      heroImage="bg-00-img-4812.webp"
      blocks={blocks}
    />
  );
}
