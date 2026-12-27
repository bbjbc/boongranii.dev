interface QuoteProps {
  text: string;
  translation: string;
  author: string;
}

const Quote = ({ text, translation, author }: QuoteProps) => {
  return (
    <div className="rounded-card bg-surface p-6">
      <strong className="font-serif text-lg font-semibold tracking-tight text-strong italic">
        &quot;{text}&quot;
      </strong>
      <p className="mt-3 whitespace-pre-line text-muted">{translation}</p>
      <div className="text-right">
        <span className="text-sm text-subtle">- by {author}</span>
      </div>
    </div>
  );
};

export default Quote;
