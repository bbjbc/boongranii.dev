interface AboutContentProps {
  paragraphs: string[];
}

const AboutContent = ({ paragraphs }: AboutContentProps) => {
  return (
    <div className="space-y-4">
      {paragraphs.map(paragraph => (
        <p key={paragraph} className="leading-[1.8]">
          {paragraph}
        </p>
      ))}
    </div>
  );
};

export default AboutContent;
