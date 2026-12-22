const scripts = [
    { id: 'ship-01', category: '배송', icon: '↗', title: '배송이 늦거나 도착일이 궁금해요', keywords: '배송 지연 언제 도착 배송 조회 운송장', context: '주문 상태와 택배사 배송 이력을 확인하는 문의', phone: '고객님, 배송 상태 확인 도와드리겠습니다. 네이버와 쿠팡 중 어디에서 구매하셨는지, 주문자 성함과 상품명을 알려주시겠어요? 판매자 주문 내역에서 찾아 확인되는 배송 상태와 일정을 안내드리겠습니다.', online: '안녕하세요, 고객님. 배송이 늦어져 불편을 드려 죄송합니다. 주문번호를 남겨주시면 출고 여부, 운송장 번호, 택배사 이동 내역을 확인해 현재 상태와 확인 가능한 예상 일정을 안내드리겠습니다.\n\n택배사 조회에 변동이 없거나 안내된 일정이 지난 경우에는 확인 후 다시 안내드리겠습니다. 배송 일정은 택배사 사정에 따라 달라질 수 있습니다.', note: '주문 조회 후 확인된 정보만 안내하세요. 확정되지 않은 도착일을 약속하지 마세요.' },
    { id: 'ship-02', category: '배송', icon: '↗', title: '배송 조회가 되지 않아요', keywords: '운송장 조회 안됨 송장 번호 택배 추적', context: '송장 등록 후 택배사 조회가 되지 않는 문의', phone: '고객님, 불편을 드려 죄송합니다. 네이버와 쿠팡 중 구매하신 곳과 주문자 성함, 상품명을 알려주시면 판매자 주문 내역에서 송장 등록과 실제 출고 여부를 확인하겠습니다.', online: '안녕하세요, 고객님. 운송장 번호가 등록된 직후에는 택배사 시스템에 정보가 반영되기 전까지 조회되지 않을 수 있습니다. 주문번호를 보내주시면 송장 번호와 실제 출고 여부를 확인해 드리겠습니다.\n\n출고가 확인되었는데도 택배사 조회가 계속되지 않으면 택배사 인계 상태를 추가 확인한 뒤 안내드리겠습니다.', note: '송장만 생성된 상태인지 실제 택배사에 인계됐는지 구분해서 확인하세요.' },
    { id: 'ship-03', category: '배송', icon: '↗', title: '배송지를 변경하고 싶어요', keywords: '주소 변경 배송지 수정 주문 배송 전', context: '출고 전 주소 변경 가능 여부를 확인하는 문의', phone: '네이버와 쿠팡 중 어디에서 구매하셨는지, 주문자 성함과 상품명을 알려주시겠어요? 주문을 확인한 뒤 출고 전이라면 본인 확인 후 변경하실 주소를 받아 가능 여부를 안내드리겠습니다.', online: '안녕하세요, 고객님. 배송지 변경 가능 여부는 주문의 출고 단계에 따라 달라집니다. 주문번호와 변경하실 배송지를 보내주시면 먼저 출고·포장 진행 여부를 확인하겠습니다.\n\n변경이 가능한 경우 수정 결과를 다시 안내드리며, 이미 출고된 경우에는 변경이 제한될 수 있어 택배사 처리 가능 여부를 확인해 안내드리겠습니다.', note: '고객이 주소를 전달하면 주문 정보와 대조하고, 변경 완료 전에는 확정 안내하지 마세요.' },
    { id: 'ship-04', category: '배송', icon: '↗', title: '택배가 파손된 채 도착했어요', keywords: '배송 파손 깨짐 깨져서 금 갔어요 유리 밀폐용기 도자기 냄비', context: '배송 중 파손된 주방용품의 확인과 후속 조치 문의', phone: '받으신 상품이 파손되어 죄송합니다. 상품명과 파손 부위를 확인하고 처리 방법을 안내드리겠습니다. 확인을 위해 주문번호와 파손 사진을 접수해도 괜찮으실까요?', online: '안녕하세요, 고객님. 상품 파손으로 불편을 드려 죄송합니다. 빠른 확인을 위해 주문번호, 상품명, 파손 부위가 보이는 사진(가능하면 포장 상태 포함)을 보내주시겠어요?\n\n확인 후 교환·재배송 또는 환불 등 적용 가능한 처리 방법을 안내드리겠습니다. 포장재와 파손 상품은 확인이 끝날 때까지 보관해 주시고, 파손된 유리·도자기 제품은 안전을 위해 사용하지 말아 주세요.', note: '사진은 공식 접수 채널로만 받고, 파손 확인 후 실제 정책에 맞는 해결책을 제시하세요.' },
    { id: 'return-01', category: '반품', icon: '↶', title: '단순 변심으로 반품하고 싶어요', keywords: '반품 단순 변심 개봉 사용 포장 신청', context: '개봉·사용 여부와 반품 조건을 확인하는 문의', phone: '반품 조건부터 확인해 드리겠습니다. 네이버와 쿠팡 중 구매하신 곳, 주문자 성함과 상품명, 개봉·사용 여부를 알려주시겠어요? 주문 내역과 상품 상태를 확인해 절차와 비용을 안내드리겠습니다.', online: '안녕하세요, 고객님. 반품 가능 여부는 구매일, 상품 상태, 구성품·포장 보존 여부 및 상품별 반품 조건에 따라 달라집니다. 주문번호를 남겨주시면 적용 조건을 확인하겠습니다.\n\n단순 변심 반품의 배송비와 회수 방법은 주문 당시 안내된 정책을 확인해 안내드리며, 접수 전까지 상품과 구성품을 보관해 주세요. 사용 흔적이 있거나 위생·상품 특성상 제한되는 품목은 반품 가능 여부를 별도로 확인해야 합니다.', note: '주방용품은 사용·세척·식품 접촉 여부가 중요합니다. 정책과 상품 상태를 확인 전 반품 가능하다고 단정하지 마세요.' },
    { id: 'return-02', category: '반품', icon: '↶', title: '개봉하거나 한 번 사용했는데 반품되나요?', keywords: '개봉 사용 세척 조리 반품 가능', context: '주방용품의 개봉·세척·조리 사용 후 반품 가능 여부', phone: '상품을 개봉하거나 사용하셨는지, 세척 또는 조리하셨는지 확인해도 될까요? 상품별 반품 기준을 확인한 뒤 가능 여부를 정확히 안내드리겠습니다.', online: '안녕하세요, 고객님. 주방용품은 개봉 여부뿐 아니라 세척, 조리, 식품 접촉, 사용 흔적 및 구성품 상태에 따라 반품 가능 여부가 달라질 수 있습니다. 상품명과 현재 상태를 알려주시면 해당 상품의 반품 기준을 확인해 안내드리겠습니다.\n\n확인 전에는 추가 사용이나 세척을 잠시 멈추고, 포장재·부속품을 함께 보관해 주세요. 반품 접수 가능 여부와 비용은 주문별 정책 확인 후 확정 안내드립니다.', note: '사용 여부 판단을 고객에게만 맡기지 말고 적용되는 상품별 규정으로 확인하세요.' },
    { id: 'return-03', category: '반품', icon: '↶', title: '반품 배송비는 얼마인가요?', keywords: '반품 비용 배송비 왕복 택배비 무료', context: '반품 사유와 주문 조건별 비용 확인 문의', phone: '반품 사유와 주문 조건에 따라 비용이 달라질 수 있습니다. 구매하신 사이트와 주문자 성함, 상품명, 반품 사유를 알려주시면 해당 주문의 정확한 비용을 확인하겠습니다.', online: '안녕하세요, 고객님. 반품 배송비는 단순 변심인지, 상품 불량·오배송인지와 주문별 배송 조건에 따라 달라질 수 있습니다. 주문번호와 반품 사유를 알려주시면 해당 주문에 적용되는 회수비·왕복 배송비를 확인해 안내드리겠습니다.\n\n비용 확인 전 임의로 금액을 안내하지 않으며, 상품 불량이나 오배송이 의심되는 경우 사진과 함께 접수해 주시면 먼저 확인하겠습니다.', note: '금액은 주문 및 귀책 사유별 정책 확인 후 안내하세요. 추정 금액을 확정처럼 말하지 마세요.' },
    { id: 'return-04', category: '반품', icon: '↶', title: '반품 후 환불은 언제 되나요?', keywords: '환불 반품 회수 입금 카드 취소 처리 기간', context: '반품 회수·검수와 결제수단별 환불 상태 문의', phone: '네이버와 쿠팡 중 구매하신 곳, 주문자 성함과 상품명을 알려주시겠어요? 반품 회수·검수 상태와 환불 처리 단계를 조회해 확인된 일정을 안내드리겠습니다.', online: '안녕하세요, 고객님. 반품 환불 진행 상태를 확인해 드리겠습니다. 주문자 성함과 상품명, 구매하신 사이트를 보내주시면 상품 회수 여부, 입고·검수 상태, 환불 요청 여부를 확인해 현재 단계와 다음 절차를 안내드리겠습니다.\n\n환불 반영 시점은 결제수단과 카드사·결제사의 처리 일정에 따라 다를 수 있어, 확인된 처리일과 결제수단별 안내 기준을 구분해 안내드립니다.', note: '회수 전·검수 중·환불 요청 완료 상태를 구분하고 확인된 처리 일자만 전달하세요.' },
    { id: 'exchange-01', category: '교환', icon: '⇄', title: '다른 크기나 색상으로 교환하고 싶어요', keywords: '교환 냄비 프라이팬 사이즈 색상 옵션', context: '주방용품 옵션 재고와 교환 가능 여부 문의', phone: '교환 조건 확인해 드리겠습니다. 구매하신 사이트와 주문자 성함, 상품명, 현재 옵션과 바꾸실 옵션을 알려주시면 주문 내역과 재고를 확인하겠습니다.', online: '안녕하세요, 고객님. 교환을 원하시는 상품명과 현재 옵션, 변경 희망 옵션을 알려주세요. 주문번호와 함께 확인해 교환 가능 여부, 옵션 재고, 추가 비용 및 회수 방법을 안내드리겠습니다.\n\n주방용품은 개봉·사용·세척 여부에 따라 교환 조건이 달라질 수 있으니 상품 상태도 함께 알려주시기 바랍니다.', note: '옵션 차액·배송비와 상품 사용 여부를 확인하기 전 접수 완료로 안내하지 마세요.' },
    { id: 'exchange-02', category: '교환', icon: '⇄', title: '상품 불량이나 구성품 누락으로 교환하고 싶어요', keywords: '불량 코팅 벗겨짐 손잡이 누락 뚜껑 부속', context: '기능 이상, 외관 불량, 부속품 누락 확인 문의', phone: '불편을 드려 죄송합니다. 어떤 상품에서 어떤 문제가 있었는지 확인하겠습니다. 주문번호와 문제 부위 사진을 접수해도 괜찮으실까요? 확인 후 교환 등 처리 방법을 안내드리겠습니다.', online: '안녕하세요, 고객님. 상품 상태로 불편을 드려 죄송합니다. 주문번호, 상품명, 누락되거나 문제가 있는 부위, 확인 가능한 사진을 보내주시면 상품 불량 또는 구성품 누락 여부를 확인하겠습니다.\n\n확인 후 부품 발송, 교환, 환불 등 해당 상품과 주문에 적용 가능한 방법을 안내드리겠습니다. 조리도구의 코팅·열 관련 이상이 의심되면 안전을 위해 사용을 중단하고 상품과 포장재를 보관해 주세요.', note: '사진과 주문 내역을 확인하고, 안전 문제 가능성이 있으면 사용 중단을 먼저 안내하세요.' },
    { id: 'exchange-03', category: '교환', icon: '⇄', title: '교환 상품은 언제 다시 받나요?', keywords: '교환 재배송 언제 출고 회수 배송 일정', context: '교환 회수·검수·재출고 일정을 확인하는 문의', phone: '구매하신 사이트와 주문자 성함, 상품명을 알려주시면 교환 상품의 회수·검수·재출고 상태를 확인해 현재 단계와 일정을 안내드리겠습니다.', online: '안녕하세요, 고객님. 교환 상품의 현재 진행 상황을 확인해 드리겠습니다. 주문번호 대신 주문자 성함과 상품명, 구매하신 사이트를 보내주셔도 조회를 도와드릴 수 있습니다. 기존 상품 회수, 입고 확인, 교환 상품 출고 여부를 확인해 현재 단계와 다음 일정을 안내드리겠습니다.\n\n재고와 회수·검수 상태에 따라 출고 시점이 달라질 수 있으므로 확정되지 않은 날짜는 약속드리지 않고 확인된 일정으로 안내하겠습니다.', note: '회수 또는 재출고가 실제 완료됐는지 시스템에서 확인한 뒤 일정 안내하세요.' },
    { id: 'product-01', category: '상품', icon: '◇', title: '인덕션에서도 사용할 수 있나요?', keywords: '인덕션 IH 하이라이트 가스레인지 전기레인지 열원', context: '냄비·팬의 호환 열원과 사용 가능 여부 문의', phone: '상품명이나 모델명을 확인해도 될까요? 제품 사양에서 인덕션 사용 가능 여부를 확인해 정확히 안내드리겠습니다.', online: '안녕하세요, 고객님. 인덕션 사용 가능 여부는 제품별 바닥 구조와 제조사 표기에 따라 다릅니다. 정확한 상품명이나 모델명(또는 상품 페이지 링크)을 알려주시면 공식 상품 사양의 사용 가능 열원을 확인해 안내드리겠습니다.\n\n인덕션 가능 여부가 확인되지 않은 제품은 사용 가능하다고 단정하지 않으며, 제품 바닥이나 설명서의 열원 표시도 함께 확인해 주세요.', note: '재질만으로 인덕션 호환을 추정하지 말고 해당 모델 사양을 확인하세요.' },
    { id: 'product-02', category: '상품', icon: '◇', title: '전자레인지·오븐·식기세척기에 써도 되나요?', keywords: '전자레인지 오븐 식기세척기 dishwasher microwave 사용 가능', context: '제품별 전자레인지·오븐·식기세척기 사용 가능 여부', phone: '제품마다 사용 가능 기기가 다릅니다. 상품명이나 모델명을 알려주시면 공식 사용 안내를 확인해 전자레인지, 오븐, 식기세척기별로 안내드리겠습니다.', online: '안녕하세요, 고객님. 전자레인지·오븐·식기세척기 사용 가능 여부는 제품 소재와 손잡이·뚜껑 등 구성품에 따라 다를 수 있습니다. 상품명 또는 모델명을 알려주시면 각 기기별 공식 사용 가능 여부와 온도 제한이 안내된 경우 해당 조건까지 확인해 드리겠습니다.\n\n확인 전에는 오븐이나 전자레인지에 넣지 말아 주세요. 특히 금속 부품이 포함된 제품은 전자레인지 사용 여부를 반드시 제품 설명서에서 확인해야 합니다.', note: '제품별 공식 설명서에서 기기별 가능 여부·온도 범위를 확인하세요. 모든 소재에 통용되는 답은 없습니다.' },
    { id: 'product-03', category: '상품', icon: '◇', title: '제품 소재와 코팅은 무엇인가요?', keywords: '재질 소재 코팅 불소수지 스테인리스 세라믹 안전', context: '주방용품의 소재·코팅·식품 접촉 관련 확인 문의', phone: '정확한 소재는 상품별로 달라 상품명이나 모델명을 확인하겠습니다. 공식 상품 정보에 기재된 소재와 코팅 내용을 확인해 안내드리겠습니다.', online: '안녕하세요, 고객님. 소재와 코팅 정보는 상품별 사양을 기준으로 안내드립니다. 정확한 상품명이나 모델명을 보내주시면 본체·손잡이·뚜껑 등 부위별 소재와 공식적으로 안내된 코팅 정보를 확인해 드리겠습니다.\n\n식품 접촉 안전성이나 특정 성분 포함 여부는 인증·시험 자료 또는 제조사 공식 표기에서 확인된 내용만 안내드릴 수 있습니다. 확인되지 않은 안전성 표현은 단정하지 않겠습니다.', note: '소재·코팅 및 안전성 관련 답변은 상품의 공식 사양·인증 자료를 근거로 하세요.' },
    { id: 'product-04', category: '상품', icon: '◇', title: '처음 사용할 때 세척이나 길들이기가 필요한가요?', keywords: '첫 사용 세척 연마제 제거 길들이기 시즈닝 냄비 팬', context: '새 제품의 첫 세척과 사용 전 관리 문의', phone: '제품 소재와 코팅에 따라 첫 사용법이 다릅니다. 상품명이나 모델명을 확인해 제조사 안내에 맞는 세척·사용 방법을 알려드리겠습니다.', online: '안녕하세요, 고객님. 첫 세척과 사용 전 준비 방법은 스테인리스, 코팅 팬, 주물 등 소재와 제품에 따라 다릅니다. 상품명 또는 모델명을 알려주시면 해당 제품 설명서의 세척·길들이기 안내를 확인해 단계별로 전달드리겠습니다.\n\n확인 전에는 연마 수세미나 강한 세제를 사용하지 마시고, 제품에 동봉된 설명서가 있다면 그 안내를 우선 따라 주세요.', note: '모든 프라이팬에 같은 길들이기 방법을 안내하지 말고 제품 설명서를 기준으로 하세요.' },
    { id: 'product-05', category: '상품', icon: '◇', title: '크기·구성품·재고를 알고 싶어요', keywords: '사이즈 지름 용량 구성 뚜껑 포함 재고 입고', context: '주방용품 치수·용량·구성·판매 상태 문의', phone: '상품명이나 모델명을 알려주시면 표기된 크기와 구성품, 현재 재고를 확인해 안내드리겠습니다. 어떤 정보가 가장 궁금하신가요?', online: '안녕하세요, 고객님. 정확한 상품명이나 모델명을 보내주시면 공식 상품 정보 기준으로 크기(표기된 경우 지름·용량), 구성품, 옵션별 현재 판매 상태를 확인해 안내드리겠습니다.\n\n재고와 재입고 일정은 수시로 바뀔 수 있어 확인 시점의 정보로 안내드리며, 상세 페이지에 없는 치수나 구성은 확인 후 답변드리겠습니다.', note: '치수·용량·구성품은 상품 페이지의 표기값을 확인하고 재고는 실시간 정보임을 알리세요.' },
    { id: 'naver-01', category: '네이버', icon: 'N', title: '네이버에서 구매확정했는데 반품할 수 있나요?', keywords: '네이버 스마트스토어 네이버페이 구매확정 반품 반품접수 철회', context: '구매확정 후 반품 가능 여부와 접수 경로 문의', phone: '구매확정하셨더라도 반품 가능 여부를 바로 단정하지 않고 주문 상태와 상품 상태부터 확인하겠습니다. 주문자 성함과 상품명, 구매 시기를 알려주시면 판매자 주문 내역에서 확인하겠습니다.', online: '안녕하세요, 고객님. 네이버에서 구매확정하신 주문도 구매확정 사실만으로 반품 가능 여부를 단정할 수는 없습니다. 구매 시점, 반품 사유, 상품 개봉·사용 여부와 주문 상태를 확인한 뒤 적용 기준을 안내드리겠습니다.\n\n주문자 성함, 상품명, 대략적인 구매 시기(또는 네이버 주문내역 화면)를 보내주시면 판매자 주문 내역을 확인하겠습니다. 네이버페이 주문에서 반품 신청이 보이지 않거나 처리 협의가 어려운 경우에는 네이버페이 고객센터의 안내 경로도 함께 확인해 드리겠습니다.', note: '구매확정 후에도 무조건 불가/가능이라고 답하지 마세요. 구매확정은 플랫폼 처리 단계이고, 반품 사유·기간·상품 상태와 관련 법령 및 판매자 정책을 확인해야 합니다.', source: 'https://help.pay.naver.com/faq/content.help?faqId=11737', sourceLabel: '네이버페이 공식 도움말 · 구매확정 후 반품' },
    { id: 'naver-02', category: '네이버', icon: 'N', title: '네이버 주문을 조회하고 싶어요', keywords: '네이버 스마트스토어 주문 확인 주문번호 조회 성함 연락처 주문내역', context: '고객이 주문번호를 모를 때 네이버 판매자 주문을 찾는 문의', phone: '주문번호를 모르셔도 괜찮습니다. 네이버 주문의 상품명과 주문자 성함, 구매하신 대략적인 날짜를 알려주시면 판매자 주문 내역에서 찾아보겠습니다. 본인 확인에 추가 정보가 필요하면 필요한 범위만 안내드리겠습니다.', online: '안녕하세요, 고객님. 주문번호를 모르셔도 주문 조회를 도와드릴 수 있습니다. 주문하신 상품명과 주문자 성함, 구매하신 대략적인 날짜를 알려주세요. 정보가 일치하지 않으면 본인 확인을 위해 등록 연락처 일부 등 필요한 정보만 추가로 요청드릴 수 있습니다.\n\n네이버 계정 비밀번호, 인증번호, 카드 전체 번호는 요청하지 않습니다. 네이버 주문 내역 화면을 보내실 때는 주소·연락처 등 불필요한 개인정보를 가려 주세요.', note: '고객에게 주문번호를 먼저 요구하지 말고 판매자센터 검색을 진행하세요. 개인정보는 주문 확인에 필요한 최소 범위만 받으세요.' },
    { id: 'naver-03', category: '네이버', icon: 'N', title: '네이버 반품 신청 버튼이 보이지 않아요', keywords: '네이버 반품 버튼 없음 구매확정 신청 불가 주문상태', context: '플랫폼 주문 화면에서 반품 접수 메뉴를 찾지 못하는 문의', phone: '불편을 드려 죄송합니다. 주문 상태를 판매자 쪽에서 먼저 확인하겠습니다. 상품명과 주문자 성함, 구매하신 날짜를 알려주시겠어요? 확인 후 가능한 접수 경로를 안내드리겠습니다.', online: '안녕하세요, 고객님. 네이버 주문 화면에 반품 신청 메뉴가 보이지 않는 경우 주문 상태나 구매확정 여부에 따라 접수 경로가 달라질 수 있습니다. 상품명과 주문자 성함, 구매 시기를 알려주시면 판매자 주문 내역과 현재 클레임 상태를 확인하겠습니다.\n\n접수가 가능한 경우 해당 주문에서 이용할 수 있는 방법을 안내드리고, 플랫폼에서 신청할 수 없는 상태라면 네이버페이 고객센터의 공식 문의 경로를 함께 안내드리겠습니다. 상품을 먼저 임의 발송하지 말고 회수 방법 확인 후 진행해 주세요.', note: '임의 반송을 안내하지 말고 주문 상태 확인 및 플랫폼 접수 가능 경로를 먼저 확인하세요.', source: 'https://help.pay.naver.com/faq/content.help?faqId=11737', sourceLabel: '네이버페이 공식 도움말 · 반품신청/철회' },
    { id: 'naver-04', category: '네이버', icon: 'N', title: '네이버 구매확정 후 환불은 어떻게 되나요?', keywords: '네이버 구매확정 환불 취소 반품 완료 환급', context: '구매확정 이후 취소·반품 처리와 환불 상태 문의', phone: '주문 상태와 반품 처리 여부를 확인한 뒤 환불 진행 상황을 안내드리겠습니다. 네이버 주문자 성함과 상품명, 대략적인 구매 시기를 알려주시겠어요?', online: '안녕하세요, 고객님. 환불 여부와 진행 단계는 주문의 구매확정·반품 처리 상태를 확인해야 정확히 안내드릴 수 있습니다. 주문자 성함, 상품명, 구매 시기를 보내주시면 판매자 주문 내역에서 반품 완료 및 환불 처리 상태를 확인하겠습니다.\n\n반품 완료로 확인되었는데 결제수단에 환불이 반영되지 않았다면 네이버페이 주문상세의 환불수단·처리 내역도 확인해 주세요. 결제수단별 반영 시점은 다를 수 있습니다.', note: '판매자 반품완료 처리와 실제 결제수단 환불 반영은 구분해 안내하세요.', source: 'https://help.sell.smartstore.naver.com/faq/content.help?faqId=3879', sourceLabel: '스마트스토어센터 공식 도움말 · 반품 처리' },
    { id: 'coupang-01', category: '쿠팡', icon: 'C', title: '쿠팡에서 주문한 상품을 반품하고 싶어요', keywords: '쿠팡 반품 신청 마이쿠팡 판매자 배송 로켓배송', context: '쿠팡 주문 유형별 반품 신청 경로와 판매자 확인 문의', phone: '쿠팡 주문이시군요. 상품 유형과 주문 상태에 따라 접수 방법이 다를 수 있어 판매자 주문 내역부터 확인하겠습니다. 상품명과 주문자 성함, 구매 시기를 알려주시겠어요?', online: '안녕하세요, 고객님. 쿠팡 주문은 상품 유형(로켓배송·판매자 배송 등)과 현재 주문 상태에 따라 반품 신청 및 회수 절차가 다를 수 있습니다. 먼저 마이쿠팡의 주문목록에서 해당 상품을 선택해 반품 신청 가능 여부를 확인해 주세요.\n\n판매자 확인이 필요한 주문이라면 상품명, 주문자 성함, 구매 시기를 보내주시면 주문 내역을 조회해 안내드리겠습니다. 반품 접수 전에 임의로 발송하지 마시고, 신청 화면에 표시된 회수 방법과 포장 안내를 따라 주세요.', note: '쿠팡 공식 정책도 상품·배송 유형에 따라 절차가 다를 수 있으니 주문 상세의 신청 경로를 우선 확인하세요.', source: 'https://www.coupang.com/np/etc/returnPolicy', sourceLabel: '쿠팡 공식 취소·반품 안내' },
    { id: 'coupang-02', category: '쿠팡', icon: 'C', title: '쿠팡 주문번호를 모르는데 조회할 수 있나요?', keywords: '쿠팡 주문 조회 주문번호 모름 성함 주문 찾기', context: '고객이 쿠팡 주문번호 없이 판매자에게 주문 확인을 요청하는 경우', phone: '주문번호를 모르셔도 괜찮습니다. 쿠팡에서 구매하신 상품명과 주문자 성함, 대략적인 구매 날짜를 알려주시면 판매자 주문 내역에서 찾아보겠습니다. 확인이 어려우면 마이쿠팡 주문목록에서 상품명을 확인하는 방법을 안내드리겠습니다.', online: '안녕하세요, 고객님. 주문번호를 모르셔도 상품명, 주문자 성함, 대략적인 구매 날짜로 판매자 주문 내역을 확인해 보겠습니다. 주문 정보가 확인되지 않는 경우 마이쿠팡 주문목록에서 상품명과 주문 상태를 확인해 주시거나, 주문 상세 화면을 보내주실 수 있습니다.\n\n화면을 공유하실 때 주소·연락처 등 불필요한 개인정보는 가려 주세요. 계정 비밀번호나 인증번호는 절대 요청하지 않습니다.', note: '쿠팡 주문번호를 고객에게 필수로 요구하지 말고 판매자 시스템 검색을 먼저 시도하세요.' },
    { id: 'coupang-03', category: '쿠팡', icon: 'C', title: '쿠팡 구매확정 후 반품이 가능한가요?', keywords: '쿠팡 구매확정 반품 취소 가능 판매자배송 반품기간', context: '쿠팡 구매확정 후 반품 접수 가능 여부 문의', phone: '구매확정하신 상태만으로 반품 가능 여부를 바로 확답드리기는 어렵습니다. 주문 유형과 구매 시기, 반품 사유, 상품 사용 여부를 확인해 적용 기준과 접수 경로를 안내드리겠습니다.', online: '안녕하세요, 고객님. 쿠팡 구매확정 후 반품은 구매확정 여부만으로 가능·불가를 단정할 수 없으며, 주문 유형, 상품 수령일, 반품 사유와 상품 상태를 확인해야 합니다. 상품명과 주문자 성함, 대략적인 구매 시기와 반품 사유를 알려주시면 판매자 주문 내역을 확인하겠습니다.\n\n마이쿠팡에서 해당 주문의 반품 신청이 가능한지 먼저 확인해 주시고, 접수 메뉴가 없거나 처리 경로가 확인되지 않으면 쿠팡 고객센터 또는 판매자 문의 경로에서 주문별 안내를 받아 주세요. 판매자 배송과 로켓배송의 회수 절차가 다를 수 있습니다.', note: '쿠팡 구매확정 후 반품을 일괄 보장하거나 거절하지 마세요. 주문 상세의 접수 가능 상태와 상품별 조건을 확인하세요.', source: 'https://www.coupang.com/np/etc/returnPolicy', sourceLabel: '쿠팡 공식 취소·반품 안내' },
    { id: 'coupang-04', category: '쿠팡', icon: 'C', title: '쿠팡 반품 회수가 오지 않아요', keywords: '쿠팡 반품 회수 방문 택배기사 회수 지연', context: '쿠팡 반품 접수 후 회수 일정이 지연되는 문의', phone: '회수가 지연되어 불편을 드려 죄송합니다. 주문 유형과 반품 접수 상태를 확인하겠습니다. 쿠팡 주문자 성함과 상품명을 알려주시면 판매자 쪽에서 확인 가능한 회수 상태를 살펴보겠습니다.', online: '안녕하세요, 고객님. 반품 회수 일정이 지나 불편을 드려 죄송합니다. 먼저 마이쿠팡에서 해당 반품의 회수 예정일과 회수 상태를 확인해 주세요.\n\n상품 유형에 따라 회수 주체와 일정이 다를 수 있습니다. 주문자 성함, 상품명, 반품 접수 시기를 알려주시면 판매자 주문 내역에서 확인 가능한 범위를 살펴보겠습니다. 쿠팡 주문 상세에 안내된 회수 예정일이 지났다면 해당 주문의 쿠팡 고객센터 문의 경로도 이용해 주세요.', note: '회수 일정·재방문 안내는 쿠팡 주문 화면에 표시된 주문별 정보를 기준으로 하세요.', source: 'https://news.coupang.com/archives/63766/', sourceLabel: '쿠팡 공식 FAQ · 반품 회수 안내' },
    { id: 'order-phone', category: '상품', icon: '◇', title: '전화로 상품을 주문하고 싶어요', keywords: '전화 주문 인터넷 주문 어렵다 상품 구매 전화', context: '전화 주문 접수와 상품·수량·배송·결제 정보 확인', phone: '전화 주문을 도와드리겠습니다. 어떤 상품을 주문하시겠어요?', online: '안녕하세요, 고객님. 전화 주문이 가능한 상품인지와 현재 재고를 확인한 뒤 주문 절차를 안내드리겠습니다. 상품명·옵션·수량 확인 후 수령인 정보와 배송지, 결제 방법을 순서대로 확인하겠습니다. 개인정보는 주문 접수에 필요한 범위에서만 확인합니다.', note: '주문 접수 권한과 결제 절차를 확인하고, 카드번호나 인증정보를 메모로 받지 마세요.' },
    { id: 'bulk-order', category: '상품', icon: '◇', title: '대량 주문이나 견적을 문의하고 싶어요', keywords: '대량 주문 도매 식당 수량 100개 단체 견적 할인', context: '대량 구매 재고·단가·납기·견적 확인 문의', phone: '대량 주문 문의 주셨군요. 상품명과 필요한 수량, 희망 납기를 말씀해 주시면 재고와 공급 가능 여부를 확인하겠습니다.', online: '안녕하세요, 고객님. 대량 주문 확인을 위해 상품명·옵션·수량·희망 납기를 알려주세요. 재고, 공급 가능 수량, 단가 및 배송 일정을 확인해 안내드리겠습니다. 대량 구매 할인이나 별도 견적은 확인 전 확답드리기 어려우며, 담당자 확인 후 회신드리겠습니다.', note: '재고·할인·납기를 확인하기 전 확정 약속하지 말고, 회신이 필요하면 동의받아 연락처를 확인하세요.' },
    { id: 'product-material-detail', category: '상품', icon: '◇', title: '304 스테인리스·제조국·제품 정보를 알고 싶어요', keywords: '304 스테인리스 등급 소재 제조국 원산지 무게 용량 식품용', context: '스테인리스 등급, 제조국, 무게 및 식품 접촉 정보 문의', phone: '정확한 상품명이나 모델명을 말씀해 주시면 소재 등급과 제조국 등 상품 정보를 확인해 안내드리겠습니다.', online: '안녕하세요, 고객님. 상품명이나 모델명을 알려주시면 공식 상품 정보와 제조사 자료를 확인해 소재 등급(예: 304 표기 여부), 제조국, 무게·용량, 식품 접촉 관련 안내를 항목별로 답변드리겠습니다.\n\n확인 가능한 자료에 없는 정보는 추측하지 않고 확인 후 안내드리겠습니다.', note: '소재 등급·원산지·식품 접촉 안전성은 상품별 공식 자료에 기재된 사실만 안내하세요.' },
    { id: 'product-spare-part', category: '상품', icon: '◇', title: '뚜껑이나 손잡이만 따로 구매할 수 있나요?', keywords: '뚜껑만 손잡이만 부품 별도 구매 부속 재고', context: '주방용품 부품 별도 판매와 호환 여부 문의', phone: '부품 별도 구매가 가능한지 확인해 드리겠습니다. 사용 중인 상품명이나 모델명과 필요한 부품을 말씀해 주시겠어요?', online: '안녕하세요, 고객님. 뚜껑·손잡이 등 부품의 별도 판매 여부와 호환 가능 여부는 상품 모델별로 다릅니다. 상품명·모델명과 필요한 부품을 알려주시면 별도 판매 여부, 재고 및 주문 방법을 확인해 안내드리겠습니다.', note: '모델 호환과 부품 재고 확인 후 안내하고, 확인 전 호환된다고 단정하지 마세요.' },
    { id: 'angry-delivery', category: '배송', icon: '↗', title: '배송 지연으로 고객이 강하게 항의해요', keywords: '배송 늦다 화남 항의 주문한지 오래 배송지연', context: '배송 지연에 대한 사과와 주문 조회 및 후속 안내', phone: '오래 기다리게 해드려 죄송합니다. 주문 내역과 배송 상황부터 확인하겠습니다. 잠시만 기다려 주시겠어요?', online: '안녕하세요, 고객님. 배송이 지연되어 불편을 드려 죄송합니다. 주문 상태와 택배사 이동 내역을 확인해 현재 위치와 확인 가능한 배송 일정을 안내드리겠습니다.\n\n확인된 일정이 없거나 배송 지연이 계속되면 택배사 및 담당 부서에 확인한 뒤 후속 안내를 드리겠습니다.', note: '먼저 사과하고 조회를 시작하세요. 확인되지 않은 도착 날짜를 약속하지 마세요.' },
    { id: 'angry-return', category: '반품', icon: '↶', title: '반품 처리가 늦다고 항의해요', keywords: '반품 일주일 처리 안됨 환불 지연 항의', context: '반품 입고·검수·환불 진행 상태를 확인하는 문의', phone: '처리가 늦어 불편을 드려 죄송합니다. 반품 상품의 입고 여부와 현재 처리 상태를 확인해 안내드리겠습니다.', online: '안녕하세요, 고객님. 반품 처리가 지연되어 불편을 드려 죄송합니다. 주문 내역에서 회수·입고·검수·환불 진행 단계를 확인해 현재 상태와 지연 사유, 다음 처리 절차를 안내드리겠습니다.\n\n확인에 시간이 더 필요한 경우에는 담당 부서 확인 후 회신 가능한 시점을 함께 안내드리겠습니다.', note: '처리 완료 여부와 지연 원인을 조회하고, 확인되지 않은 완료 예정일은 약속하지 마세요.' },
    { id: 'repeat-contact', category: '교환', icon: '⇄', title: '같은 문제로 다시 문의했어요', keywords: '전에 전화 재문의 아직 해결 안됨 반복 문의 이전 상담', context: '이전 상담 및 처리 이력을 확인해 현재 진행 단계 안내', phone: '여러 번 문의하시게 해드려 죄송합니다. 이전 상담과 처리 내역을 확인하고 현재 진행 상황을 안내드리겠습니다.', online: '안녕하세요, 고객님. 같은 내용으로 다시 문의하시게 해드려 죄송합니다. 이전 상담 기록과 처리 이력을 확인해 현재 진행 단계, 남은 조치, 담당 부서를 확인한 뒤 안내드리겠습니다.\n\n추가 확인이 필요하면 확인 항목과 회신 방법을 먼저 말씀드리고, 처리 결과를 확인해 안내드리겠습니다.', note: '고객에게 이미 설명한 내용을 반복해서 묻지 않도록 이전 상담 이력을 먼저 확인하세요.' },
    { id: 'photo-required', category: '교환', icon: '⇄', title: '사진 확인이 필요한데 고객이 거부해요', keywords: '사진 보내기 싫다 파손 증빙 사진 요청 거부', context: '상품 상태 확인을 위해 사진이 필요한 상황의 안내', phone: '정확한 상품 상태 확인과 처리를 위해 파손 부위 사진이 필요합니다. 사진을 보내실 공식 접수 방법을 안내해 드릴까요?', online: '안녕하세요, 고객님. 정확한 상품 상태를 확인하고 적절한 처리를 도와드리기 위해 문제가 있는 부분의 사진 확인이 필요합니다. 사진 접수에 사용하실 공식 채널과 필요한 촬영 범위를 안내드리겠습니다.\n\n사진 접수가 어려우신 경우 가능한 다른 확인 방법이 있는지 담당 부서에 문의해 안내드리겠습니다.', note: '사진을 강요하지 말고 접수 목적과 공식 제출 방법을 설명하세요. 다른 확인 방법은 정책 확인 후 안내하세요.' }
];

