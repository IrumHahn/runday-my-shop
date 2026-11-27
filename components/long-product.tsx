import Link from "next/link";
import { won } from "../lib/brand";
import type { Product, ProductPage } from "../lib/types";
import { ProductDetailSections } from "./product-detail";
import { ProductPurchase } from "./purchase";
import { ProductPhoto, SectionHeading } from "./store";

/** 긴 상세페이지(스토리형 PDP). 부츠처럼 직접 만든 상품과 가져온 상품이 같은 틀을 쓴다. */
export function LongProduct({ product, page, preview = false }: { product: Product; page: ProductPage; preview?: boolean }) {
  const isBoots = product.features.length > 0;
  const detail = product.detail;
  const onSale = product.listPrice !== undefined && product.listPrice > product.price;
  return <article className="extended-product">
    <section className="sec cream">
      <Link className="back-link" href="/products">← 상품 목록</Link>
      <div className="split detail detail-intro">
        <h1 className="detail-opening">{page.opening}</h1>
        <figure className="framed square detail-photo">
          <ProductPhoto photo={page.heroPhoto ?? product.cover} priority />
          {page.captions?.hero && <figcaption className="sticker sticker-end">{page.captions.hero}</figcaption>}
        </figure>
        <div className="detail-copy">
          <p className="detail-name">{product.name}</p>
          <div className="price-row">
            {onSale && <del>{won(product.listPrice!)}</del>}
            <strong>{won(product.price)}</strong>
            {!product.imported && <span className="sticker">무료배송</span>}
          </div>
          <Link className="button primary" href="#purchase">옵션과 수량 고르기</Link>
        </div>
      </div>
    </section>
    <section className="sec sky" id="purchase" tabIndex={-1}>
      <SectionHeading kicker={isBoots ? "네 발에 한 짝씩" : "옵션과 수량"}>{isBoots ? "부츠 네 짝 " : "상품 "}<em>담기</em></SectionHeading>
      {preview && <p className="section-lead">관리자 미리보기에서는 주문할 수 없어요.</p>}
      <div className="section-body" inert={preview}>
        <ProductPurchase product={product} mobileBar={preview ? undefined : "purchase"} generic={!isBoots} showFreeShipping={!product.imported} />
      </div>
    </section>
    <ProductDetailSections detail={page} />
    {!!detail?.specs.length && <section className="sec cream">
      <SectionHeading kicker="판매처에서 확인한 사실">상품<em>정보</em></SectionHeading>
      <div className="section-body table-wrap">
        <table><tbody>{detail.specs.map(({ label, value }, index) => <tr key={index}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>
      </div>
    </section>}
    {!!detail?.detailImages.length && <section className="sec white">
      <details className="shop-detail-images">
        <summary>상세 이미지 모두 보기</summary>
        <div>{detail.detailImages.map((photo, index) =>
          <img key={index} src={photo.src} alt={photo.alt || `${product.name} 상세 이미지 ${index + 1}`} loading="lazy" decoding="async" />
        )}</div>
      </details>
    </section>}
  </article>;
}
