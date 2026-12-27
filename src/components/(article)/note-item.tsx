import { formatMonthDay, toDateKey } from '@/utils/format-date';
import type { Note as TNote } from '~content';
import TransitionLink from '../layout/transition-link';

const NoteItem = ({ note }: { note: TNote }) => {
  return (
    <li>
      <TransitionLink
        href={`/notes/${note.slug}`}
        transitionType="nav-forward"
        className="group flex items-baseline justify-between gap-6 py-4.5 active:bg-surface"
      >
        <h3 className="min-w-0 leading-snug font-medium tracking-[-0.01em] text-strong transition-transform duration-300 ease-soft group-hover:translate-x-1 sm:text-[1.0625rem]">
          {note.title}
        </h3>
        <time
          dateTime={toDateKey(note.date)}
          className="shrink-0 text-sm text-subtle tabular-nums"
        >
          {formatMonthDay(note.date)}
        </time>
      </TransitionLink>
    </li>
  );
};

export default NoteItem;