scripts.push(
    { id: 'product-general', category: '상품', icon: '◇', title: '상품 관련 문의를 하고 싶어요', keywords: '상품 문의 어떤 상품 상담 문의하고 싶다', context: '문의 내용을 듣고 상품 정보·사용법·주문 상담으로 연결', phone: '상품 관련 문의 도와드리겠습니다. 궁금하신 내용을 말씀해 주시겠어요?', online: '안녕하세요, 고객님. 상품명이나 모델명과 궁금하신 내용을 남겨주시면 상품 사양, 사용 가능 여부, 부품, 주문·배송 관련 정보 중 해당 내용을 확인해 상세히 안내드리겠습니다. 상품별 공식 정보에 없는 내용은 확인 후 답변드리겠습니다.', note: '고객 문의를 들은 후 상품 정보, 사용법, 부품, 전화 주문, 배송·반품·교환 중 해당 항목으로 이어가세요.' },
    { id: 'invoice-documents', category: '상품', icon: '◇', title: '계산서 발행에 필요한 서류가 궁금해요', keywords: '계산서 세금계산서 사업자등록증 사본 이메일 계좌이체 제작도마', context: '계산서 발행 요청 시 준비할 서류와 이메일 주소 확인', phone: '계산서 발행을 위해 사업자등록증 사본과 이메일 주소가 필요합니다. 준비해 주실 수 있을까요?', online: '안녕하세요, 고객님. 계산서 발행을 위해 사업자등록증 사본과 계산서를 받으실 이메일 주소가 필요합니다. 준비하신 서류와 이메일 주소를 안내된 접수 방법으로 보내주시면 확인 후 담당 부서에 전달하겠습니다.', note: '서류 접수 채널과 계산서 발행 가능 여부를 확인한 후 안내하세요. 카드정보나 불필요한 개인정보는 받지 마세요.' },
    { id: 'order-phone', category: '상품', icon: '◇', title: '전화로 상품을 주문하고 싶어요', keywords: '전화 주문 인터넷 주문 어렵다 상품 구매 전화', context: '상품·옵션·수량·수령 정보 확인 후 전화 주문', phone: '전화 주문 도와드리겠습니다. 어떤 상품을 구매하시겠어요?', online: '안녕하세요, 고객님. 전화 주문이 가능한 상품인지와 현재 재고를 확인한 뒤 주문 절차를 안내드리겠습니다. 상품명·옵션·수량을 확인하고, 수령인 정보와 배송지, 결제 방법을 순서대로 확인하겠습니다. 개인정보는 주문 접수에 필요한 범위에서만 확인합니다.', note: '주문 접수 권한과 회사의 결제 절차를 먼저 확인하세요. 카드번호나 인증정보를 상담 메모에 기록하지 마세요.' },
    { id: 'bulk-order', category: '상품', icon: '◇', title: '대량 주문이나 견적을 문의하고 싶어요', keywords: '대량 주문 도매 식당 수량 100개 단체 견적 할인', context: '대량 구매 재고·단가·납기·견적 확인 문의', phone: '대량 주문 문의 주셨군요. 상품명과 필요한 수량, 희망 납기를 말씀해 주시면 재고와 공급 가능 여부를 확인하겠습니다.', online: '안녕하세요, 고객님. 대량 주문 확인을 위해 상품명·옵션·수량·희망 납기를 알려주세요. 재고, 공급 가능 수량, 단가 및 배송 일정을 확인해 안내드리겠습니다. 대량 구매 할인이나 별도 견적은 확인 전 확답드리기 어려우며, 담당자 확인 후 회신드리겠습니다.', note: '재고·할인·납기를 확인하기 전 확정 약속하지 마세요. 회신이 필요하면 동의를 받고 연락처를 확인하세요.' },
    { id: 'product-material-detail', category: '상품', icon: '◇', title: '304 스테인리스·제조국·제품 정보를 알고 싶어요', keywords: '304 스테인리스 등급 소재 제조국 원산지 무게 용량 식품용', context: '스테인리스 등급·제조국·무게·식품 접촉 정보 문의', phone: '정확한 상품명이나 모델명을 말씀해 주시면 소재 등급과 제조국 등 상품 정보를 확인해 안내드리겠습니다.', online: '안녕하세요, 고객님. 상품명이나 모델명을 알려주시면 공식 상품 정보와 제조사 자료를 확인해 소재 등급(예: 304 표기 여부), 제조국, 무게·용량, 식품 접촉 관련 안내를 항목별로 답변드리겠습니다. 확인 가능한 자료에 없는 정보는 추측하지 않고 확인 후 안내드리겠습니다.', note: '소재 등급·원산지·식품 접촉 안전성은 상품별 공식 자료에 기재된 사실만 안내하세요.' },
    { id: 'product-spare-part', category: '상품', icon: '◇', title: '뚜껑이나 손잡이만 따로 구매할 수 있나요?', keywords: '뚜껑만 손잡이만 부품 별도 구매 부속 재고', context: '주방용품 부품 별도 판매와 호환 여부 문의', phone: '부품 별도 구매가 가능한지 확인해 드리겠습니다. 사용 중인 상품명이나 모델명과 필요한 부품을 말씀해 주시겠어요?', online: '안녕하세요, 고객님. 뚜껑·손잡이 등 부품의 별도 판매 여부와 호환 가능 여부는 상품 모델별로 다릅니다. 상품명·모델명과 필요한 부품을 알려주시면 별도 판매 여부, 재고 및 주문 방법을 확인해 안내드리겠습니다.', note: '모델 호환과 부품 재고 확인 후 안내하고, 확인 전 호환된다고 단정하지 마세요.' },
    { id: 'angry-delivery', category: '배송', icon: '↗', title: '배송 지연으로 고객이 강하게 항의해요', keywords: '배송 늦다 화남 항의 주문한지 오래 배송지연', context: '배송 지연에 대한 사과와 주문 조회 및 후속 안내', phone: '오래 기다리게 해드려 죄송합니다. 주문 내역과 배송 상황부터 확인하겠습니다.', online: '안녕하세요, 고객님. 배송이 지연되어 불편을 드려 죄송합니다. 주문 상태와 택배사 이동 내역을 확인해 현재 위치와 확인 가능한 배송 일정을 안내드리겠습니다. 확인된 일정이 없거나 배송 지연이 계속되면 택배사 및 담당 부서에 확인한 뒤 후속 안내를 드리겠습니다.', note: '먼저 사과하고 조회를 시작하세요. 확인되지 않은 도착 날짜를 약속하지 마세요.' },
    { id: 'angry-return', category: '반품', icon: '↶', title: '반품 처리가 늦다고 항의해요', keywords: '반품 일주일 처리 안됨 환불 지연 항의', context: '반품 입고·검수·환불 진행 상태를 확인하는 문의', phone: '처리가 늦어 불편을 드려 죄송합니다. 반품 상품의 입고 여부와 현재 처리 상태를 확인해 안내드리겠습니다.', online: '안녕하세요, 고객님. 반품 처리가 지연되어 불편을 드려 죄송합니다. 주문 내역에서 회수·입고·검수·환불 진행 단계를 확인해 현재 상태와 지연 사유, 다음 처리 절차를 안내드리겠습니다. 확인에 시간이 더 필요한 경우 담당 부서 확인 후 회신 가능한 시점을 함께 안내드리겠습니다.', note: '처리 완료 여부와 지연 원인을 조회하고, 확인되지 않은 완료 예정일은 약속하지 마세요.' },
    { id: 'repeat-contact', category: '교환', icon: '⇄', title: '같은 문제로 다시 문의했어요', keywords: '전에 전화 재문의 아직 해결 안됨 반복 문의 이전 상담', context: '이전 상담 및 처리 이력을 확인해 현재 진행 단계 안내', phone: '여러 번 문의하시게 해드려 죄송합니다. 이전 상담 및 처리 내역을 확인하고 현재 진행 상황을 안내드리겠습니다.', online: '안녕하세요, 고객님. 같은 내용으로 다시 문의하시게 해드려 죄송합니다. 이전 상담 기록과 처리 이력을 확인해 현재 진행 단계, 남은 조치, 담당 부서를 확인한 뒤 안내드리겠습니다. 추가 확인이 필요하면 확인 항목과 회신 방법을 먼저 말씀드리고 처리 결과를 안내드리겠습니다.', note: '고객에게 이미 설명한 내용을 반복해서 묻지 않도록 이전 상담 이력을 먼저 확인하세요.' },
    { id: 'photo-required', category: '교환', icon: '⇄', title: '사진 확인이 필요한데 고객이 거부해요', keywords: '사진 보내기 싫다 파손 증빙 사진 요청 거부', context: '상품 상태 확인을 위해 사진이 필요한 상황의 안내', phone: '정확한 상품 상태 확인과 처리를 위해 파손 부위 사진이 필요합니다. 사진을 보내실 공식 접수 방법 안내해 드릴까요?', online: '안녕하세요, 고객님. 정확한 상품 상태를 확인하고 적절한 처리를 도와드리기 위해 문제가 있는 부분의 사진 확인이 필요합니다. 사진 접수에 사용하실 공식 채널과 필요한 촬영 범위를 안내드리겠습니다. 사진 접수가 어려우신 경우 가능한 다른 확인 방법이 있는지 담당 부서에 문의해 안내드리겠습니다.', note: '사진을 강요하지 말고 접수 목적과 공식 제출 방법을 설명하세요. 다른 확인 방법은 정책 확인 후 안내하세요.' }
);
const uniqueScripts = [...new Map(scripts.map((item) => [item.id, item])).values()];
scripts.splice(0, scripts.length, ...uniqueScripts);

