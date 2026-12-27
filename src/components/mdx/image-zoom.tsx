'use client';

import mediumZoom, { type Zoom, type ZoomOptions } from 'medium-zoom';
import Image, { type ImageProps } from 'next/image';
import { type RefCallback, useRef } from 'react';

import { cn } from '@/utils/cn';

interface ImageZoomProps extends ImageProps {
  zoomOptions?: ZoomOptions;
  children?: React.ReactNode;
}

const options: ZoomOptions = {
  background: 'color-mix(in oklch, var(--canvas) 92%, transparent)',
};

const ImageZoom = ({
  zoomOptions = options,
  children,
  ...imageProps
}: ImageZoomProps) => {
  const zoomRef = useRef<Zoom | null>(null);

  const getZoom = () => {
    if (zoomRef.current === null) {
      zoomRef.current = mediumZoom(zoomOptions);
    }

    return zoomRef.current;
  };

  const attachZoom: RefCallback<HTMLImageElement> = node => {
    const zoom = getZoom();

    if (node) {
      zoom.attach(node);
    } else {
      zoom.detach();
    }
  };

  return (
    <>
      <Image
        ref={attachZoom}
        {...imageProps}
        className={cn(
          'w-full cursor-zoom-in rounded-card bg-surface',
          imageProps.className || '',
        )}
      />
      {children}
    </>
  );
};

export default ImageZoom;
