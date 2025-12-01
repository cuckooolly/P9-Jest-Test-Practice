// 주어진 함수
async function validateUser(userId: number): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 50))

  if (userId <= 0) {
    throw new Error('유효하지 않은 사용자 ID')
  }

  return '유효한 사용자'
}

// 테스트 작성하기
test('잘못된 사용자 ID로 에러가 발생한다', async () => {
  // TODO: expect.assertions(1) 추가 (에러 테스트를 위해)
  expect.assertions(1);

  try {
    // TODO: validateUser(-1) 호출 (await 사용)
    await validateUser(-1)
  } catch (error) {
    if (error instanceof Error) {
      expect(error.message).toBe("유효하지 않은 사용자 ID");
    }
  }
})