const SCRIPT_STORAGE_KEY = 'callpilot.customScripts.v1';
const MEMO_STORAGE_KEY = 'callpilot.quickMemo.v1';
const INQUIRY_MEMO_STORAGE_KEY = 'callpilot.inquiryMemo.v1';
const PHRASE_STORAGE_KEY = 'callpilot.fixedPhrases.v1';
const CREDENTIAL_VAULT_STORAGE_KEY = 'callpilot.credentialVault.v1';
const CHECKLIST_STORAGE_KEY = 'callpilot.dailyChecklist.v1';
const builtInScriptIds = new Set(scripts.map((item) => item.id));
const categoryStyles = { 배송: 'shipping', 반품: 'return', 교환: 'exchange', 상품: 'product', 네이버: 'naver', 쿠팡: 'coupang' };
const categoryNames = { 배송: '배송', 반품: '반품', 교환: '교환', 상품: '상품', 네이버: '네이버', 쿠팡: '쿠팡' };
const categoryIcons = { 배송: '↗', 반품: '↶', 교환: '⇄', 상품: '◇', 네이버: 'N', 쿠팡: 'C' };
const readStoredScripts = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(SCRIPT_STORAGE_KEY) || '[]');
        return Array.isArray(stored) ? stored.filter((item) => item && typeof item.id === 'string' && !builtInScriptIds.has(item.id)) : [];
    } catch { return []; }
};
const customScripts = readStoredScripts();
for (let index = customScripts.length - 1; index >= 0; index -= 1) {
    const item = customScripts[index];
    if (!categoryStyles[item.category] || !item.title || !item.context || !item.phone || !item.online) customScripts.splice(index, 1);
    else item.isCustom = true;
}
scripts.push(...customScripts);
const phoneLookupOverrides = {
    'ship-01': '배송 상태와 도착 예정일을 확인한 뒤 안내드리겠습니다.',
    'ship-02': '출고 여부와 배송 상태를 확인해 안내드리겠습니다.',
    'ship-03': '배송지 변경을 원하시는 경우, 변경할 주소를 말씀해 주시겠어요?',
    'ship-04': '파손된 부분이 잘 보이도록 사진을 보내주실 수 있을까요?',
    'return-01': '상품을 개봉하거나 사용하셨나요?',
    'return-02': '개봉 후 세척하거나 조리에 사용하셨나요?',
    'return-03': '반품 사유가 어떻게 되시나요?',
    'return-04': '반품 처리와 환불 진행 상황을 확인해 안내드리겠습니다.',
    'exchange-01': '옵션별 가격 차이로 교환은 어렵습니다. 반품 후 재주문해 주세요.',
    'exchange-02': '어느 부분에 문제가 있는지 말씀해 주시겠어요?',
    'exchange-03': '회수와 교환 상품 출고 상태를 확인해 안내드리겠습니다.',
    'product-01': '인덕션 사용 가능 여부를 확인해 드리겠습니다. 상품명이나 모델명을 말씀해 주시겠어요?',
    'product-02': '상품명이나 모델명을 말씀해 주시면 전자레인지·오븐·식기세척기 사용 가능 여부를 확인해 드리겠습니다.',
    'product-03': '상품명이나 모델명을 말씀해 주시면 소재와 코팅 정보를 확인해 드리겠습니다.',
    'product-04': '상품명이나 모델명을 말씀해 주시면 첫 세척 방법을 확인해 드리겠습니다.',
    'product-05': '상품명이나 모델명을 말씀해 주시면 크기와 구성품, 재고를 확인해 드리겠습니다.',
    'naver-01': '구매확정 후 반품 가능 여부를 확인해 드리겠습니다.',
    'naver-02': '네이버 주문 내역을 확인하겠습니다.',
    'naver-03': '네이버 주문 상태를 확인한 뒤 접수 방법을 안내드리겠습니다.',
    'naver-04': '반품 처리와 환불 진행 상황을 확인해 안내드리겠습니다.',
    'coupang-01': '쿠팡 주문 상태를 확인한 뒤 반품 신청 방법을 안내드리겠습니다.',
    'coupang-02': '쿠팡 주문 내역을 확인하겠습니다.',
    'coupang-03': '구매확정 후 반품 가능 여부를 확인해 드리겠습니다.',
    'coupang-04': '마이쿠팡에 표시된 회수 예정일을 확인해 주시겠어요?'
};
for (const item of scripts) {
    if (phoneLookupOverrides[item.id]) item.phone = phoneLookupOverrides[item.id];
}
const optionExchangeScript = scripts.find((item) => item.id === 'exchange-01');
if (optionExchangeScript) {
    optionExchangeScript.context = '옵션별 가격 차이로 교환이 어려워 반품 후 재주문을 안내하는 문의';
    optionExchangeScript.phone = '옵션별 가격 차이로 교환은 어렵습니다. 반품 후 원하시는 옵션으로 재주문해 주세요.';
    optionExchangeScript.online = '안녕하세요, 고객님. 다른 크기나 색상으로 변경하는 경우 옵션별 가격 차이가 있어 교환으로 처리가 어렵습니다. 번거로우시겠지만 기존 상품을 반품하신 뒤 원하시는 옵션으로 다시 주문해 주세요. 반품 접수 방법은 주문 내역 확인 후 안내드리겠습니다.';
}
const listElement = document.querySelector('#scriptList');
const panelElement = document.querySelector('#responsePanel');
const searchElement = document.querySelector('#scriptSearch');
const emptyElement = document.querySelector('#emptyState');
const resultsElement = document.querySelector('#resultsText');
const toastElement = document.querySelector('#toast');
let activeCategory = '전체';
let activeScriptId = scripts[0].id;
let activeChannel = 'phone';
let toastTimer;
let memoSaveTimer;

