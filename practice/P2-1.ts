// 문제 1: jest.fn() 기본 사용법
// 주어진 함수
function greetUser(name: string, logger: (message: string) => void) {
  logger(`안녕하세요 ${name}님!`)
  return `환영합니다 ${name}님`
}

// 테스트 작성하기
test('greetUser 함수가 logger를 올바르게 호출하는지 확인', () => {
  // TODO: Mock 함수 mockLogger 생성하기 (jest.fn() 사용)
  const mockLogger = jest.fn();

  // TODO: greetUser 함수 호출하기 (name: '홍길동', logger: 위에서 만든 Mock)
  greetUser('홍길동', mockLogger);

  // TODO: Mock 함수가 1번 호출되었는지 확인
  expect(mockLogger).toHaveBeenCalledTimes(1);

  // TODO: Mock 함수가 '안녕하세요 홍길동님!'으로 호출되었는지 확인
  expect(mockLogger).toHaveBeenCalledWith('안녕하세요 홍길동님!');
})