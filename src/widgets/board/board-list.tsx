import { Card } from '@/shared/ui/card';

export function BoardList() {
  const placeholder = [
    {
      id: 'p1',
      title: '공지사항 예시',
      summary: '회사 소식과 업데이트를 안내합니다.',
    },
    {
      id: 'p2',
      title: '채용 공고 예시',
      summary: '현재 진행 중인 채용 포지션을 확인하세요.',
    },
    {
      id: 'p3',
      title: '이벤트 안내 예시',
      summary: '이벤트/세미나 일정을 확인하세요.',
    },
  ];

  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
      {placeholder.map((item) => (
        <Card key={item.id} title={item.title}>
          <p className='text-gray-600'>{item.summary}</p>
        </Card>
      ))}
    </div>
  );
}