function syncScriptListHeight() {
    if (window.matchMedia('(max-width: 800px)').matches || panelElement.hidden) {
        listElement.style.height = '';
        listElement.style.maxHeight = '';
        return;
    }
    const panelHeight = Math.ceil(panelElement.getBoundingClientRect().height);
    if (panelHeight > 0) {
        listElement.style.height = `${panelHeight}px`;
        listElement.style.maxHeight = `${panelHeight}px`;
    }
}

if ('ResizeObserver' in window) {
    new ResizeObserver(syncScriptListHeight).observe(panelElement);
} else {
    window.addEventListener('resize', syncScriptListHeight);
}

const defaultTasks = [
    { id: 'default-0830', time: '08:30', title: '신규 주문 수집 및 출고 준비, 반품 상품 처리' },
    { id: 'default-0930', time: '09:30', title: '쇼핑몰 문의 확인' },
    { id: 'default-1400', time: '14:00', title: '2차 신규 주문 수집 및 출고 준비' },
    { id: 'default-1500', time: '15:00', title: '쇼핑몰 문의 재확인' },
    { id: 'default-1630', time: '16:30', title: '미출고 및 배송 지연 처리' },
    { id: 'default-1700', time: '17:00', title: '전체 운송장 등록' }
];

function getLocalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function readChecklistData() {
    try {
        const value = JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || '{}');
        return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { return {}; }
}

