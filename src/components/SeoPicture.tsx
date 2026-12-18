import React from 'react';
import { getResponsiveImageVariants } from '../../lib/seoConfig';

interface SeoPictureProps {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  pictureClassName?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
  draggable?: boolean;
  width?: number;
  height?: number;
  ariaHidden?: boolean;
  onLoad?: React.ReactEventHandler<HTMLImageElement>;
}

export const SeoPicture: React.FC<SeoPictureProps> = ({
  src,
  alt,
  sizes = '(max-width: 640px) 100vw, 50vw',
  className = '',
  pictureClassName = 'contents',
  style,
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
  draggable = true,
  width,
  height,
  ariaHidden = false,
  onLoad,
}) => {
  const spec = getResponsiveImageVariants(src);
  const resolvedWidth = width ?? spec.width;
  const resolvedHeight = height ?? spec.height;

  return (
    <picture className={pictureClassName}>
      {spec.avifSrcSet && <source type="image/avif" srcSet={spec.avifSrcSet} sizes={sizes} />}
      {spec.srcSet && <source type="image/webp" srcSet={spec.srcSet} sizes={sizes} />}
      <img
        src={spec.webp800 ?? spec.webp1200 ?? spec.fallback}
        alt={ariaHidden ? '' : alt}
        aria-hidden={ariaHidden || undefined}
        width={resolvedWidth}
        height={resolvedHeight}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        draggable={draggable}
        referrerPolicy="no-referrer"
        style={style}
        onLoad={onLoad}
        className={className}
      />
    </picture>
  );
};
