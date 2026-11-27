import type { Metadata } from "next";
import { magazineName } from "./magazine.mjs";
import { brand } from "./brand";
import type { Photo } from "./types";

const productionDomain = "localhost:3000"; // 배포하면 Vercel 대표 주소를 자동으로 써요. 내 주소를 고정하려면 SITE_URL 을 넣어요.
export const siteUrl = new URL(process.env.SITE_URL?.trim() ||
  `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || productionDomain}`);

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
export const productPath = (slug: string) => `/products/${encodeURIComponent(slug)}`;
export const postPath = (slug: string) => `/blog/${encodeURIComponent(slug)}`;

export const storeIcons: Metadata["icons"] = {
  icon: [{ url: "/favicon.ico" }, { url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
  apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
};

const standardImage = { src: "/og.png", alt: "빗발상회 간판 로고와 노란 부츠 네 짝", width: 1200, height: 630 };
export const blogDescription = "비가 그친 뒤의 산책 이야기와 노란 부츠를 고르는 법.";
export const magazineShareTitle = "비 그친 뒤의 산책 채비";
export const homeShareTitle = "비가 그친 뒤, 노란 부츠 네 짝.";

export function magazineImage(key: string, alt: string, updatedAt?: Date) {
  const version = updatedAt ? `?v=${updatedAt.getTime()}` : "";
  return { src: `/magazine-image/${encodeURIComponent(key)}${version}`, alt, width: 1200, height: 630 };
}

export const publicPages = [
  { path: "/", title: brand.name, description: brand.description, image: magazineImage("home", homeShareTitle) },
  { path: "/products", title: "상품", description: "빗발상회에서 판매하는 상품의 사진, 가격과 옵션을 확인하세요." },
  { path: "/blog", title: magazineName, description: blogDescription, image: magazineImage("index", `${magazineName} · ${magazineShareTitle}`) },
  { path: "/policy", title: "배송·교환·환불", description: "빗발상회의 배송비와 배송 기간, 교환 문의, 반품 신청 및 환불 안내입니다." },
  { path: "/contact", title: "문의 남기기", description: "빗발상회 상품과 주문에 관한 문의를 남길 수 있습니다." },
];

export function pageMetadata({
  title, description, path, image = standardImage, type = "website", noindex = false,
}: {
  title: string;
  description: string;
  path?: string;
  image?: Photo & { width?: number; height?: number };
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const displayTitle = title === brand.name ? title : `${title} | ${brand.name}`;
  const url = path ? absoluteUrl(path) : undefined;
  const imageUrl = absoluteUrl(image.src);
  return {
    title: displayTitle,
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: displayTitle, description, type, locale: "ko_KR", siteName: brand.name, url,
      images: [{ url: imageUrl, alt: image.alt, width: image.width, height: image.height }],
    },
    twitter: { card: "summary_large_image", title: displayTitle, description, images: [{ url: imageUrl, alt: image.alt }] },
  };
}

export function mainPageMetadata(path: string): Metadata {
  const page = publicPages.find((item) => item.path === path);
  if (!page) throw new Error(`No public page metadata for ${path}`);
  return pageMetadata(page);
}
