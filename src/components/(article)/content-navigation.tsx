import { LuArrowLeft, LuArrowRight } from 'react-icons/lu';

import { cn } from '@/utils/cn';
import TransitionLink from '../layout/transition-link';

interface ContentNavigationItemProps {
  type: 'prev' | 'next';
  content?: {
    permalink: string;
    title: string;
  };
}

interface ContentNavigationProps {
  prevContent?: ContentNavigationItemProps['content'];
  nextContent?: ContentNavigationItemProps['content'];
}

const ContentNavigationItem = ({
  type,
  content,
}: ContentNavigationItemProps) => {
  if (!content) return null;

  const isPrev = type === 'prev';

  return (
    <TransitionLink
      href={content.permalink}
      transitionType="nav-tab"
      className={cn(
        'group flex h-full flex-col gap-1.5 rounded-card bg-surface p-4 transition-[background-color,transform] duration-200 ease-soft hover:bg-surface-strong active:scale-[0.98]',
        !isPrev && 'items-end text-right',
      )}
    >
      <span className="flex items-center gap-1 text-xs text-muted">
        {isPrev && (
          <LuArrowLeft className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        )}
        {isPrev ? '이전 글' : '다음 글'}
        {!isPrev && (
          <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
      </span>
      <span className="line-clamp-2 text-sm font-semibold text-strong">
        {content.title}
      </span>
    </TransitionLink>
  );
};

const ContentNavigation = ({
  prevContent,
  nextContent,
}: ContentNavigationProps) => {
  return (
    <div className="mt-12 border-t border-line pt-8">
      {prevContent || nextContent ? (
        <div className="grid grid-cols-2 gap-3">
          <div className="col-start-1">
            <ContentNavigationItem type="prev" content={prevContent} />
          </div>
          <div className="col-start-2">
            <ContentNavigationItem type="next" content={nextContent} />
          </div>
        </div>
      ) : (
        <p className="text-center text-sm text-muted">
          이전/다음 글이 존재하지 않습니다.
        </p>
      )}
    </div>
  );
};

export default ContentNavigation;
