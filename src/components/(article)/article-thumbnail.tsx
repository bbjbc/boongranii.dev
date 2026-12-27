import Image from 'next/image';

import { cn } from '@/utils/cn';
import { getImageMetadata } from '@/utils/image-metadata';

interface ArticleThumbnailProps {
  image: string;
  title: string;
  className?: string;
}

const ArticleThumbnail = async ({
  image,
  title,
  className,
}: ArticleThumbnailProps) => {
  const { blurDataURL } = await getImageMetadata(image, 640);

  return (
    <div
      className={cn(
        'relative shrink-0 overflow-hidden rounded-lg bg-surface after:absolute after:inset-0 after:rounded-lg after:ring-1 after:ring-strong/5 after:ring-inset',
        className,
      )}
    >
      <Image
        src={image}
        alt={`${title} thumbnail`}
        fill
        className="object-cover transition-transform duration-500 ease-soft group-hover:scale-[1.04]"
        sizes="(min-width: 640px) 136px, 100vw"
        placeholder="blur"
        blurDataURL={blurDataURL}
      />
    </div>
  );
};

export default ArticleThumbnail;
