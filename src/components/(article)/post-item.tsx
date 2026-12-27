import type { Post as TPost } from '~content';
import TransitionLink from '../layout/transition-link';
import ArticleMetadata from './article-metadata';
import ArticleThumbnail from './article-thumbnail';

const PostItem = ({ post }: { post: TPost }) => {
  return (
    <li>
      <TransitionLink
        href={`/posts/${post.slug}`}
        transitionType="nav-forward"
        className="group flex flex-col gap-4 rounded-card border border-line p-4 transition-colors duration-300 ease-soft hover:bg-surface active:bg-surface sm:-mx-4 sm:flex-row sm:items-center sm:gap-8 sm:border-transparent sm:py-5"
      >
        <article className="flex min-w-0 flex-1 flex-col">
          <h2 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.02em] text-strong">
            {post.title}
          </h2>
          <p className="mt-1.5 line-clamp-2 text-[0.9375rem] leading-relaxed text-muted">
            {post.subTitle}
          </p>
          <div className="mt-3">
            <ArticleMetadata date={post.date} readingTime={post.readingTime} />
          </div>
        </article>

        {post.image && (
          <ArticleThumbnail
            image={post.image.src}
            title={post.title}
            className="order-first aspect-video w-full sm:order-none sm:aspect-[4/3] sm:w-34"
          />
        )}
      </TransitionLink>
    </li>
  );
};

export default PostItem;
