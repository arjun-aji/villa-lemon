import React, { useState, useEffect } from "react";
import { FALLBACK_PACKAGE_IMAGE, resolveMediaUrl } from "@/services/mediaService";

interface ImageWithFallbackProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  fallbackSrc?: string;
  alt: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  fallbackSrc = FALLBACK_PACKAGE_IMAGE,
  alt,
  loading = "lazy",
  className = "",
  ...rest
}) => {
  const [imgSrc, setImgSrc] = useState<string>(() => resolveMediaUrl(src, fallbackSrc));

  useEffect(() => {
    setImgSrc(resolveMediaUrl(src, fallbackSrc));
  }, [src, fallbackSrc]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
      }}
      className={className}
      {...rest}
    />
  );
};
