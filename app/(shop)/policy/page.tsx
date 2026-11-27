import { mainPageMetadata } from "../../../lib/seo";
import { PageTitle } from "../../../components/store";

export const metadata = mainPageMetadata("/policy");

export default function PolicyPage() {
  return <section className="wrap page narrow policy">
    <PageTitle>배송·교환·환불</PageTitle>
    <section className="card"><h2>배송</h2>
    <p>노란 부츠 네 짝 한 세트, 무료배송. 기본 배송 안내는 3일입니다. 배송 기간의 산정 시작일과 영업일 적용 기준은 확인 중입니다. 도착일은 주문 상태를 확인한 뒤 안내합니다.</p>
    </section>
    <section className="card"><h2>교환</h2>
    <p>주문번호와 교환 사유를 확인한 뒤, 담당자가 교환 가능 여부와 비용을 안내합니다. 교환 조건과 접수 채널은 준비 중입니다.</p>
    </section>
    <section className="card"><h2>반품</h2>
    <dl>
      <dt>단순 변심</dt>
      <dd>계약내용을 담은 서면을 받은 날부터 7일 이내 신청할 수 있습니다. 상품을 더 늦게 받았다면 상품을 받은 날부터 7일입니다. 반품에 필요한 비용은 고객이 부담합니다. 반품비 금액과 접수 채널은 준비 중입니다.</dd>
      <dt>오배송 또는 설명과 다른 상품</dt>
      <dd>상품을 받은 날부터 3개월 이내이면서, 그 사실을 알았거나 알 수 있었던 날부터 30일 이내에 반품을 신청할 수 있습니다. 해당 반품 비용은 쇼핑몰이 부담합니다.</dd>
      <dt>단순 변심 반품이 제한되는 경우</dt>
      <dd>고객 책임으로 상품이 훼손되거나 사용으로 상품 가치가 현저히 감소한 경우 등 법정 제한 사유가 적용될 수 있습니다. 내용 확인을 위한 포장 개봉은 가능합니다.</dd>
    </dl>
    </section>
    <section className="card"><h2>환불</h2>
    <p>쇼핑몰이 반품 상품을 받은 날부터 3영업일 이내에 환불합니다. 상품을 공급하지 않은 경우에는 청약철회한 날부터 3영업일 이내에 환불합니다.</p>
    </section>
  </section>;
}
