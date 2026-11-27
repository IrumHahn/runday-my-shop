import Link from "next/link";
import { LatestPosts } from "../../components/blog";
import { listPublishedPosts } from "../../lib/blog";
import { mainPageMetadata } from "../../lib/seo";
import { ProductPurchase } from "../../components/purchase";
import { ProductPhoto, SectionHeading } from "../../components/store";
import { brand, won } from "../../lib/brand";
import { featuredProduct, listProducts } from "../../lib/shop";

export const metadata = mainPageMetadata("/");

const story = [
  ["비가 그쳤어요", "강아지와 함께 집 앞을 한 바퀴 돌고 싶었어요."],
  ["문 앞에서 잠깐", "젖은 길을 걷고 나면 발이 지저분해질 것 같았어요."],
  ["부츠 네 짝이 떠올랐어요", "그날의 망설임에서 빗발상회의 산책 채비가 시작됐어요."],
];

const measurements = [
  ["4", "짝", "한 세트 구성"],
  ["25", "g", "한 짝의 무게"],
  ["1", "cm", "검정 밑창 두께"],
  ["15", "cm", "측정한 부츠의 안쪽 길이"],
];

const steps = [
  ["길 살피기", "비가 그치면 집 앞 길부터 살펴요."],
  ["네 짝 챙기기", "발마다 신길 부츠를 한 짝씩 꺼내요."],
  ["산책 다녀오기", "함께 동네를 한 바퀴 걸어요."],
  ["돌아와 정리하기", "부츠를 벗기고 네 짝을 한곳에 모아요."],
];

