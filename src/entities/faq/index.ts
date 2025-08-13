export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category?: 'general' | 'pricing' | 'security' | 'product';
};

export const faqMockData: FaqItem[] = [
  {
    id: 'f1',
    question: '서비스는 어떤 기술 스택을 사용하나요?',
    answer:
      'React, Vite, Tailwind v4, React Query를 사용하며 FSD 아키텍처를 따릅니다.',
    category: 'product',
  },
  {
    id: 'f2',
    question: '요금제는 어떻게 되나요?',
    answer: '프로젝트 요구사항에 따라 맞춤 견적을 제공합니다.',
    category: 'pricing',
  },
  {
    id: 'f3',
    question: '데이터는 안전하게 보호되나요?',
    answer: '최신 보안 모범사례를 준수하며 정기적으로 보안 점검을 수행합니다.',
    category: 'security',
  },
  {
    id: 'f4',
    question: '도입까지 얼마나 걸리나요?',
    answer: '일반적으로 2주 내 초기 도입이 가능합니다.',
    category: 'general',
  },
];