const checklistData = readChecklistData();
let activeDateKey = getLocalDateKey();

function saveChecklistData() {
    try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklistData));
        return true;
    } catch {
        showToast('체크리스트를 저장할 수 없습니다. 브라우저 저장 공간을 확인해 주세요.');
        return false;
    }
}

function getDayTasks() {
    const savedDay = checklistData[activeDateKey];
    if (!savedDay || !Array.isArray(savedDay.tasks)) {
        return defaultTasks.map((task) => ({ ...task, done: false }));
    }
    const merged = [...savedDay.tasks];
    for (const task of defaultTasks) {
        if (!merged.some((savedTask) => savedTask.id === task.id)) merged.push({ ...task, done: false });
    }
    return merged.sort((a, b) => a.time.localeCompare(b.time));
}

function renderChecklist() {
    const tasks = getDayTasks();
    const completed = tasks.filter((task) => task.done).length;
    const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
    const date = new Date(`${activeDateKey}T12:00:00`);
    document.querySelector('#checklistDate').textContent = new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'short'
    }).format(date);
    document.querySelector('#checkProgressText').textContent = `${completed} / ${tasks.length} 완료`;
    document.querySelector('#checkProgressBar').style.width = `${percent}%`;
    document.querySelector('#checkProgressBar').parentElement.setAttribute('aria-valuenow', String(percent));
    document.querySelector('#dailyTaskList').innerHTML = tasks.map((task) => `<li class="daily-task${task.done ? ' is-done' : ''}" data-task-id="${escapeHtml(task.id)}">
        <time class="task-time">${escapeHtml(task.time)}</time>
        <label class="task-check-label"><input type="checkbox" data-task-check="${escapeHtml(task.id)}" ${task.done ? 'checked' : ''}><span class="task-checkmark" aria-hidden="true"></span><span class="task-name">${escapeHtml(task.title)}</span></label>
        ${task.custom ? `<button type="button" class="task-delete" data-delete-task="${escapeHtml(task.id)}" aria-label="${escapeHtml(task.title)} 삭제">×</button>` : '<span class="task-default-mark" aria-hidden="true">·</span>'}
    </li>`).join('');
}

function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function persistCustomScripts() {
    try {
        localStorage.setItem(SCRIPT_STORAGE_KEY, JSON.stringify(customScripts));
        return true;
    } catch {
        showToast('브라우저 저장 공간이 부족해요. 백업 후 다시 시도해 주세요.');
        return false;
    }
}

function updateCounts() {
    document.querySelector('#scriptCount').textContent = scripts.length;
    document.querySelector('.category-tab[data-category="전체"] span').textContent = scripts.length;
    for (const category of Object.keys(categoryStyles)) {
        const count = scripts.filter((item) => item.category === category).length;
        const tabCount = document.querySelector(`.category-tab[data-category="${category}"] span`);
        if (tabCount) tabCount.textContent = count;
    }
}

function getVisibleScripts() {
    const query = searchElement.value.trim().toLocaleLowerCase('ko');
    return scripts.filter((item) => {
        const matchesCategory = activeCategory === '전체' || item.category === activeCategory;
        const searchableText = `${item.title} ${item.keywords} ${item.context} ${item.phone} ${item.online}`.toLocaleLowerCase('ko');
        return matchesCategory && (!query || searchableText.includes(query));
    });
}

function getResponseText(item, channel = activeChannel) {
    let response = item[channel] || item.phone;
    if (channel === 'phone') {
        response = response.replaceAll('구매자 성함', '주문하실 때 성함').replaceAll('주문자 성함', '주문하실 때 성함');
    }
    if (channel === 'online') {
        response = response
            .replaceAll('주문번호를 남겨주시면', '구매하신 사이트와 주문자 성함, 상품명을 알려주시면')
            .replaceAll('주문번호를 보내주시면', '구매하신 사이트와 주문자 성함, 상품명을 보내주시면')
            .replaceAll('주문번호와 변경하실 배송지를', '구매처·주문자 성함·상품명과 변경하실 배송지를')
            .replaceAll('주문번호, 상품명,', '구매처, 주문자 성함, 상품명,')
            .replaceAll('주문번호와 상품명,', '구매처, 주문자 성함, 상품명,')
            .replaceAll('주문번호와 반품 사유', '구매처·주문자 성함·상품명과 반품 사유')
            .replaceAll('주문번호와 함께', '구매처·주문자 성함·상품명과 함께')
            .replaceAll('주문번호와 상품명', '구매처와 주문자 성함, 상품명');
    }
    return response;
}

const greetingLine = '안녕하세요 제이엠입니다.';
const orderLookupFallback = [
    '성함으로 주문 내역이 확인되지 않아서요. 주문하실 때 입력하신 휴대폰 번호 확인 가능하실까요?',
    '혹시 어느 사이트에서 주문해 주셨을까요?',
    '말씀해 주신 정보로도 주문 내역이 확인되지 않아서요. 다른 분 성함으로 주문하시거나 선물로 받으신 상품일까요?'
];

