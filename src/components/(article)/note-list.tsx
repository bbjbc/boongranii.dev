import { toDateKey } from '@/utils/format-date';
import type { Note } from '~content';
import NoteItem from './note-item';

interface YearGroup {
  year: string;
  notes: Note[];
}

/** 최신순 노트를 연도별로 묶는다 */
const groupByYear = (notes: Note[]): YearGroup[] => {
  const groups: YearGroup[] = [];

  for (const note of notes) {
    const year = toDateKey(note.date).slice(0, 4);
    const last = groups.at(-1);

    if (last?.year === year) last.notes.push(note);
    else groups.push({ year, notes: [note] });
  }

  return groups;
};

const NoteList = ({ notes }: { notes: Note[] }) => {
  return (
    <div className="flex flex-col gap-12">
      {groupByYear(notes).map(({ year, notes }) => (
        <section key={year}>
          <h2 className="border-b border-line pb-3 text-sm font-medium text-subtle tabular-nums">
            {year}
          </h2>
          <ul className="divide-y divide-line border-b border-line">
            {notes.map(note => (
              <NoteItem key={note.slug} note={note} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default NoteList;
