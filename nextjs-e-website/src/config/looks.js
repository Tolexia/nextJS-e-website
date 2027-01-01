import { parseImageList, resolveImageSrc } from "@/utils/cartImage";

// How each pair is staged: the colour behind it, the ink on top, the word painted on the wall.
// `span` is the measured width of that word in em, so it can fill the stage edge to edge.
const LOOKS = {
  "Nike Air Jordan": { word: "Jordan", span: 5.30, stage: "#ff9ebb", ink: "#141414", cutout: "air-jordan" },
  "Nike Air Max": { word: "Air Max", span: 5.32, stage: "#2747ff", ink: "#ffffff", cutout: "air-max" },
  "Fall Limited Edition Sneakers": { word: "Limited", span: 5.11, stage: "#ff5b14", ink: "#141414", cutout: "fall-limited" },
  "New Balance Turbo 3000 Masterpiece": { word: "Turbo", span: 4.52, stage: "#c9b8ff", ink: "#141414", cutout: "new-balance-turbo" },
  "FORUM BOLD STRIPES": { word: "Forum", span: 4.70, stage: "#4a1d1a", ink: "#f6ddd4", cutout: "forum-bold" },
};

const DEFAULT_LOOK = { stage: "#ffc629", ink: "#141414" };

export function lookOf(product) {
  const name = product?.name || "";
  const look = Object.hasOwn(LOOKS, name) ? LOOKS[name] : DEFAULT_LOOK;
  const photos = parseImageList(product?.filename);
  const cutout = look.cutout
    ? `/images/cutouts/${look.cutout}.webp`
    : resolveImageSrc(product?.no_background_pic);
  const word = look.word || name.split(" ")[0].slice(0, 10);
  return {
    word,
    // 1.2em is the widest letter, for words nobody measured.
    style: { "--stage": look.stage, "--ink": look.ink, "--span": look.span || word.length * 1.2 },
    cutout,
    photos,
    image: cutout || photos[0] || null,
  };
}

export function productHref(product) {
  return `/product?id=${encodeURIComponent(product?.name || "")}`;
}
