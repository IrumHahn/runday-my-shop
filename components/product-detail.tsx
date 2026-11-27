import Link from "next/link";
import { defaultHeadings } from "../data/product-details";
import type { PageSection, ProductPage } from "../lib/types";
import { ProductPhoto, SectionHeading } from "./store";

/** "현관에서 *떠올린 부츠*" → 별표 사이를 <em>으로 */
function Title({ text }: { text: string }) {
  return <>{text.split(/\*([^*]+)\*/).map((part, index) => index % 2 ? <em key={index}>{part}</em> : part)}</>;
}

function Heading({ page, section }: { page: ProductPage; section: PageSection }) {
  const custom = page.headings?.[section];
  const fallback = defaultHeadings[section];
  return <SectionHeading kicker={custom?.kicker || fallback.kicker}><Title text={custom?.title || fallback.title} /></SectionHeading>;
}

function Caption({ text }: { text?: string }) {
  return text ? <figcaption className="sticker sticker-end">{text}</figcaption> : null;
}

export function ProductDetailSections({ detail }: { detail: ProductPage }) {
  const captions = detail.captions ?? {};
  return <div className="long-detail">
    {detail.story.length > 0 && <section className="sec white">
      <Heading page={detail} section="story" />
      <div className="section-body detail-story">
        {detail.story.map((line, index) => <p key={index}>{line}</p>)}
      </div>
    </section>}

    {(detail.facts.length > 0 || detail.closeups.length > 0) && <section className="sec cream" id="closeup">
      <Heading page={detail} section="facts" />
      {detail.facts.length > 0 && <ul className="section-body detail-facts">
        {detail.facts.map(([label, copy], index) => <li key={index}>
          <strong>{label}</strong><p>{copy}</p>
        </li>)}
      </ul>}
      {detail.closeups.length > 0 && <div className="section-body feature-grid">
        {detail.closeups.map((photo, index) => <figure className="framed square detail-photo" key={index}>
          <ProductPhoto photo={photo} sizes="(min-width: 821px) 45vw, 100vw" />
          <Caption text={captions.closeup} />
        </figure>)}
      </div>}
    </section>}

    {detail.steps.length > 0 && <section className="sec white">
      <Heading page={detail} section="steps" />
      <div className={detail.walkPhoto ? "section-body split story" : "section-body story"}>
        <ol className="story-list">
          {detail.steps.map(([label, copy], index) => <li className="card" key={index}>
            <span className="number" aria-hidden="true">{index + 1}</span>
            <div><h3>{label}</h3><p>{copy}</p></div>
          </li>)}
        </ol>
        {detail.walkPhoto && <figure className="framed portrait detail-photo">
          <ProductPhoto photo={detail.walkPhoto} />
          <Caption text={captions.walk} />
        </figure>}
      </div>
    </section>}

    {(detail.fit.length > 0 || detail.skip.length > 0) && <section className="sec cream">
      <Heading page={detail} section="fit" />
      <div className="section-body split fit-grid">
        {detail.fit.length > 0 && <div className="card fit-good">
          <h3>이런 분께 맞아요</h3>
          <ul>{detail.fit.map((line, index) => <li key={index}><b aria-hidden="true">○</b><span>{line}</span></li>)}</ul>
        </div>}
        {detail.skip.length > 0 && <div className="card fit-check">
          <h3>이런 분께는 안 맞아요</h3>
          <ul>{detail.skip.map((line, index) => <li key={index}><b aria-hidden="true">×</b><span>{line}</span></li>)}</ul>
        </div>}
      </div>
    </section>}

    {detail.days.length > 0 && <section className="sec sky">
      <Heading page={detail} section="days" />
      <dl className="section-body detail-days">
        {detail.days.map(([label, copy], index) => <div key={index}><dt>{label}</dt><dd>{copy}</dd></div>)}
      </dl>
    </section>}

    {detail.package.length > 0 && <section className="sec white">
      <Heading page={detail} section="package" />
      <div className="section-body table-wrap detail-package">
        <table><tbody>
          {detail.package.map(([label, copy], index) => <tr key={index}><th scope="row">{label}</th><td>{copy}</td></tr>)}
        </tbody></table>
      </div>
    </section>}

    {detail.questions.length > 0 && <section className="sec cream" id="faq">
      <Heading page={detail} section="questions" />
      <div className="section-body faq-list detail-faq">
        {detail.questions.map(([question, answer], index) => <details key={index}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </div>
    </section>}

    {detail.promises.length > 0 && <section className="sec promise-strip detail-promises">
      <Heading page={detail} section="promises" />
      <ul className="section-body">
        {detail.promises.map(([label, copy], index) => <li key={index}><h3>{label}</h3><p>{copy}</p></li>)}
      </ul>
    </section>}

    {detail.shipping.length > 0 && <section className="sec white">
      <Heading page={detail} section="shipping" />
      <div className="section-body shipping detail-shipping">
        <dl>{detail.shipping.map(([label, copy], index) => <div key={index}><dt>{label}</dt><dd>{copy}</dd></div>)}</dl>
        <Link href="/policy" className="text-link">배송·교환·환불 자세히 보기 →</Link>
      </div>
    </section>}
  </div>;
}
