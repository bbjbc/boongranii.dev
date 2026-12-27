'use client';

import { useHeadingObserver } from '@/hooks/use-heading-observer';
import { cn } from '@/utils/cn';
import BackButton from '../actions/back-button';
import CopyLinkButton from '../actions/copy-link-button';
import ScrollToCommentButton from '../actions/scroll-to-comment-button';
import ScrollToTopButton from '../actions/scroll-to-top-button';

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TOCProps {
  headings: TOCItem[];
}

const TableOfContents = ({ headings }: TOCProps) => {
  const { activeId, handleClick } = useHeadingObserver(headings);
  const hasTOC = headings.length > 0;

  return (
    <div className="w-full space-y-2">
      {hasTOC && (
        <nav className="rounded-card bg-surface p-4 xl:rounded-none xl:bg-transparent xl:p-0 xl:pl-4 xl:shadow-[inset_1px_0_0_var(--line)]">
          <p className="mb-3 text-xs font-semibold text-subtle">On this page</p>
          <ul className="space-y-2 text-sm">
            {headings.map(heading => (
              <li
                key={heading.id}
                className={cn(
                  heading.level === 1 && 'pl-1',
                  heading.level === 2 && 'pl-4',
                  heading.level === 3 && 'pl-8',
                )}
              >
                <button
                  type="button"
                  onClick={e => {
                    e.preventDefault();
                    handleClick(heading.id);
                  }}
                  className={cn(
                    'relative flex w-full items-center text-left leading-snug transition-colors duration-200 hover:text-strong xl:before:absolute xl:before:-left-4 xl:before:h-full xl:before:w-0.5 xl:before:rounded-full xl:before:bg-accent xl:before:opacity-0 xl:before:transition-opacity',
                    activeId === heading.id
                      ? 'font-semibold text-accent-strong xl:before:opacity-100'
                      : 'text-muted',
                  )}
                >
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="hidden xl:flex xl:gap-2 xl:pt-4">
        <BackButton />
        <ScrollToTopButton />
        <ScrollToCommentButton />
        <CopyLinkButton />
      </div>
    </div>
  );
};

export default TableOfContents;
