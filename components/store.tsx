import { magazineName } from "../lib/magazine.mjs";
import Image from "next/image";
import Link from "next/link";
import { brand } from "../lib/brand";
import { CartIndicator } from "./cart-indicator";
import type { Photo } from "../lib/types";

export function ProductPhoto({ photo, priority = false, sizes = "(min-width: 760px) 50vw, 100vw" }: {
  photo: Photo;
  priority?: boolean;
  sizes?: string;
}) {
  return <Image src={photo.src} alt={photo.alt} width={1254} height={1254} sizes={sizes} preload={priority} unoptimized />;
}

function BrandLogo({ dark = false }: { dark?: boolean }) {
  return <span className="bitbal-logo" data-dark={dark ? "" : undefined}>
    <svg viewBox="0 0 128 52" aria-hidden="true" focusable="false">
      <ellipse cx="64" cy="26" rx="62" ry="24" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="64" cy="26" rx="57" ry="20" fill="none" stroke="currentColor" />
      <path d="m14 26 3-2.4 3 2.4-3 2.4Zm94 0 3-2.4 3 2.4-3 2.4Z" fill="var(--stamp-dot)" />
    </svg>
    {brand.name}
  </span>;
}

export function Header() {
  return <header className="site-header">
    <div className="wrap header-inner">
      <Link className="wordmark" href="/"><BrandLogo /></Link>
      <nav aria-label="주 메뉴">
        <Link href="/products">상품</Link>
        <Link className="magazine-nav" href="/blog">{magazineName}</Link>
        <Link href="/orders">주문 조회</Link>
        <CartIndicator />
      </nav>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="wrap">
      <p className="footer-mark" aria-hidden="true">{brand.name}<span>.</span></p>
      <div className="footer-grid">
        <div><Link href="/" className="wordmark" aria-label="빗발상회 첫 화면"><BrandLogo dark /></Link><p>{brand.promise}</p></div>
        <div><h2>산책 채비</h2><Link href="/products">상품 보기</Link><Link href="/cart">장바구니</Link><Link href="/blog">{magazineName}</Link></div>
        <div><h2>고객 지원</h2><Link href="/orders">주문 조회</Link><Link href="/contact">문의 남기기</Link><Link href="/policy">배송·교환·환불</Link></div>
      </div>
      <div className="footer-note">
        <p>상품 사진은 AI로 만든 데모 이미지입니다.</p>
        <dl className="business">
          <div><dt>상호</dt><dd>{brand.name}</dd></div>
          {["대표", "사업자번호", "통신판매업 번호", "주소", "연락처"].map((label) =>
            <div key={label}><dt>{label}</dt><dd>준비 중</dd></div>
          )}
        </dl>
      </div>
    </div>
  </footer>;
}

export function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="page-title">{children}</h1>;
}

export function SectionHeading({ kicker, children }: { kicker: string; children: React.ReactNode }) {
  return <><p className="kicker hand">{kicker}</p><h2>{children}</h2></>;
}
