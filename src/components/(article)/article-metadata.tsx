import { formatDate } from '@/utils/format-date';

interface ArticleMetadataProps {
  date: string;
  readingTime: number;
}

const ArticleMetadata = ({ date, readingTime }: ArticleMetadataProps) => {
  return (
    <div className="flex items-center gap-1.5 text-xs text-subtle">
      <time dateTime={date}>{formatDate(date)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingTime}분</span>
    </div>
  );
};

export default ArticleMetadata;
