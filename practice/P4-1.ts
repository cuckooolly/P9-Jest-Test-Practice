// 주어진 함수
async function fetchUserName(userId: number): Promise<string> {
  // 실제로는 API 호출
  await new Promise(resolve => setTimeout(resolve, 100))
  return `사용자${userId}`
}

// 테스트 작성하기
test('사용자 이름을 성공적으로 가져온다', async () => {
  // TODO: fetchUserName(1) 호출하고 결과를 변수에 저장 (await 사용)
  const result = await fetchUserName(1)// 여기에 작성

  expect(result).toBe('사용자1')
})