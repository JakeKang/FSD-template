import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className='mx-auto max-w-lg text-center'>
      <h1 className='mb-2 text-2xl font-bold'>페이지를 찾을 수 없습니다</h1>
      <p className='mb-6 text-gray-600'>요청하신 경로가 존재하지 않아요.</p>
      <Link
        to='/'
        className='inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-white'>
        홈으로
      </Link>
    </div>
  );
}