const phoneFlows = {
    'product-general': [
        { text: greetingLine },
        { text: '어떤 상품이 궁금하신지 상품명 말씀해 주시겠어요?' }
    ],
    'invoice-documents': [
        { text: greetingLine },
        { text: '계산서 발행을 위해 사업자등록증 사본과 이메일 주소가 필요합니다.' },
        { text: '서류와 이메일 주소 준비 가능하실까요?' },
        { text: '감사합니다. 접수 방법 확인 후 안내드리겠습니다.' }
    ],
    'ship-01': [
        { text: greetingLine }, { text: '주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 확인해 보겠습니다.' },
        { text: '현재 [배송 상태]이며 [확인된 일정]에 배송될 예정입니다.' }
    ],
    'ship-02': [
        { text: greetingLine }, { text: '주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 확인해 보겠습니다.' },
        { text: '[출고 및 운송장 상태]입니다. [확인된 배송 안내]드리겠습니다.' }
    ],
    'ship-03': [
        { text: greetingLine }, { text: '주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요.' },
        { text: '아직 출고 전이라 변경 가능합니다. 변경하실 주소 말씀해 주시겠어요?' },
        { text: '이미 출고된 경우: 현재 출고가 진행되어 배송지 변경이 어렵습니다.', section: '해당하는 경우' }
    ],
    'ship-04': [
        { text: greetingLine }, { text: '죄송합니다. 교환과 반품 중 어떤 처리를 원하시나요?' },
        { text: '네, [교환/반품]으로 도와드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '파손된 부분 확인을 위해 사진이 필요해서요. 사진을 보내실 수 있도록 문자 하나 보내드릴게요.' },
        { text: '문자 받으시면 파손된 부분 사진을 첨부 부탁드려요.' }
    ],
    'return-01': [
        { text: greetingLine }, { text: '주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요.' },
        { text: '네, [상품명/옵션] 반품 원하시는 것 맞으실까요?' },
        { text: '상품을 개봉하거나 사용하셨나요?' },
        { text: '네, 반품 접수 진행하겠습니다. 단순 변심 반품 배송비는 [확인된 금액]입니다.' }
    ],
    'return-02': [
        { text: greetingLine }, { text: '주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '개봉 후 세척하거나 조리에 사용하셨나요?' },
        { text: '네, 상품 상태와 반품 기준 확인 후 가능 여부와 배송비 안내드리겠습니다.' }
    ],
    'return-03': [
        { text: greetingLine }, { text: '주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '반품 사유가 어떻게 되실까요?' },
        { text: '확인 결과, 해당 주문의 반품 배송비는 [확인된 금액]입니다.' }
    ],
    'return-04': [
        { text: greetingLine }, { text: '반품 처리와 환불 진행 상황 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 반품 상품 입고와 환불 상태 확인해 보겠습니다.' },
        { text: '현재 [확인된 처리 단계]이며, 다음 절차는 [확인된 안내]입니다.' }
    ],
    'exchange-01': [
        { text: greetingLine },
        { text: '옵션별 가격 차이로 교환은 어렵습니다. 반품 후 원하시는 옵션으로 재주문해 주세요.' },
        { text: '반품 접수 도와드릴까요? 주문하신 분 성함 말씀해 주세요.' },
        { text: '잠시만요.' }
    ],
    'exchange-02': [
        { text: greetingLine }, { text: '상품 문제로 불편을 드려 죄송합니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '어느 부분에 문제가 있는지 말씀해 주시겠어요?' },
        { text: '확인을 위해 문제 부위 사진을 보내주실 수 있을까요? 확인 후 교환이나 필요한 조치 안내드리겠습니다.' }
    ],
    'exchange-03': [
        { text: greetingLine }, { text: '교환 진행 상황 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 회수와 교환 상품 출고 상태 확인해 보겠습니다.' },
        { text: '현재 [회수/출고 상태]이며, [확인된 일정 또는 다음 절차]로 진행 예정입니다.' }
    ],
    'naver-01': [
        { text: greetingLine }, { text: '구매확정 후 반품 가능 여부 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 주문 상태와 상품 상태 확인해 보겠습니다.' },
        { text: '확인 결과, [반품 가능 여부]입니다. 네이버 주문에서 가능한 접수 방법과 배송비 안내드리겠습니다.' }
    ],
    'naver-02': [
        { text: greetingLine }, { text: '네이버 주문 내역 확인 도와드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 확인해 보겠습니다.' }
    ],
    'naver-03': [
        { text: greetingLine }, { text: '네이버 반품 접수 방법 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 주문 상태 확인해 보겠습니다.' },
        { text: '현재 [주문 상태]입니다. [확인된 반품 접수 경로]로 신청하실 수 있습니다.' }
    ],
    'naver-04': [
        { text: greetingLine }, { text: '네이버 반품과 환불 진행 상황 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 반품 완료 여부와 환불 처리 상태 확인해 보겠습니다.' },
        { text: '현재 [확인된 처리 단계]입니다. 결제수단별 환불 반영 시점도 함께 안내드리겠습니다.' }
    ],
    'coupang-01': [
        { text: greetingLine }, { text: '쿠팡 주문 반품 방법 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 주문 유형과 현재 상태 확인해 보겠습니다.' },
        { text: '쿠팡 주문 상세에서 [확인된 반품 신청 경로]로 접수 부탁드립니다. 회수 방법은 신청 화면 안내를 따라 주세요.' }
    ],
    'coupang-02': [
        { text: greetingLine }, { text: '쿠팡 주문 내역 확인 도와드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 확인해 보겠습니다.' }
    ],
    'coupang-03': [
        { text: greetingLine }, { text: '구매확정 후 반품 가능 여부 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 주문 유형과 상품 상태 확인해 보겠습니다.' },
        { text: '확인 결과, [반품 가능 여부]입니다. 쿠팡 주문 상세에서 가능한 접수 방법을 안내드리겠습니다.' }
    ],
    'coupang-04': [
        { text: greetingLine }, { text: '반품 회수 상태 확인해 드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '마이쿠팡에 표시된 회수 예정일을 확인해 주시겠어요?' },
        { text: '네, 감사합니다. 회수 진행 상태 확인해 안내드리겠습니다.' }
    ],
    'order-phone': [
        { text: greetingLine }, { text: '전화 주문 도와드리겠습니다. 어떤 상품을 구매하시겠어요?' },
        { text: '[상품명] 말씀하시는 거 맞으실까요? 원하시는 사이즈나 색상이 있으신가요?' },
        { text: '몇 개 필요하실까요?' },
        { text: '받으시는 분 성함과 연락처, 배송받으실 주소 확인 부탁드립니다.' },
        { text: '결제는 어떤 방식으로 진행하시겠어요?' },
        { text: '주문 내용 확인해 드리겠습니다. [상품·옵션·수량], 받으시는 분 [성함], 배송지는 [주소]로 접수하겠습니다. 맞으실까요?' }
    ],
    'bulk-order': [
        { text: greetingLine }, { text: '대량 주문 문의 주셨군요. 상품명과 옵션, 필요하신 수량을 말씀해 주시겠어요?' },
        { text: '희망하시는 납기일도 확인 부탁드립니다.' },
        { text: '재고와 공급 가능 수량, 단가 및 납기 확인 후 안내드리겠습니다. 담당자 확인 후 다시 연락드려도 될까요?' }
    ],
    'product-material-detail': [
        { text: greetingLine }, { text: '정확한 상품명이나 모델명을 말씀해 주시겠어요?' },
        { text: '감사합니다. 소재 등급, 제조국과 상품 정보를 확인해 안내드리겠습니다.' },
        { text: '확인 결과, [공식 사양에 기재된 정보]입니다.' }
    ],
    'product-spare-part': [
        { text: greetingLine }, { text: '부품 별도 구매 가능 여부 확인해 드리겠습니다. 상품명이나 모델명과 필요한 부품을 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 호환 여부와 부품 재고 확인해 보겠습니다.' },
        { text: '확인 결과, [별도 판매 여부와 재고]입니다. [구매 방법] 안내드리겠습니다.' }
    ],
    'order-phone': [
        { text: greetingLine }, { text: '전화 주문 도와드리겠습니다. 어떤 상품을 구매하시겠어요?' },
        { text: '[상품명] 말씀하시는 거 맞으실까요? 원하시는 옵션이 있으신가요?' },
        { text: '몇 개 필요하실까요?' },
        { text: '받으시는 분 성함과 연락처, 배송받으실 주소 확인 부탁드립니다.' },
        { text: '결제는 어떤 방식으로 진행하시겠어요?' },
        { text: '주문 내용 확인해 드리겠습니다. [상품·옵션·수량], 받으시는 분 [성함], 배송지는 [주소]로 접수하겠습니다. 맞으실까요?' }
    ],
    'bulk-order': [
        { text: greetingLine }, { text: '대량 주문 문의 주셨군요. 상품명과 옵션, 필요하신 수량을 말씀해 주시겠어요?' },
        { text: '희망하시는 납기일도 확인 부탁드립니다.' },
        { text: '재고와 공급 가능 수량, 단가 및 납기 확인 후 안내드리겠습니다. 확인에 시간이 필요해 담당자 확인 후 다시 연락드려도 될까요?' }
    ],
    'angry-delivery': [
        { text: greetingLine }, { text: '오래 기다리게 해드려 죄송합니다. 주문 내역과 배송 상황부터 확인하겠습니다.' },
        { text: '주문하신 분 성함 말씀해 주시겠어요?' }, { text: '네, 잠시만요. 확인해 보겠습니다.' },
        { text: '확인 결과, [현재 배송 상태]입니다. [확인된 후속 조치와 일정] 안내드리겠습니다.' }
    ],
    'angry-return': [
        { text: greetingLine }, { text: '처리가 늦어 불편을 드려 죄송합니다. 반품 상품의 입고 여부와 현재 처리 상태를 확인하겠습니다.' },
        { text: '주문하신 분 성함 말씀해 주시겠어요?' }, { text: '네, 잠시만요. 확인해 보겠습니다.' },
        { text: '현재 [확인된 단계]입니다. 지연 사유와 다음 처리 절차 안내드리겠습니다.' }
    ],
    'repeat-contact': [
        { text: greetingLine }, { text: '여러 번 문의하시게 해드려 죄송합니다. 이전 상담 및 처리 내역을 확인하겠습니다.' },
        { text: '주문하신 분 성함 말씀해 주시겠어요?' }, { text: '네, 잠시만요. 현재 진행 상황 확인해 보겠습니다.' },
        { text: '현재 [진행 단계]이며, 남은 조치는 [조치 내용]입니다. [확인된 일정]까지 처리 후 안내드리겠습니다.' }
    ],
    'photo-required': [
        { text: greetingLine }, { text: '정확한 상품 상태 확인과 처리를 위해 파손 부위 사진이 필요합니다. 사진을 보내실 공식 접수 방법 안내해 드릴까요?' },
        { text: '고객님 휴대폰으로 사진 요청 문자를 보내드리겠습니다. 받으신 문자에 파손된 부분이 잘 보이도록 사진을 첨부해 답장 부탁드립니다.' },
        { text: '사진 확인 후 가능한 처리 방법 안내드리겠습니다.' }
    ]
};

function getPhoneFlow(item) {
    if (phoneFlows[item.id]) {
        const flow = [...phoneFlows[item.id]];
        if (item.category !== '상품' && item.id !== 'exchange-01') {
            flow.push(...orderLookupFallback.map((text) => ({ text, section: '주문 조회가 되지 않을 때' })));
        }
        return flow;
    }
    if (item.category === '상품') {
        return [
            { text: greetingLine },
            { text: item.phone },
            { text: '확인 결과, [상품별 확인 내용]입니다. [사용 조건 또는 다음 안내] 말씀드리겠습니다.' }
        ];
    }
    const opening = item.phone.replace(/\s*주문하신 분 성함.*$/, '').trim();
    return [
        { text: greetingLine },
        { text: opening || '문의하신 내용 확인 도와드리겠습니다.' },
        { text: '주문 내역 확인 도와드리겠습니다. 주문하신 분 성함 말씀해 주시겠어요?' },
        { text: '네, 잠시만요. 확인해 보겠습니다.' },
        { text: '확인 결과, [주문 상태와 해결 방법] 안내드리겠습니다.' },
        ...orderLookupFallback.map((text) => ({ text, section: '주문 조회가 되지 않을 때' }))
    ];
}

function renderList() {
    const visibleScripts = getVisibleScripts();
    if (!visibleScripts.some((item) => item.id === activeScriptId)) {
        activeScriptId = visibleScripts[0]?.id || null;
    }

    listElement.innerHTML = visibleScripts.map((item) => {
        const style = categoryStyles[item.category];
        const selected = item.id === activeScriptId;
        return `<button class="script-item${selected ? ' is-active' : ''}" type="button" role="listitem" data-script-id="${escapeHtml(item.id)}" aria-pressed="${selected}">
            <span class="item-icon ${style}" aria-hidden="true">${escapeHtml(item.icon || categoryIcons[item.category])}</span>
            <span class="item-copy"><strong class="item-heading"><span class="item-tag tag-${style}">${categoryNames[item.category]}</span><span class="item-title">${escapeHtml(item.title)}</span></strong><span class="item-description">${escapeHtml(item.context)}</span></span>
            <span class="item-chevron" aria-hidden="true">›</span>
        </button>`;
    }).join('');

    emptyElement.hidden = visibleScripts.length > 0;
    listElement.hidden = visibleScripts.length === 0;
    panelElement.hidden = visibleScripts.length === 0;
    const categoryLabel = activeCategory === '전체' ? '전체 스크립트' : `${activeCategory} 문의`;
    resultsElement.innerHTML = `${categoryLabel} <strong>${visibleScripts.length}개</strong>`;
    renderResponse(visibleScripts.find((item) => item.id === activeScriptId));
    requestAnimationFrame(syncScriptListHeight);
}

function renderResponse(item) {
    if (!item) {
        panelElement.innerHTML = '<div class="panel-placeholder"><span class="placeholder-icon">✦</span><strong>상황을 선택해 주세요</strong><p>왼쪽에서 고객 질문과 가장 가까운 항목을 선택하면 응대 문구가 표시됩니다.</p></div>';
        return;
    }
    const responseText = getResponseText(item);
    const phoneFlow = getPhoneFlow(item);
    let lastPhoneSection = '';
    const phoneFlowMarkup = phoneFlow.map((step, index) => {
        const sectionMarkup = step.section && step.section !== lastPhoneSection
            ? `<div class="flow-branch">${escapeHtml(step.section)}</div>`
            : '';
        lastPhoneSection = step.section || '';
        const spokenText = step.text.includes('잠시만요') ? '잠시만요.' : step.text;
        return `${sectionMarkup}<article class="flow-step"><div class="flow-index">${String(index + 1).padStart(2, '0')}</div><div class="flow-content"><p>${escapeHtml(spokenText)}</p></div></article>`;
    }).join('');
    const responseMarkup = activeChannel === 'phone'
        ? `<div class="call-flow" aria-label="상담사가 말할 대사">${phoneFlowMarkup}</div>`
        : `<div class="response-quote" id="responseQuote">${escapeHtml(responseText)}</div>`;
    const style = categoryStyles[item.category] || 'product';
    const sourceLink = item.source ? `<a class="source-link" href="${escapeHtml(item.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sourceLabel || '공식 안내 확인')} ↗</a>` : '';
    const customActions = item.isCustom ? `<div class="custom-actions"><button type="button" data-edit-script="${escapeHtml(item.id)}">문구 수정</button><button type="button" data-delete-script="${escapeHtml(item.id)}">삭제</button></div>` : '';
    panelElement.innerHTML = `<div class="response-head"><span class="response-label"><span class="item-icon ${style}">${escapeHtml(item.icon || categoryIcons[item.category])}</span>${activeChannel === 'phone' ? '전화 우선 응대' : '온라인 상세 안내'}</span><span class="response-number">${String(scripts.indexOf(item) + 1).padStart(2, '0')} / ${scripts.length}</span></div>
        <h3>${escapeHtml(item.title)}</h3><p class="response-context">${escapeHtml(item.context)}</p>
        <div class="response-modes" role="group" aria-label="응대 채널 선택">
            <button type="button" data-channel="phone" class="${activeChannel === 'phone' ? 'is-active' : ''}" aria-pressed="${activeChannel === 'phone'}">☎ 통화 대사 <span>우선</span></button>
            <button type="button" data-channel="online" class="${activeChannel === 'online' ? 'is-active' : ''}" aria-pressed="${activeChannel === 'online'}">✉ 온라인 답변</button>
        </div>
        ${responseMarkup}
        ${sourceLink}
        ${customActions}`;
    requestAnimationFrame(syncScriptListHeight);
}

function selectCategory(category) {
    activeCategory = category;
    document.querySelectorAll('.category-tab').forEach((tab) => {
        const selected = tab.dataset.category === category;
        tab.classList.toggle('is-selected', selected);
        tab.setAttribute('aria-selected', String(selected));
    });
    document.querySelectorAll('[data-category-link]').forEach((link) => {
        link.classList.toggle('is-active', link.dataset.categoryLink === category);
    });
    document.querySelector('.nav-link:not([data-category-link])')?.classList.toggle('is-active', category === '전체');
    renderList();
}

function showToast(message) {
    toastElement.textContent = message;
    toastElement.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastElement.classList.remove('is-visible'), 1900);
}

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const temporaryInput = document.createElement('textarea');
        temporaryInput.value = text;
        temporaryInput.setAttribute('readonly', '');
        temporaryInput.style.position = 'fixed';
        temporaryInput.style.opacity = '0';
        document.body.append(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand('copy');
        temporaryInput.remove();
        return copied;
    }
}

let savedPhrases = {};
try {
    const storedPhrases = JSON.parse(localStorage.getItem(PHRASE_STORAGE_KEY) || '{}');
    if (storedPhrases && typeof storedPhrases === 'object' && !Array.isArray(storedPhrases)) savedPhrases = storedPhrases;
} catch { /* use the built-in phrases */ }
const normalizePhraseTone = (value) => String(value)
    .replaceAll('안녕하세요 고객님~', '안녕하세요, 고객님.')
    .replaceAll('안녕하세요 고객님,', '안녕하세요, 고객님.')
    .replaceAll('고객님~', '고객님,')
    .replaceAll(' :)', '.')
    .replaceAll('^^', '.');
let phrasesWereNormalized = false;
document.querySelectorAll('.phrase-input').forEach((phrase) => {
    const defaultText = phrase.value.replaceAll('\\n', '\n');
    const storedText = typeof savedPhrases[phrase.dataset.phraseId] === 'string' ? savedPhrases[phrase.dataset.phraseId] : defaultText;
    phrase.value = normalizePhraseTone(storedText);
    if (phrase.value !== storedText) {
        savedPhrases[phrase.dataset.phraseId] = phrase.value;
        phrasesWereNormalized = true;
    }
    phrase.addEventListener('input', () => {
        savedPhrases[phrase.dataset.phraseId] = phrase.value;
        try { localStorage.setItem(PHRASE_STORAGE_KEY, JSON.stringify(savedPhrases)); } catch { /* keep editing available for this session */ }
    });
});
if (phrasesWereNormalized) {
    try { localStorage.setItem(PHRASE_STORAGE_KEY, JSON.stringify(savedPhrases)); } catch { /* keep normalized text in the current page */ }
}
document.addEventListener('click', async (event) => {
    const copyButton = event.target.closest('[data-copy-text], [data-copy-target]');
    if (!copyButton) return;
    const target = copyButton.dataset.copyTarget ? document.getElementById(copyButton.dataset.copyTarget) : null;
    const text = target ? (target.value ?? target.textContent).trim() : copyButton.dataset.copyText.replaceAll('\\n', '\n');
    const copied = await copyText(text);
    showToast(copied ? '클립보드에 복사했어요.' : '복사할 수 없습니다. 텍스트를 직접 선택해 주세요.');
});

const credentialVault = document.querySelector('#credentialVault');
const vaultWorkspace = document.querySelector('#vaultWorkspace');
const vaultEntryForm = document.querySelector('#vaultEntryForm');
const vaultEntryList = document.querySelector('#vaultEntryList');
const vaultStatus = document.querySelector('#vaultStatus');
const vaultLegacyNotice = document.querySelector('#vaultLegacyNotice');
const resetLegacyVaultButton = document.querySelector('#resetLegacyVault');
const vaultEncoder = new TextEncoder();
const vaultDecoder = new TextDecoder();
const VAULT_DATABASE_NAME = 'callpilot-credential-vault';
const VAULT_KEY_STORE = 'keys';
const VAULT_KEY_ID = 'browser-key';
let credentialVaultKey = null;
let credentialEntries = [];
let vaultLoading = false;

function readCredentialVaultRecord() {
    try {
        const record = JSON.parse(localStorage.getItem(CREDENTIAL_VAULT_STORAGE_KEY) || 'null');
        return record && record.iv && record.ciphertext ? record : null;
    } catch { return null; }
}

function bytesToBase64(bytes) {
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
}

function base64ToBytes(value) {
    return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

function openVaultKeyDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(VAULT_DATABASE_NAME, 2);
        request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains(VAULT_KEY_STORE)) request.result.createObjectStore(VAULT_KEY_STORE);
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('Unable to open the credential key store'));
    });
}

