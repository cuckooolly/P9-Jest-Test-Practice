// 주어진 함수들
async function saveData(data: string): Promise<boolean> {
  // 실제로는 DB 저장
  await new Promise(resolve => setTimeout(resolve, 100))
  return true
}

async function processAndSave(data: string, saver: (data: string) => Promise<boolean>): Promise<string> {
  const success = await saver(data)
  return success ? '저장 완료' : '저장 실패'
}

// 테스트 작성하기
test('데이터 처리 후 저장이 성공한다', async () => {
  // TODO: Mock 함수 생성 (jest.fn().mockResolvedValue(true) 사용)
  const mockSaver = jest.fn().mockResolvedValue(true);// 여기에 작성

  // TODO: processAndSave('테스트', mockSaver) 호출 (await 사용)
  const result = await processAndSave('테스트', mockSaver)// 여기에 작성

  expect(result).toBe('저장 완료')
  expect(mockSaver).toHaveBeenCalledWith('테스트')
})
