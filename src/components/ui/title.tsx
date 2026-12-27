import type { PropsWithChildren } from 'react';

const Title = ({ children }: PropsWithChildren) => {
  return (
    <h1 className="mb-3 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-strong sm:text-[2.125rem]">
      {children}
    </h1>
  );
};

export default Title;
