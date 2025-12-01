import { calculateDiscount } from "../src/utils/math";

test("정상적인 가격과 할인율에 대한 계산", () => {
  // TODO: 3 가지 테스트 케이스 작성해 보세요. 1000원 할인 10%, 2000원 할인 50%, 1000원 할인 20%
  expect(calculateDiscount(1000, 10)).toBe(900);
  expect(calculateDiscount(2000, 50)).toBe(1000);
  expect(calculateDiscount(1000, 20)).toBe(800);
  // 나머지 테스트 케이스 작성해 보세요
});

test("정상적인 가격과 할인율 엣지 케이스 테스트", () => {
  // TODO: 2 가지 테스트 케이스 작성해 보세요. 1000원 할인 100%, 1000원 할인 0%
  expect(calculateDiscount(1000, 100)).toBe(0);
  expect(calculateDiscount(1000, 0)).toBe(1000);
});

test("음수 가격 처리", () => {
  // TODO: 2 가지 테스트 케이스 작성해 보세요. -1000원 할인 10%, -500원 할인 20%
  expect(calculateDiscount(-1000, 10)).toBe(0);
  expect(calculateDiscount(-500, 20)).toBe(0);
});

test("잘못된 할인율 처리", () => {
  // TODO: 2 가지 테스트 케이스 작성해 보세요. 1000원 할인 150%, 1000원 할인 -10%
  expect(calculateDiscount(1000, 150)).toBe(0);
    expect(calculateDiscount(1000, -10)).toBe(0);
});