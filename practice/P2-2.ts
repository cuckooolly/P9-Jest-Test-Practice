// 문제 2: jest.spyOn() 기본 사용법
// 주어진 객체와 함수
const mathUtils = {
  add: (a: number, b: number) => a + b,
  multiply: (a: number, b: number) => a * b,
};

function calculate(x: number, y: number) {
  const sum = mathUtils.add(x, y);
  const product = mathUtils.multiply(x, y);
  return { sum, product };
}

// 테스트 작성하기
test("calculate 함수가 mathUtils의 함수들을 호출하는지 확인", () => {
  // TODO: mathUtils.add에 spy 설정 (jest.spyOn 사용)
  const addSpy = jest.spyOn(mathUtils, "add");
  // TODO: mathUtils.multiply에 spy 설정 (jest.spyOn 사용)
  const multiplySpy = jest.spyOn(mathUtils, "multiply");
  // TODO: calculate(3, 4) 호출
  calculate(3, 4);
  // TODO: add가 (3, 4)로 호출되었는지 확인
  expect(addSpy).toHaveBeenCalledWith(3, 4);
  // TODO: multiply가 (3, 4)로 호출되었는지 확인
  expect(multiplySpy).toHaveBeenCalledWith(3, 4);
});