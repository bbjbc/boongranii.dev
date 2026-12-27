import type { Metadata } from 'next';
import NoteList from '@/components/(article)/note-list';
import Title from '@/components/ui/title';
import { getSortedNotes } from '@/data/data-accessor';

export const metadata: Metadata = {
  title: '스치는 기록들',
  description: '스쳐 지나가며 떠오른 생각들을 기록합니다.',
};

export default function Notes() {
  return (
    <>
      <header className="mb-10">
        <Title>스치는 기록들</Title>
        <p className="text-[0.9375rem] text-muted">
          문득 떠오른 생각과 오래 남겨두고 싶은 이야기.
        </p>
      </header>

      <NoteList notes={getSortedNotes()} />
    </>
  );
}