async function getOrCreateCredentialVaultKey() {
    if (!window.crypto?.subtle || !window.indexedDB) throw new Error('Secure browser storage is unavailable');
    const newKey = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const database = await openVaultKeyDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(VAULT_KEY_STORE, 'readwrite');
        const store = transaction.objectStore(VAULT_KEY_STORE);
        const request = store.get(VAULT_KEY_ID);
        let selectedKey;
        request.onsuccess = () => {
            if (request.result) selectedKey = request.result;
            else {
                selectedKey = newKey;
                store.put(newKey, VAULT_KEY_ID);
            }
        };
        request.onerror = () => transaction.abort();
        transaction.oncomplete = () => {
            database.close();
            resolve(selectedKey);
        };
        transaction.onerror = () => {
            database.close();
            reject(transaction.error || request.error || new Error('Unable to retrieve the credential key'));
        };
        transaction.onabort = () => {
            database.close();
            reject(transaction.error || request.error || new Error('Credential key request aborted'));
        };
    });
}

async function deleteCredentialVaultKey() {
    const database = await openVaultKeyDatabase();
    await new Promise((resolve, reject) => {
        const transaction = database.transaction(VAULT_KEY_STORE, 'readwrite');
        transaction.objectStore(VAULT_KEY_STORE).delete(VAULT_KEY_ID);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error || new Error('Unable to delete the credential key'));
        transaction.onabort = () => reject(transaction.error || new Error('Credential key deletion aborted'));
    }).finally(() => database.close());
}

async function persistCredentialVault() {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        credentialVaultKey,
        vaultEncoder.encode(JSON.stringify(credentialEntries))
    );
    const record = {
        version: 2,
        algorithm: 'AES-GCM',
        iv: bytesToBase64(iv),
        ciphertext: bytesToBase64(new Uint8Array(encrypted))
    };
    localStorage.setItem(CREDENTIAL_VAULT_STORAGE_KEY, JSON.stringify(record));
}

function lockCredentialVault() {
    credentialVaultKey = null;
    credentialEntries = [];
    vaultWorkspace.hidden = true;
    vaultEntryList.replaceChildren();
    vaultEntryForm.reset();
}

function renderCredentialEntries() {
    vaultEntryList.replaceChildren();
    credentialEntries.forEach((entry, index) => {
        const card = document.createElement('article');
        card.className = 'vault-entry';
        card.dataset.entryIndex = String(index);

        for (const [field, labelText, type] of [
            ['siteName', '사이트 이름', 'text'],
            ['siteId', '아이디', 'text'],
            ['sitePassword', '비밀번호', 'password']
        ]) {
            const label = document.createElement('label');
            label.className = 'vault-entry-field';
            label.append(document.createTextNode(labelText));
            const input = document.createElement('input');
            input.type = type;
            input.value = entry[field];
            input.autocomplete = 'off';
            input.dataset.vaultField = field;
            label.append(input);
            if (field === 'sitePassword') {
                const reveal = document.createElement('button');
                reveal.type = 'button';
                reveal.className = 'vault-reveal-button';
                reveal.dataset.revealPassword = '';
                reveal.textContent = '비밀번호 보기';
                label.append(reveal);
            }
            card.append(label);
        }

        const actions = document.createElement('div');
        actions.className = 'vault-entry-actions';
        const saveButton = document.createElement('button');
        saveButton.type = 'button';
        saveButton.className = 'vault-save-button';
        saveButton.dataset.saveEntry = String(index);
        saveButton.textContent = '수정 저장';
        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'vault-remove-button';
        deleteButton.dataset.removeEntry = String(index);
        deleteButton.textContent = '삭제';
        actions.append(saveButton, deleteButton);
        card.append(actions);
        vaultEntryList.append(card);
    });
    if (!credentialEntries.length) {
        const example = document.createElement('article');
        example.className = 'vault-entry vault-entry-example';
        for (const [label, value] of [
            ['사이트 이름', '사이트 이름 입력'],
            ['아이디', '아이디 입력 후 저장'],
            ['비밀번호', '비밀번호 입력 후 저장']
        ]) {
            const row = document.createElement('div');
            row.className = 'vault-example-row';
            const rowLabel = document.createElement('span');
            rowLabel.textContent = label;
            const rowValue = document.createElement('strong');
            rowValue.textContent = value;
            row.append(rowLabel, rowValue);
            example.append(row);
        }
        vaultEntryList.append(example);
    }
}

async function openCredentialVault() {
    if (!credentialVault.open || credentialVaultKey || vaultLoading) return;
    vaultLoading = true;
    vaultStatus.textContent = '';
    vaultLegacyNotice.hidden = true;
    resetLegacyVaultButton.hidden = true;
    try {
        const record = readCredentialVaultRecord();
        if (record && (record.version !== 2 || record.algorithm !== 'AES-GCM')) {
            vaultLegacyNotice.hidden = false;
            resetLegacyVaultButton.hidden = false;
            vaultStatus.textContent = '이전 방식의 보관함을 확인했습니다.';
            return;
        }
        const browserKey = await getOrCreateCredentialVaultKey();
        let entries = [];
        if (record) {
            const decrypted = await crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: base64ToBytes(record.iv) },
                browserKey,
                base64ToBytes(record.ciphertext)
            );
            const parsedEntries = JSON.parse(vaultDecoder.decode(decrypted));
            if (!Array.isArray(parsedEntries)) throw new Error('Invalid vault payload');
            entries = parsedEntries.filter((entry) => entry && typeof entry.siteName === 'string' && typeof entry.siteId === 'string' && typeof entry.sitePassword === 'string');
        }
        if (!credentialVault.open) return;
        credentialVaultKey = browserKey;
        credentialEntries = entries;
        vaultWorkspace.hidden = false;
        renderCredentialEntries();
    } catch {
        credentialVaultKey = null;
        credentialEntries = [];
        vaultStatus.textContent = '이 브라우저에서 보안 저장소를 사용할 수 없습니다.';
    } finally {
        vaultLoading = false;
    }
}

resetLegacyVaultButton.addEventListener('click', () => {
    if (!window.confirm('이전 보관함 데이터를 영구 삭제할까요?')) return;
    try { localStorage.removeItem(CREDENTIAL_VAULT_STORAGE_KEY); } catch { /* local storage may be disabled */ }
    vaultLegacyNotice.hidden = true;
    resetLegacyVaultButton.hidden = true;
    vaultStatus.textContent = '';
    openCredentialVault();
});

vaultEntryForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const entry = {
        siteName: document.querySelector('#vaultSiteName').value.trim(),
        siteId: document.querySelector('#vaultSiteId').value.trim(),
        sitePassword: document.querySelector('#vaultSitePassword').value
    };
    if (!entry.siteName || !entry.siteId || !entry.sitePassword) return;
    credentialEntries.push(entry);
    try {
        await persistCredentialVault();
        vaultEntryForm.reset();
        renderCredentialEntries();
        vaultStatus.textContent = '';
    } catch {
        credentialEntries.pop();
        vaultStatus.textContent = '저장에 실패했습니다. 브라우저 저장 공간을 확인해 주세요.';
    }
});

vaultEntryList.addEventListener('click', async (event) => {
    const revealButton = event.target.closest('[data-reveal-password]');
    if (revealButton) {
        const passwordInput = revealButton.closest('.vault-entry-field').querySelector('input');
        passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
        revealButton.textContent = passwordInput.type === 'password' ? '비밀번호 보기' : '비밀번호 숨기기';
        return;
    }
    const saveButton = event.target.closest('[data-save-entry]');
    if (saveButton) {
        const index = Number(saveButton.dataset.saveEntry);
        const card = saveButton.closest('.vault-entry');
        const updated = {
            siteName: card.querySelector('[data-vault-field="siteName"]').value.trim(),
            siteId: card.querySelector('[data-vault-field="siteId"]').value.trim(),
            sitePassword: card.querySelector('[data-vault-field="sitePassword"]').value
        };
        if (!updated.siteName || !updated.siteId || !updated.sitePassword) {
            vaultStatus.textContent = '사이트 이름, 아이디, 비밀번호를 모두 입력해 주세요.';
            return;
        }
        const previous = credentialEntries[index];
        credentialEntries[index] = updated;
        try {
            await persistCredentialVault();
            renderCredentialEntries();
            vaultStatus.textContent = '';
        } catch {
            credentialEntries[index] = previous;
            vaultStatus.textContent = '수정 내용을 저장하지 못했습니다.';
        }
        return;
    }
    const deleteButton = event.target.closest('[data-remove-entry]');
    if (deleteButton) {
        const index = Number(deleteButton.dataset.removeEntry);
        if (!window.confirm('이 사이트 계정을 삭제할까요?')) return;
        const [removed] = credentialEntries.splice(index, 1);
        try {
            await persistCredentialVault();
            renderCredentialEntries();
            vaultStatus.textContent = '';
        } catch {
            credentialEntries.splice(index, 0, removed);
            vaultStatus.textContent = '삭제 내용을 저장하지 못했습니다.';
        }
    }
});

