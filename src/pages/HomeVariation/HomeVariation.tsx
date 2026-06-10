import type { HTMLAttributes } from "react";
import {
  Benefit,
  BenefitFill,
  Desktop,
  KLogoRedFill,
  KtLogo,
  KtLogoFill,
  Menu,
  Mobile,
  ShopperBag,
  ShopperBagFill,
} from "../../components/icons";
import { CardBanner } from "../../components/ui/Banner";
import {
  BannerGroup,
  CardContents,
  ChipGroup,
  ListItem,
  ListTextGroup,
  Main,
} from "../../components/ui/Card/Contents";
import {
  BottomCombi,
  type BottomNavigationItemData,
} from "../../components/ui/BottomNavigation";
import { Subtitle } from "../../components/ui/Subtitle";
import { TopArea } from "../../components/ui/TopArea";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// Figma 원본: 5개 아이템. 3번째(인덱스 2) "마이케이티"가 선택 상태(Bold).
// 아이콘은 Figma export 자산(아이콘 라이브러리)을 재사용 — 임의 변경 없음.
const BOTTOM_NAV_ITEMS: BottomNavigationItemData[] = [
  { label: "메뉴", icon: <Menu /> },
  { label: "혜택", icon: <Benefit />, activeIcon: <BenefitFill /> },
  { label: "마이케이티", icon: <KtLogo />, activeIcon: <KtLogoFill /> },
  { label: "샵", icon: <ShopperBag />, activeIcon: <ShopperBagFill /> },
  { label: "마이K", icon: <KLogoRedFill /> },
];

export interface HomeVariationProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * KT 홈 화면 재생성본(`/homevariation`). `/home` 과 동일한 디자인을
 * 기존 디자인 시스템 컴포넌트만 조합해 재구성한 비교용 변형 페이지.
 * 고정 영역(TopArea: StatusBar + TopNavigation) → 스크롤 컨테이너(섹션들) → 고정 하단(BottomCombi).
 * 모바일 프레임 360px 고정 폭.
 */
export function HomeVariation({ className, ...props }: HomeVariationProps) {
  return (
    <div
      className={cn(
        "mx-auto flex h-[780px] w-[360px] flex-col bg-surface-primary-02 font-sans",
        className
      )}
      {...props}
    >
      {/* 고정 상단 — StatusBar + TopNavigation(menu default: 햄버거 없이 알림 + 검색) */}
      <TopArea className="shrink-0" />

      {/* 스크롤 영역 */}
      <div className="flex flex-1 flex-col items-center gap-3 overflow-y-auto pb-6">
        {/* 1. Subtitle */}
        <Subtitle line1="케이티님" line2="행복한 하루되세요!" />

        {/* 2. 인터넷 계정 정보 — labelType(타이틀만, ContentsArea 없음) */}
        {/* Subtitle과의 간격 40px: 컨테이너 gap-3(12px) + margin-top 28px = var(--space-40) */}
        <CardContents
          style={{
            marginTop: "calc(var(--space-40, 40px) - var(--space-12, 12px))",
          }}
          titleArea={{
            type: "labelType",
            typeLabel: "인터넷",
            label: "figmatutor****",
          }}
        />

        {/* 3. 나의 통신요금 */}
        <CardContents
          titleArea={{
            type: "labelText",
            title: "나의 통신요금",
            date: "26.05.01~26.05.31",
            description: "이번 달 납부하실 금액이에요",
          }}
          contentsArea={
            <Main
              totalAmount="108,170"
              rows={[
                { label: "휴대폰", amount: "149,171" },
                { label: "할인", amount: "-149,171", negative: true },
              ]}
              buttonArea={{
                primaryLabel: "즉시납부",
                secondaryLabel: "납부방법 변경",
              }}
            />
          }
        />

        {/* 4. 프로모션 배너 (CardBanner/lg) */}
        <CardBanner
          size="lg"
          alt="유심 셀프개통 프로모션"
          title={
            <>
              <p>유심 셀프개통하고</p>
              <p>최대 3만원 받자</p>
            </>
          }
          description="6.1 ~ 6.31"
        />

        {/* 5. KT 안심 정보 — labelIcon(타이틀 + 우측 chevron-up) + ListItem */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "KT 안심 정보",
            titleIcon: false,
          }}
          contentsArea={
            <ListItem
              label="안심QR"
              title="큐싱 사기, 안심QR로 예방하세요"
              banner={{
                alt: "유심 셀프개통 배너",
                title: (
                  <>
                    <p>유심 셀프개통하고</p>
                    <p>최대 3만원 받자</p>
                  </>
                ),
              }}
            />
          }
        />

        {/* 6. 인기 메뉴 — labelIcon(refresh 아이콘 + bookmark 서브타이틀) + ChipGroup */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "인기 메뉴",
            description: "내게 유용한 서비스",
          }}
          contentsArea={
            <ChipGroup
              chips={[
                { label: "#번호도용문자 차단서비스" },
                { label: "#휴대폰결제" },
                { label: "#콘텐츠 이용료" },
                { label: "#VOD이용내역" },
              ]}
            />
          }
        />

        {/* 7. 무엇을 도와드릴까요? — labelTextBtn(더보기) + BannerGroup(CardBanner/sm ×3) */}
        <CardContents
          titleArea={{
            type: "labelTextBtn",
            title: "무엇을 도와드릴까요?",
            buttonLabel: "더보기",
          }}
          contentsArea={
            <BannerGroup
              banners={[
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
              ]}
            />
          }
        />

        {/* 8. KT의 이런 상품 어떠세요? — labelText + ListTextGroup(아이콘+텍스트 행) */}
        <CardContents
          titleArea={{ type: "labelText", title: "KT의 이런 상품 어떠세요?" }}
          contentsArea={
            <ListTextGroup
              items={[
                {
                  icon: <Mobile size="xsmall" />,
                  text: "모바일 추천 상품보기",
                },
                { icon: <Desktop size="xsmall" />, text: "TV 추천 상품보기" },
              ]}
            />
          }
        />
      </div>

      {/* 고정 하단 — BottomNavigation + HomeIndicator */}
      <BottomCombi
        className="shrink-0"
        items={BOTTOM_NAV_ITEMS}
        activeIndex={2}
      />
    </div>
  );
}
