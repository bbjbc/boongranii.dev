import type { MDXComponents } from 'mdx/types';

import { Callout, Figure, Heading, Pre } from '.';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    h1: ({ children }) => (
      <Heading
        as="h1"
        className="mb-4 scroll-mt-24 pt-12 text-2xl leading-snug font-bold tracking-[-0.02em] text-strong sm:text-[1.75rem]"
      >
        {children}
      </Heading>
    ),
    h2: ({ children }) => (
      <Heading
        as="h2"
        className="mb-3 scroll-mt-24 pt-10 text-xl leading-snug font-bold tracking-[-0.02em] text-strong sm:text-[1.375rem]"
      >
        {children}
      </Heading>
    ),
    h3: ({ children }) => (
      <Heading
        as="h3"
        className="mb-3 scroll-mt-24 pt-8 text-lg leading-snug font-semibold tracking-[-0.01em] text-strong"
      >
        {children}
      </Heading>
    ),
    p: ({ children, ...props }) => (
      <p className="mb-5 leading-[1.8] sm:text-[1.0625rem]" {...props}>
        {children}
      </p>
    ),
    strong: ({ children, ...props }) => (
      <strong className="font-semibold text-strong" {...props}>
        {children}
      </strong>
    ),
    a: ({ children, ...props }) => (
      <a
        className="font-medium text-link underline decoration-link/35 decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-link"
        {...props}
        target="_blank"
      >
        {children}
      </a>
    ),
    ul: ({ children, ...props }) => (
      <ul
        className="mb-5 list-outside list-disc space-y-1.5 pl-5 leading-[1.8] marker:text-subtle sm:text-[1.0625rem]"
        {...props}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        className="mb-5 list-outside list-decimal space-y-1.5 pl-5 leading-[1.8] marker:text-subtle sm:text-[1.0625rem]"
        {...props}
      >
        {children}
      </ol>
    ),
    code: props => (
      <code
        className="rounded-sm bg-surface-strong px-1.5 py-0.5 text-[0.875em] text-strong"
        {...props}
      />
    ),
    pre: props => <Pre {...props} />,
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="mb-5 border-l-2 border-accent py-1 pl-4 text-muted [&>p]:mb-0"
        {...props}
      >
        {children}
      </blockquote>
    ),
    img: async ({ src, alt, ...props }) => {
      return <Figure src={src} alt={alt} {...props} />;
    },
    hr: props => <hr className="my-10 border-line" {...props} />,
    Callout,
  };
}
