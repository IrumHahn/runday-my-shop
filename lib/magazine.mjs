import catalog from "../data/seed.json" with { type: "json" };

export const magazineName = "빗발치는 이야기";
export const magazineCategories = [
  "질문에 답하는 글", "쓰는 법", "만든 이야기", "고르는 법",
  "관리·보관법", "선물 가이드", "하루 장면",
];
export const defaultMagazineCategory = "산책 노트";

const boots = catalog[0];
export const magazinePhotos = [boots.cover, boots.wearing, ...boots.features.map(({ photo }) => photo), boots.mood];
export const magazineCover = boots.wearing;
export const shopCover = boots.cover;

export function postPhoto(post) {
  const photo = magazinePhotos.find(({ src }) => src === post.cover_src);
  return photo ? { ...photo, alt: post.cover_alt || photo.alt } : shopCover;
}
