import type { PropsWithChildren } from 'react';

const Description = ({ children }: PropsWithChildren) => {
  return (
    <p className="mb-5 text-[0.9375rem] leading-relaxed text-muted">
      {children}
    </p>
  );
};

export default Description;
