import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { MemoryRouter } from "react-router-dom";
import { HomeVariation } from "./HomeVariation";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-80990";

const meta = {
  title: "Pages/HomeVariation",
  component: HomeVariation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "KT 홈 화면 재생성본(`/homevariation`). `/home` 과 동일 디자인을 기존 디자인 시스템 컴포넌트만으로 재구성한 비교용 변형 페이지. TopArea(고정) → 스크롤 섹션(Subtitle · 인터넷 계정 · 통신요금 · 프로모션 배너 · KT 안심 정보 · 인기 메뉴 · 도와드릴까요 · KT의 이런 상품 어떠세요?) → BottomCombi(고정).",
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof HomeVariation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // 1. Subtitle
    await expect(canvas.getByText("케이티님")).toBeInTheDocument();
    // 3. 통신요금
    await expect(canvas.getByText("나의 통신요금")).toBeInTheDocument();
    await expect(canvas.getByText("108,170")).toBeInTheDocument();
    await expect(canvas.getByText("즉시납부")).toBeInTheDocument();
    // 5. KT 안심
    await expect(
      canvas.getByText("큐싱 사기, 안심QR로 예방하세요")
    ).toBeInTheDocument();
    // 6. 인기 메뉴
    await expect(canvas.getByText("#휴대폰결제")).toBeInTheDocument();
    // 7. 도와드릴까요 (CardBanner/sm ×3)
    await expect(canvas.getAllByText("고장진단케어")).toHaveLength(3);
  },
};
