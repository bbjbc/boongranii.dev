import Link from 'next/link';

import Title from '@/components/ui/title';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <p className="mb-4 text-6xl font-extrabold tracking-[-0.04em] text-accent">
        404
      </p>
      <Title>허거덩</Title>
      <p className="mb-8 text-muted">해당 페이지를 찾을 수 없습니다.</p>
      <Link
        href="/"
        className="rounded-lg bg-strong px-5 py-2.5 text-sm font-semibold text-canvas transition-transform duration-200 ease-soft active:scale-95"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
