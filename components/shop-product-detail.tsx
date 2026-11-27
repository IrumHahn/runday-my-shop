import Link from "next/link";
import { won } from "../lib/brand";
import type { Product } from "../lib/types";
import { ProductPurchase } from "./purchase";
import { ProductPhoto } from "./store";

export function ShopProductDetail({ product, preview = false }: { product: Product; preview?: boolean }) {
  const detail = product.detail;
  const photos = detail?.extraPhotos ?? [];
  const points = detail?.points ?? [];
  return <article className="shop-product-detail">
    <section className="sec cream">
      <Link className="back-link" href="/products">← 상품 목록</Link>
      <div className="split detail">
        <figure className="framed square"><ProductPhoto photo={product.cover} priority /></figure>
        <div className="detail-copy">
          <h1>{product.name}</h1>
          <div className="price-row">
            {product.listPrice !== undefined && product.listPrice > product.price && <del>{won(product.listPrice)}</del>}
            <strong>{won(product.price)}</strong>
          </div>
          {preview && <p>관리자 미리보기에서는 주문할 수 없어요.</p>}
          <div id="purchase" inert={preview}><ProductPurchase product={product} generic showFreeShipping={false} /></div>
        </div>
      </div>
    </section>
    <section className="sec white shop-product-intro">
      <h2>{detail?.intro || "상품 소개"}</h2>
      <p className="section-body">{product.description}</p>
      {(points.length > 0 || photos.length > 0) && <ul className="section-body feature-grid">
        {Array.from({ length: Math.max(points.length, photos.length) }, (_, index) => <li className="card feature" key={index}>
          {photos[index] && <ProductPhoto photo={photos[index]} sizes="(min-width: 821px) 33vw, 100vw" />}
          {points[index] && <p>{points[index]}</p>}
        </li>)}
      </ul>}
    </section>
    {!!detail?.specs.length && <section className="sec cream">
      <h2>상품정보</h2>
      <div className="section-body table-wrap">
        <table><tbody>{detail.specs.map(({ label, value }, index) => <tr key={index}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>
      </div>
    </section>}
    <section className="sec white">
      <h2>배송·교환</h2>
      <div className="section-body shipping">
        <p>기본 배송 안내는 3일이에요. 도착일은 주문 상태를 확인한 뒤 안내해 드려요.</p>
        <Link href="/policy" className="text-link">배송·교환·환불 안내 →</Link>
      </div>
    </section>
    <section className="sec cream">
      <h2>자주 묻는 질문</h2>
      <div className="section-body faq-list">
        <details><summary>교환은 어떻게 문의하나요?</summary><p>주문번호와 교환 사유를 남겨 주세요. 담당자가 가능 여부와 비용을 안내해 드려요. <Link href="/contact">문의하기</Link></p></details>
      </div>
    </section>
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
