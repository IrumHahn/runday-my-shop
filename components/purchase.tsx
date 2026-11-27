"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { brand, won } from "../lib/brand";
import { addToCart } from "../lib/cart";
import { trackAddToCart } from "../lib/tracking";
import type { Product } from "../lib/types";

type PurchaseProduct = Pick<Product, "slug" | "name" | "price" | "options">;

export function ProductPurchase({ product, mobileBar = false, generic = false, showFreeShipping = true }: { product: PurchaseProduct; mobileBar?: boolean | "purchase"; generic?: boolean; showFreeShipping?: boolean }) {
  const { slug, name, price, options } = product;
  const purchaseLabel = generic ? "장바구니 담기" : brand.purchaseLabel;
  const [optionId, setOptionId] = useState(options.find(({ stock }) => stock > 0)?.id ?? options[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");
  const [toast, setToast] = useState("");
  const [showBar, setShowBar] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const option = options.find(({ id }) => id === optionId);
  const limit = Math.min(20, Math.max(0, option?.stock ?? 0));
  const amount = Math.min(quantity, limit || 1);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const area = form.current;
    if (!mobileBar || !area) return;

    let purchaseVisible = true;
    const updateBar = () => setShowBar(!purchaseVisible && window.scrollY >= window.innerHeight * .9);
    const observer = new IntersectionObserver(([entry]) => {
      purchaseVisible = entry.isIntersecting;
      updateBar();
    }, { rootMargin: "-64px 0px 0px 0px" });
    observer.observe(area);
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateBar);
      window.removeEventListener("resize", updateBar);
    };
  }, [mobileBar]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!option || !limit) return;
    window.clearTimeout(timer.current);
    const result = addToCart({ slug, optionId, quantity: amount }, option.stock);
    if (!result.added) {
      setNotice("장바구니에 담은 수량과 합하면 재고를 초과합니다.");
      setToast("");
      return;
    }

    trackAddToCart({ slug, quantity: amount }, price);
    setNotice("");
    setToast(result.persisted ? "담았어요" : "담았어요. 새로고침하면 장바구니가 초기화됩니다.");
    window.dispatchEvent(new Event("storefront:cart-added"));
    timer.current = window.setTimeout(() => setToast(""), 2000);
  }

  return <>
    <form className="purchase" ref={form} onSubmit={submit}>
      {!(generic && options.length === 1 && options[0].id === "single") && <div className="option-list" role="group" aria-label="상품 옵션">
        {options.map((entry) => <button key={entry.id} type="button" className="option-card"
          aria-pressed={entry.id === optionId} onClick={() => {
            setOptionId(entry.id);
            setQuantity(1);
            setNotice("");
          }}>
          <span>{entry.label} {entry.stock <= 0 && <span className="option-badge">품절</span>}</span>
          <span>{won(price)}</span>
          {!generic && <small>노란 부츠 네 짝을 한 세트로 보내드려요.</small>}
        </button>)}
      </div>}
      <div className="purchase-box">
        <h3>{generic ? purchaseLabel : "부츠 네 짝 담기"}</h3>
        <div className="purchase-row">
          <span>수량</span>
          <div className="stepper">
            <button type="button" aria-label="수량 줄이기" disabled={amount <= 1} onClick={() => setQuantity(amount - 1)}>−</button>
            <output aria-label="선택 수량">{amount}</output>
            <button type="button" aria-label="수량 늘리기" disabled={amount >= limit} onClick={() => setQuantity(amount + 1)}>+</button>
          </div>
        </div>
        {showFreeShipping && <div className="purchase-row"><span>배송</span><strong>무료배송</strong></div>}
        {!generic && <div className="purchase-row"><span>구성</span><strong>한 세트에 네 짝</strong></div>}
        <div className="purchase-total"><span>합계</span><output>{won(price * amount)}</output></div>
        <button className="button primary full purchase-button" disabled={!limit}>{limit ? purchaseLabel : "품절"}</button>
        {!generic && <>
          <p className="hand purchase-note">네 발에 한 짝씩!</p>
          {mobileBar !== "purchase" && <p className="package-note"><strong>상자 안에 든 것</strong><br />노란 부츠 네 짝</p>}
        </>}
        {!limit && <p className="stock">{generic ? "현재 품절입니다." : brand.soldOut}</p>}
        {notice && <p className="feedback" role="status">{notice}</p>}
      </div>
    </form>
    {!generic && <div className="quantity-cards" aria-label="구매 수량별 금액">
      {[1, 2, 3].map((sets) => <div className="quantity-card" key={sets}>
        <p className="hand">{sets * 4}짝 구성</p>
        <h3>{sets}세트</h3>
        <p>노란 부츠 {sets * 4}짝 · 무료배송</p>
        <strong>{won(price * sets)}</strong>
      </div>)}
    </div>}
    <div className="toast-region" role="status">
      {toast && <div className="cart-toast">{toast} <Link href="/cart">장바구니 보기 →</Link></div>}
    </div>
    {mobileBar && <div className="mobile-buy" data-visible={showBar} inert={!showBar}>
      {mobileBar === "purchase" ? <>
        <strong>{won(price * amount)}</strong>
        <a href="#purchase">구매하기</a>
      </> : <>
        <div><span>{name}</span><strong>{won(price * amount)}</strong></div>
        <button type="button" disabled={!limit} onClick={() => form.current?.requestSubmit()}>{limit ? "담기" : "품절"}</button>
      </>}
      {notice && <p className="mobile-feedback" role="status">{notice}</p>}
    </div>}
  </>;
}
