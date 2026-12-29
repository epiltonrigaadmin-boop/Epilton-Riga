const widths = [384, 640, 828, 1080];

export const optimizedPhoto = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

export function Photo({
  src,
  alt,
  sizes = "(max-width: 1020px) 92vw, 480px",
  priority = false,
  className,
  width,
  height,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <img
      className={className}
      sizes={sizes}
      srcSet={widths.map((w) => `${optimizedPhoto(src, w)} ${w}w`).join(", ")}
      src={optimizedPhoto(src, 828)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
