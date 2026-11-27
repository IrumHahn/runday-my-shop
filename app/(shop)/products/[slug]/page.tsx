import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../../../../components/json-ld";
import { absoluteUrl, pageMetadata, productPath } from "../../../../lib/seo";
import type { Product } from "../../../../lib/types";
import { notFound } from "next/navigation";
import { ProductPhoto, SectionHeading } from "../../../../components/store";
import { ShopProductDetail } from "../../../../components/shop-product-detail";
import { ProductPurchase } from "../../../../components/purchase";
import { LongProduct } from "../../../../components/long-product";
import { databaseConfigured } from "../../../../lib/db.mjs";
import { productDetails } from "../../../../data/product-details";
import { won } from "../../../../lib/brand";
import { getProduct } from "../../../../lib/shop";
import { TrackProductView } from "../../../../components/track-product-view";

type Props = { params: Promise<{ slug: string }> };

function detailPage(product: Product) {
  // 장부가 연결돼 있으면 장부의 긴 상세만 쓴다. 코드 기본값은 장부 없이 띄울 때만.
  return databaseConfigured() ? product.detail?.page ?? undefined
    : Object.hasOwn(productDetails, product.slug) ? productDetails[product.slug] : undefined;
}

function detailPhoto(product: Product, page: ReturnType<typeof detailPage>) {
  if (page) return page.heroPhoto ?? product.cover;
  return product.imported || product.detail || product.features.length === 0 ? product.cover : product.wearing;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  return pageMetadata({ title: product.name, description: product.description, path: productPath(product.slug),
    image: detailPhoto(product, detailPage(product)) });
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const page = detailPage(product);
  const photo = detailPhoto(product, page);
  const available = product.options.some((option) => option.stock > 0);
  return <>
    <TrackProductView slug={product.slug} price={product.price} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Product",
      name: product.name, image: absoluteUrl(photo.src),
      offers: { "@type": "Offer", price: product.price, priceCurrency: "KRW",
        availability: available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } }} />
    {page ? <LongProduct product={product} page={page} />
      : product.imported || product.detail ? <ShopProductDetail product={product} /> : <BasicProduct product={product} />}
  </>;
}

function BasicProduct({ product }: { product: Product }) {
  const isBoots = product.features.length > 0;

  return <article>
    <section className="sec cream">
      <Link className="back-link" href="/products">← 상품 목록</Link>
      <div className="split detail">
        <figure className="framed portrait">
          <ProductPhoto photo={isBoots ? product.wearing : product.cover} priority />
          {isBoots && <figcaption className="sticker sticker-end">비 그친 동네 한 바퀴 · 데모</figcaption>}
        </figure>
        <div className="detail-copy">
          {isBoots && <p className="hand kicker">비가 그친 뒤 생각난 산책 채비</p>}
          <h1>{product.name}</h1><p>{product.description}</p>
          <div className="price-row"><strong>{won(product.price)}</strong><span className="sticker">무료배송</span></div>
          <Link className="button primary" href="#purchase">옵션과 수량 고르기</Link>
        </div>
      </div>
    </section>
    <section className="sec sky" id="purchase">
      <SectionHeading kicker={isBoots ? "네 발에 한 짝씩" : "옵션과 수량"}>{isBoots ? "부츠 네 짝 " : "상품 "}<em>담기</em></SectionHeading>
      <div className="section-body"><ProductPurchase product={product} mobileBar generic={!isBoots} /></div>
    </section>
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
