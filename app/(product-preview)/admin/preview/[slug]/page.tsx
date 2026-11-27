import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPhoto, SectionHeading } from "../../../../../components/store";
import { ShopProductDetail } from "../../../../../components/shop-product-detail";
import { LongProduct } from "../../../../../components/long-product";
import { ProductPurchase } from "../../../../../components/purchase";
import { hasAdminSession } from "../../../../../lib/admin-session";
import { pageMetadata } from "../../../../../lib/seo";
import { won } from "../../../../../lib/brand";
import { databaseConfigured } from "../../../../../lib/db.mjs";
import { adminProductBySlug, catalogProduct } from "../../../../../lib/ledger.mjs";
import type { Photo, Product } from "../../../../../lib/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata({ title: "상품 미리보기", description: "빗발상회 관리자용 상품 미리보기",
    path: `/admin/preview/${encodeURIComponent(slug)}`, noindex: true });
}

export default async function ProductPreview({ params }: Props) {
  if (!await hasAdminSession()) notFound();
  if (!databaseConfigured()) notFound();
  const { slug } = await params;
  const row = await adminProductBySlug(slug);
  if (!row) notFound();

  const product: Product = catalogProduct(row);
  const page = product.detail?.page ?? undefined;
  const bar = <div className="sec cream" style={{ paddingBlock: "16px" }}>
    <strong>관리자 미리보기 · {row.visible ? "공개" : "숨김"}</strong>{" · "}
    <Link className="back-link" href={`/admin?tab=products&edit=${encodeURIComponent(slug)}`}>상품 수정으로 돌아가기</Link>
  </div>;
  if (page) return <>{bar}<LongProduct product={product} page={page} preview /></>;
  if (product.imported || product.detail) return <>
    <div className="sec cream" style={{ paddingBlock: "16px" }}>
      <strong>관리자 미리보기 · {row.visible ? "공개" : "숨김"}</strong>{" · "}
      <Link className="back-link" href={`/admin?tab=products&edit=${encodeURIComponent(slug)}`}>상품 수정으로 돌아가기</Link>
    </div>
    <ShopProductDetail product={product} preview />
  </>;

  const photos: Photo[] = row.cover.gallery ?? [product.cover];
  const isBoots = product.features.length > 0;

  return <article>
    <div className="sec cream" style={{ paddingBlock: "16px" }}>
      <strong>관리자 미리보기 · {row.visible ? "공개" : "숨김"}</strong>
      {" · "}
      <Link className="back-link" href={`/admin?tab=products&edit=${encodeURIComponent(slug)}`}>상품 수정으로 돌아가기</Link>
    </div>
    <section className="sec cream">
      <Link className="back-link" href="/products">← 상품 목록</Link>
      <div className="split detail">
        <figure className="framed portrait"><ProductPhoto photo={photos.length > 1 || !isBoots ? product.cover : product.wearing} priority /></figure>
        <div className="detail-copy">
          {isBoots && <p className="hand kicker">비가 그친 뒤 생각난 산책 채비</p>}
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="price-row"><strong>{won(product.price)}</strong><span className="sticker">무료배송</span></div>
          <Link className="button primary" href="#purchase">옵션과 수량 보기</Link>
        </div>
      </div>
    </section>
    <section className="sec sky" id="purchase">
      <SectionHeading kicker={isBoots ? "네 발에 한 짝씩" : "옵션과 수량"}>{isBoots ? "부츠 네 짝 " : "상품 "}<em>담기</em></SectionHeading>
      <p className="section-lead">미리보기에서는 주문할 수 없어요.</p>
      <div className="section-body" inert><ProductPurchase product={product} generic={!isBoots} /></div>
    </section>
    {photos.length > 1 && <section className="sec white">
      <SectionHeading kicker="사진 모아 보기">상품 <em>사진</em></SectionHeading>
      <div className="section-body feature-grid stagger">
        {photos.slice(1).map((photo, index) => <div className="card feature" key={index}><ProductPhoto photo={photo} sizes="(min-width: 821px) 45vw, 100vw" /></div>)}
      </div>
    </section>}
    {isBoots && <section className="sec white" id="closeup">
      <SectionHeading kicker="한 짝을 뒤집어 봤어요">부츠 <em>가까이 보기</em></SectionHeading>
      <p className="section-lead">측정한 부츠의 안쪽 길이는 15cm입니다. 측정한 제품의 사이즈는 확인 중입니다.</p>
      <div className="section-body feature-grid stagger">
        {product.features.map((feature) => <div key={feature.title} className="card feature">
          <ProductPhoto photo={feature.photo} sizes="(min-width: 821px) 45vw, 100vw" />
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>)}
      </div>
    </section>}
  </article>;
}
