import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { MemoryRouter } from "react-router-dom";
import { HomeVariation } from "./HomeVariation";

/** Home.test 와 동일한 스모크 테스트 전략(미설치 러너 대응). */
function renderToNode() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(
      createElement(MemoryRouter, null, createElement(HomeVariation))
    );
  });
  return { container, root };
}

function textExists(container: HTMLElement, text: string) {
  return Array.from(container.querySelectorAll("*")).some(
    (el) => el.textContent === text
  );
}

function countText(container: HTMLElement, text: string) {
  return Array.from(container.querySelectorAll("*")).filter(
    (el) => el.textContent === text
  ).length;
}

export function runHomeVariationSmokeTests() {
  const { container, root } = renderToNode();

  // 1. Subtitle 인사말
  expect(textExists(container, "케이티님")).toBe(true);

  // 3. 통신요금 — 타이틀/금액/버튼
  expect(textExists(container, "나의 통신요금")).toBe(true);
  expect(textExists(container, "108,170")).toBe(true);
  expect(textExists(container, "즉시납부")).toBe(true);
  expect(textExists(container, "납부방법 변경")).toBe(true);

  // 5. KT 안심
  expect(textExists(container, "안심QR")).toBe(true);
  expect(textExists(container, "큐싱 사기, 안심QR로 예방하세요")).toBe(true);

  // 6. 인기 메뉴 SelectChip 4개
  expect(textExists(container, "#번호도용문자 차단서비스")).toBe(true);
  expect(textExists(container, "#휴대폰결제")).toBe(true);
  expect(textExists(container, "#콘텐츠 이용료")).toBe(true);
  expect(textExists(container, "#VOD이용내역")).toBe(true);

  // 7. 도와드릴까요 — CardBanner(sm) 3개
  expect(countText(container, "고장진단케어") >= 3).toBe(true);

  // 하단 네비게이션 홈(인덱스 2) selected
  const currentButtons = Array.from(
    container.querySelectorAll("button")
  ).filter((b) => b.getAttribute("aria-current") === "page");
  expect(currentButtons.length).toBe(1);

  act(() => root.unmount());
  container.remove();
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runHomeVariationSmokeTests();
}
