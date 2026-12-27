import type { Metadata } from 'next';
import PostItem from '@/components/(article)/post-item';
import Title from '@/components/ui/title';
import { getSortedPosts } from '@/data/data-accessor';

export const metadata: Metadata = {
  title: '느린 생각, 긴 기록',
  description:
    '일상에서 마주치는 순간들과 개발하며 깨달은 것들을 천천히 기록합니다.',
};

export default function Posts() {
  const posts = getSortedPosts();

  return (
    <>
      <header className="mb-10">
        <Title>느린 생각, 긴 기록</Title>
        <p className="text-[0.9375rem] text-muted">
          일상에서 마주치는 순간들과 개발하며 깨달은 것들을 천천히 기록합니다.
        </p>
      </header>
      <ul className="flex flex-col gap-4 sm:gap-1">
        {posts.map(post => (
          <PostItem key={post.slug} post={post} />
        ))}
      </ul>
    </>
  );
}