document.querySelector('#deleteCredentialVault').addEventListener('click', async () => {
    if (!window.confirm('저장된 모든 사이트 계정과 암호화 보관함을 삭제할까요? 이 작업은 되돌릴 수 없습니다.')) return;
    try { localStorage.removeItem(CREDENTIAL_VAULT_STORAGE_KEY); } catch { /* local storage may be disabled */ }
    credentialVaultKey = null;
    credentialEntries = [];
    try {
        await deleteCredentialVaultKey();
        credentialVaultKey = await getOrCreateCredentialVaultKey();
        vaultWorkspace.hidden = false;
        renderCredentialEntries();
        vaultStatus.textContent = '';
    } catch {
        vaultWorkspace.hidden = true;
        vaultStatus.textContent = '보관함 데이터는 삭제했지만 브라우저 키를 초기화하지 못했습니다.';
    }
});

credentialVault.addEventListener('toggle', () => {
    if (credentialVault.open) openCredentialVault();
    else {
        lockCredentialVault();
        vaultLegacyNotice.hidden = true;
        resetLegacyVaultButton.hidden = true;
        vaultStatus.textContent = '';
    }
});

const scriptDialog = document.querySelector('#scriptDialog');
const scriptForm = document.querySelector('#scriptForm');

function openScriptDialog(id = '') {
    scriptForm.reset();
    scriptForm.elements.id.value = '';
    const item = id ? customScripts.find((script) => script.id === id) : null;
    document.querySelector('#dialogTitle').textContent = item ? '응대 문구 수정' : '응대 문구 추가';
    if (item) {
        for (const field of ['id', 'title', 'category', 'keywords', 'context', 'phone', 'online', 'note']) {
            scriptForm.elements[field].value = item[field] || '';
        }
    } else if (activeCategory !== '전체' && categoryStyles[activeCategory]) {
        scriptForm.elements.category.value = activeCategory;
    }
    scriptDialog.showModal();
}

function deleteCustomScript(id) {
    const index = customScripts.findIndex((script) => script.id === id);
    if (index < 0 || !window.confirm('이 사용자 문구를 삭제할까요?')) return;
    customScripts.splice(index, 1);
    scripts.splice(scripts.findIndex((script) => script.id === id), 1);
    if (!persistCustomScripts()) return;
    activeScriptId = scripts[0]?.id || null;
    updateCounts();
    renderList();
    showToast('사용자 문구를 삭제했어요.');
}

scriptForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(scriptForm);
    const id = String(formData.get('id') || '');
    const item = {
        id: id || `custom-${crypto.randomUUID()}`,
        category: String(formData.get('category')),
        icon: categoryIcons[String(formData.get('category'))],
        title: String(formData.get('title') || '').trim(),
        keywords: String(formData.get('keywords') || '').trim(),
        context: String(formData.get('context') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        online: String(formData.get('online') || '').trim(),
        note: String(formData.get('note') || '').trim() || '상담 전 주문 상태와 적용 정책을 확인해 주세요.',
        isCustom: true
    };
    if (!categoryStyles[item.category] || !item.title || !item.context || !item.phone || !item.online) return;
    const customIndex = customScripts.findIndex((script) => script.id === id);
    if (customIndex >= 0) {
        customScripts[customIndex] = item;
        const scriptIndex = scripts.findIndex((script) => script.id === id);
        scripts[scriptIndex] = item;
    } else {
        customScripts.push(item);
        scripts.push(item);
    }
    if (!persistCustomScripts()) return;
    activeCategory = item.category;
    activeScriptId = item.id;
    scriptDialog.close();
    updateCounts();
    selectCategory(item.category);
    showToast(customIndex >= 0 ? '응대 문구를 수정했어요.' : '새 응대 문구를 저장했어요.');
});

document.querySelector('#addScript').addEventListener('click', () => openScriptDialog());
document.querySelector('#closeDialog').addEventListener('click', () => scriptDialog.close());
document.querySelector('#cancelDialog').addEventListener('click', () => scriptDialog.close());
scriptDialog.addEventListener('click', (event) => {
    if (event.target === scriptDialog) scriptDialog.close();
});

const memoInput = document.querySelector('#quickMemo');
const memoStatus = document.querySelector('#memoSaveStatus');
const inquiryMemoInput = document.querySelector('#inquiryMemo');
const inquiryMemoStatus = document.querySelector('#inquiryMemoStatus');
try { memoInput.value = localStorage.getItem(MEMO_STORAGE_KEY) || ''; } catch { memoStatus.textContent = '저장 실패'; }
try { inquiryMemoInput.value = localStorage.getItem(INQUIRY_MEMO_STORAGE_KEY) || ''; } catch { inquiryMemoStatus.textContent = '저장 실패'; }
memoInput.addEventListener('input', () => {
    memoStatus.textContent = '저장 중…';
    window.clearTimeout(memoSaveTimer);
    memoSaveTimer = window.setTimeout(() => {
        try {
            localStorage.setItem(MEMO_STORAGE_KEY, memoInput.value);
            memoStatus.textContent = '이 브라우저에 저장됨';
        } catch { memoStatus.textContent = '저장 실패'; }
    }, 250);
});
document.querySelector('#clearMemo').addEventListener('click', () => {
    memoInput.value = '';
    try { localStorage.removeItem(MEMO_STORAGE_KEY); } catch { /* local storage may be disabled */ }
    memoStatus.textContent = '메모를 비웠어요';
    memoInput.focus();
});
inquiryMemoInput.addEventListener('input', () => {
    try {
        localStorage.setItem(INQUIRY_MEMO_STORAGE_KEY, inquiryMemoInput.value);
        inquiryMemoStatus.textContent = '저장됨';
    } catch { inquiryMemoStatus.textContent = '저장 실패'; }
});
document.querySelector('#clearInquiryMemo').addEventListener('click', () => {
    inquiryMemoInput.value = '';
    try { localStorage.removeItem(INQUIRY_MEMO_STORAGE_KEY); } catch { /* local storage may be disabled */ }
    inquiryMemoStatus.textContent = '메모를 비웠어요';
    inquiryMemoInput.focus();
});

document.querySelector('#exportScripts').addEventListener('click', () => {
    const payload = { version: 1, exportedAt: new Date().toISOString(), scripts: customScripts };
    const objectUrl = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'callpilot-scripts-backup.json';
    link.click();
    URL.revokeObjectURL(objectUrl);
    showToast('사용자 문구 백업 파일을 만들었어요.');
});
document.querySelector('#importScripts').addEventListener('click', () => document.querySelector('#importFile').click());
document.querySelector('#importFile').addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
        const parsed = JSON.parse(await file.text());
        const imported = Array.isArray(parsed) ? parsed : parsed.scripts;
        if (!Array.isArray(imported) || imported.length > 500) throw new Error('invalid backup');
        const valid = imported.filter((item) => item && typeof item === 'object' && categoryStyles[item.category] && typeof item.title === 'string' && typeof item.phone === 'string' && typeof item.online === 'string')
            .map((item) => ({
                id: `custom-${crypto.randomUUID()}`, category: item.category, icon: categoryIcons[item.category],
                title: item.title.slice(0, 80), keywords: String(item.keywords || ''), context: String(item.context || '').slice(0, 120),
                phone: item.phone, online: item.online, note: String(item.note || '상담 전 정책을 확인해 주세요.'), isCustom: true
            })).filter((item) => item.title && item.context && item.phone && item.online);
        if (!valid.length) throw new Error('empty backup');
        customScripts.push(...valid);
        scripts.push(...valid);
        if (!persistCustomScripts()) {
            customScripts.splice(-valid.length);
            scripts.splice(-valid.length);
            return;
        }
        updateCounts();
        renderList();
        showToast(`${valid.length}개 문구를 복원했어요.`);
    } catch {
        showToast('백업 파일을 읽지 못했어요. Callpilot JSON 백업을 선택해 주세요.');
    } finally { event.target.value = ''; }
});

listElement.addEventListener('click', (event) => {
    const button = event.target.closest('[data-script-id]');
    if (!button) return;
    activeScriptId = button.dataset.scriptId;
    renderList();
});

document.querySelector('.category-tabs').addEventListener('click', (event) => {
    const tab = event.target.closest('[data-category]');
    if (tab) selectCategory(tab.dataset.category);
});

document.querySelector('.side-nav').addEventListener('click', (event) => {
    const link = event.target.closest('[data-category-link]');
    if (!link) return;
    event.preventDefault();
    selectCategory(link.dataset.categoryLink);
});

searchElement.addEventListener('input', renderList);
panelElement.addEventListener('click', (event) => {
    const editButton = event.target.closest('[data-edit-script]');
    if (editButton) {
        openScriptDialog(editButton.dataset.editScript);
        return;
    }
    const deleteButton = event.target.closest('[data-delete-script]');
    if (deleteButton) {
        deleteCustomScript(deleteButton.dataset.deleteScript);
        return;
    }
    const channelButton = event.target.closest('[data-channel]');
    if (channelButton) {
        activeChannel = channelButton.dataset.channel;
        renderResponse(scripts.find((script) => script.id === activeScriptId));
        return;
    }
});
document.querySelector('#resetSearch').addEventListener('click', () => {
    searchElement.value = '';
    selectCategory('전체');
    searchElement.focus();
});

document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchElement.focus();
    }
    if (event.key === 'Escape' && document.activeElement === searchElement) {
        searchElement.value = '';
        renderList();
        searchElement.blur();
    }
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'm') {
        event.preventDefault();
        memoInput.focus();
    }
});

document.querySelector('#todayLabel').textContent = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'short'
}).format(new Date());
const taskForm = document.querySelector('#taskAddForm');
const taskHourInput = document.querySelector('#taskHour');
const taskMinuteInput = document.querySelector('#taskMinute');
const taskTitleInput = document.querySelector('#taskTitle');
taskHourInput.innerHTML = Array.from({ length: 24 }, (_, hour) => `<option value="${String(hour).padStart(2, '0')}">${String(hour).padStart(2, '0')}</option>`).join('');
taskMinuteInput.innerHTML = Array.from({ length: 60 }, (_, minute) => `<option value="${String(minute).padStart(2, '0')}">${String(minute).padStart(2, '0')}</option>`).join('');
taskHourInput.value = '09';
taskMinuteInput.value = '00';
document.querySelector('#checkProgressBar').parentElement.setAttribute('role', 'progressbar');
document.querySelector('#checkProgressBar').parentElement.setAttribute('aria-label', '오늘 업무 진행률');
document.querySelector('#checkProgressBar').parentElement.setAttribute('aria-valuemin', '0');
document.querySelector('#checkProgressBar').parentElement.setAttribute('aria-valuemax', '100');
document.querySelector('#addTask').addEventListener('click', () => {
    taskForm.hidden = !taskForm.hidden;
    if (!taskForm.hidden) taskTitleInput.focus();
});
document.querySelector('#cancelTask').addEventListener('click', () => {
    taskForm.reset();
    taskHourInput.value = '09';
    taskMinuteInput.value = '00';
    taskForm.hidden = true;
});
taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = taskTitleInput.value.trim();
    const time = `${taskHourInput.value}:${taskMinuteInput.value}`;
    if (!title || !time) return;
    const day = checklistData[activeDateKey] || { tasks: getDayTasks() };
    day.tasks.push({ id: `custom-${crypto.randomUUID()}`, time, title, done: false, custom: true });
    day.tasks.sort((a, b) => a.time.localeCompare(b.time));
    checklistData[activeDateKey] = day;
    if (!saveChecklistData()) return;
    taskForm.reset();
    taskHourInput.value = '09';
    taskMinuteInput.value = '00';
    taskForm.hidden = true;
    renderChecklist();
    showToast('오늘 일정에 추가했어요.');
});
document.querySelector('#dailyTaskList').addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-task-check]');
    if (!checkbox) return;
    const day = checklistData[activeDateKey] || { tasks: getDayTasks() };
    const task = day.tasks.find((item) => item.id === checkbox.dataset.taskCheck);
    if (!task) return;
    task.done = checkbox.checked;
    checklistData[activeDateKey] = day;
    if (!saveChecklistData()) return;
    renderChecklist();
});
document.querySelector('#dailyTaskList').addEventListener('click', (event) => {
    const deleteButton = event.target.closest('[data-delete-task]');
    if (!deleteButton) return;
    const day = checklistData[activeDateKey] || { tasks: getDayTasks() };
    day.tasks = day.tasks.filter((task) => task.id !== deleteButton.dataset.deleteTask);
    checklistData[activeDateKey] = day;
    if (!saveChecklistData()) return;
    renderChecklist();
    showToast('일정을 삭제했어요.');
});
renderChecklist();
updateCounts();
renderList();