export default async function Home() {
  const [product, products, posts] = await Promise.all([featuredProduct(), listProducts(), listPublishedPosts(3)]);
  if (!product) return <><section className="wrap page"><h1>{brand.name}</h1><p>상품을 준비 중입니다.</p></section><LatestPosts posts={posts} /></>;

  const imported = products.filter((item) => item.imported && item.slug !== product.slug).slice(0, 4);
  const available = product.options.some((option) => option.stock > 0);
  const tape = ["노란 부츠 네 짝", "한 짝 25g", "검정 밑창 1cm", "한 세트 무료배송"];

  return <>
    <section className="hero">
      <div className="hero-copy">
        <div className="hero-note hand">산책 채비, 해 볼까?
          <svg aria-hidden="true" viewBox="0 0 92 48" fill="none"><path d="M3 5C22 27 49 35 85 30M70 18l16 12-15 13" /></svg>
        </div>
        <h1>비가 그친 뒤, <br /><span className="highlight">노란 부츠</span> <br />네 짝.</h1>
        <p>{brand.promise} <del>산책은 다음에?</del> 중국 왕쿼우공장에서 만들었어요.</p>
        <div className="hero-action">
          {available ? <Link href="#purchase" className="button primary">{brand.purchaseLabel}</Link> : <p className="stock">{brand.soldOut}</p>}
          <span className="hand">{won(product.price)} · 무료배송</span>
        </div>
      </div>
      <figure className="hero-photo">
        <ProductPhoto photo={product.cover} priority sizes="(min-width: 821px) 45vw, 100vw" />
        <span className="sticker sticker-start">네 발 산책 채비</span>
        <figcaption className="sticker sticker-end">상품 데모 이미지</figcaption>
      </figure>
    </section>

    <div className="tape">
      <p className="sr-only">{tape.join(" · ")}</p>
      <div className="tape-track" aria-hidden="true">{[0, 1].map((copy) =>
        <div key={copy}>{[0, 1].flatMap((repeat) => tape.map((item) => <span key={`${repeat}-${item}`}>{item} <b>✦</b></span>))}</div>
      )}</div>
    </div>

    <section className="traits" aria-label="상품 특징">
      {[["노란 부츠 네 짝", "한 세트로 네 발의 산책 채비를 해요.", "발마다 한 짝씩"],
        ["한 짝에 25g", "부츠 한 짝의 무게를 확인했어요.", "들어 보기 전에 숫자부터"],
        ["검정 밑창 1cm", "가까이 보면 지그재그 홈과 발바닥 무늬가 보여요.", "뒤집어서 한 번 더"]].map(([title, copy, note]) =>
        <div key={title}><h3>{title}</h3><p>{copy}</p><p className="hand">{note}</p></div>
      )}
    </section>

    <section className="sec white split story">
      <figure className="framed portrait">
        <ProductPhoto photo={product.mood} />
        <figcaption className="sticker sticker-end">물웅덩이 앞에서 · 데모</figcaption>
      </figure>
      <div>
        <SectionHeading kicker="빗발상회가 시작된 날">문 앞에서 <em>망설인</em> 날</SectionHeading>
        <ol className="section-body story-list">
          {story.map(([title, copy], index) => <li className="card" key={title}>
            <span className="number" aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="sec cream">
      <SectionHeading kicker="네 짝을 책상 위에 올려봤어요">숫자로 보는 <em>산책 채비</em></SectionHeading>
      <ul className="section-body stagger stats">
        {measurements.map(([number, unit, label], index) => <li className="card" key={label}>
          {index === 0 && <span className="sticker">한 상자에 쏙</span>}
          <strong>{number}<small>{unit}</small></strong><p>{label}</p>
        </li>)}
      </ul>
      <p className="footnote">안쪽 길이 15cm는 측정한 부츠의 값입니다. 해당 부츠의 사이즈는 확인 중입니다.</p>
    </section>

    <section className="sec white split specs">
      <figure className="framed square">
        <ProductPhoto photo={product.features[0]?.photo ?? product.cover} />
        <figcaption className="sticker sticker-end">뒤집어 본 한 짝 · 데모</figcaption>
      </figure>
      <div>
        <SectionHeading kicker="가까이에서 살펴봤어요">부츠의 <em>생김새</em></SectionHeading>
        <div className="section-body">
          <div className="set-bar" aria-label="한 세트는 부츠 네 짝으로 구성됩니다"><span>한 세트</span><div aria-hidden="true"><i /><i /><i /><i /></div><span>4짝</span></div>
          <p className="ruled">노란 겉감 아래 검정 밑창이 있고, 발목에는 은회색 스트랩이 달려 있어요.</p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="부츠 사양">
            <table><thead><tr><th scope="col">확인한 항목</th><th scope="col">제품 정보</th></tr></thead><tbody>
              <tr><th scope="row">만든 곳</th><td>중국 왕쿼우공장</td></tr>
              <tr className="table-accent"><th scope="row">밑창 두께</th><td><strong>1cm</strong></td></tr>
              <tr><th scope="row">안쪽 길이</th><td>15cm · 측정한 부츠 기준</td></tr>
            </tbody></table>
          </div>
        </div>
      </div>
    </section>

    <section className="sec cream">
      <SectionHeading kicker="장바구니에 담기 전에">우리 집 <em>산책 채비</em>에 맞을까요?</SectionHeading>
      <div className="section-body split fit-grid">
        <div className="card fit-good"><h3>이런 날에 떠올려 주세요</h3>
          <ul><li><b>○</b><div>비가 그쳤는데 젖은 길 때문에 산책을 망설인 날.<p className="hand">현관 앞에서 잠깐 고민했어요</p></div></li>
          <li><b>○</b><div>강아지 네 발에 신길 부츠를 한 번에 챙기고 싶을 때.</div></li></ul>
        </div>
        <div className="card fit-check"><h3>이럴 땐 먼저 확인해 주세요</h3>
          <ul><li><b>×</b><div>정확한 사이즈를 알아야 고를 수 있을 때.<p className="hand">측정한 부츠의 사이즈는 확인 중</p></div></li>
          <li><b>×</b><div>방수나 미끄럼 방지에 대한 시험 수치가 필요할 때.</div></li></ul>
        </div>
      </div>
    </section>

    <section className="sec white">
      <SectionHeading kicker="상품 사진을 볼 때">사진과 <em>확인한 정보</em></SectionHeading>
      <div className="section-body table-wrap comparison" tabIndex={0} role="region" aria-label="상품 사진과 실제 확인한 정보 비교">
        <table><thead><tr><th scope="col">살펴볼 부분</th><th scope="col">사진 속 모습</th><th scope="col">확인한 정보</th></tr></thead><tbody>
          <tr><th scope="row">구성</th><td>흰 바탕 위의 노란 부츠</td><td><strong>네 짝 한 세트</strong></td></tr>
          <tr><th scope="row">밑창</th><td>지그재그 홈과 발바닥 무늬</td><td><strong>두께 1cm</strong></td></tr>
          <tr><th scope="row">스트랩</th><td>빛을 받는 은회색 스트랩</td><td>반사 성능 수치는 확인 중</td></tr>
        </tbody></table>
      </div>
      <p className="hand table-hint">표를 옆으로 밀어서 볼 수 있어요.</p>
    </section>

    <section className="sec white">
      <SectionHeading kicker="비가 멎은 날의 동네 한 바퀴">현관에서 시작하는 <em>산책</em></SectionHeading>
      <ol className="section-body steps stagger">
        {steps.map(([title, copy], index) => <li className="card" key={title}>
          <span className="number">{index + 1}</span><h3>{title}</h3><p>{copy}</p>
        </li>)}
      </ol>
      <div className="storage">
        <div><h3>신기기 전</h3><p>네 짝을 나란히 꺼내요.</p></div>
        <div><h3>산책 뒤</h3><p>겉과 밑창에 묻은 흙을 살펴요.</p></div>
        <div><h3>다음 산책을 위해</h3><p>네 짝을 함께 정리해 둬요.</p></div>
      </div>
    </section>

    <section className="promise-strip" aria-label="빗발상회 상품 안내">
      {[["네 짝", "한 상자에 한 세트"], ["25g", "부츠 한 짝의 무게"], ["1cm", "검정 밑창 두께"], ["왕쿼우공장", "중국에서 제조"], ["무료배송", "부츠 네 짝 한 세트"]].map(([title, copy]) =>
        <div key={title}><h3>{title}</h3><p>{copy}</p></div>
      )}
    </section>

    <section className="sec sky" id="purchase">
      <SectionHeading kicker="문 앞에 놓아 둘 산책 채비">노란 부츠 <em>네 짝 담기</em></SectionHeading>
      <div className="section-body"><ProductPurchase product={product} mobileBar /></div>
    </section>

    <section className="sec cream">
      <SectionHeading kicker="산책 이야기 모으는 곳">구매 <em>후기</em></SectionHeading>
      <div className="section-body card review-empty"><h3>첫 구매 후기를 기다려요.</h3><p>구매 후기가 등록되면 여기에 모아 보여드릴게요.</p></div>
    </section>

    {imported.length > 0 && <section className="sec cream other-products">
      <h2>다른 상품</h2>
      <ul className="section-body catalog">
        {imported.map((item) => <li key={item.slug}>
          <Link className="catalog-item" href={`/products/${item.slug}`}>
            <ProductPhoto photo={item.cover} sizes="(min-width: 821px) 25vw, 50vw" />
            <h3>{item.name}</h3><strong>{won(item.price)}</strong>
          </Link>
        </li>)}
      </ul>
    </section>}

    <section className="sec white" id="faq">
      <SectionHeading kicker="담기 전에 궁금한 것">자주 묻는 <em>질문</em></SectionHeading>
      <div className="section-body split faq-grid">
        <div className="faq-list">
          <details><summary>한 상자에 몇 짝이 들어 있나요?</summary><p>노란 부츠 네 짝이 한 세트로 들어 있습니다.</p></details>
          <details><summary>안쪽 길이가 15cm면 어떤 사이즈인가요?</summary><p>15cm는 측정한 부츠의 안쪽 길이입니다. 해당 부츠의 사이즈는 확인 중입니다.</p></details>
          <details><summary>교환은 어떻게 문의하나요?</summary><p>주문번호와 교환 사유를 확인한 뒤, 담당자가 가능 여부와 비용을 안내합니다.</p></details>
        </div>
        <div className="shipping">
          <h3>배송 안내</h3>
          <dl><div><dt>배송비</dt><dd>무료배송</dd></div><div><dt>기본 안내</dt><dd>3일 · 기간 산정 기준 확인 중</dd></div><div><dt>도착일</dt><dd>주문 상태 확인 후 안내</dd></div></dl>
          <Link href="/policy" className="text-link">배송·교환·환불 자세히 보기 →</Link>
        </div>
      </div>
    </section>

    <section className="sec cream">
      <h2>산책과 주문 안내</h2>
      <div className="section-body guide-grid stagger">
        <Link className="card guide-card" href={`/products/${product.slug}#closeup`}>
          <div className="guide-photo"><ProductPhoto photo={product.features[1]?.photo ?? product.cover} sizes="(min-width: 821px) 32vw, 100vw" /></div>
          <h3>부츠 한 짝 가까이 보기</h3><p>검정 밑창과 은회색 스트랩을 살펴봐요.</p>
        </Link>
        <Link className="card guide-card" href="/policy"><h3>받기 전에 알아둘 것</h3><p>배송 기간과 교환·환불 안내를 확인해요.</p><span className="hand">배송 안내 보기 →</span></Link>
        <Link className="card guide-card" href="/contact"><h3>직접 물어볼 게 있어요</h3><p>산책 채비나 주문에 관해 궁금한 점을 남길 수 있어요.</p><span className="hand">문의 화면으로 →</span></Link>
      </div>
    </section>
    <LatestPosts posts={posts} />
  </>;
}
