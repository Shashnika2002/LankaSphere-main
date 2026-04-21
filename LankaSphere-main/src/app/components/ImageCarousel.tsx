'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

interface ImageCarouselProps {
  images: string[];
  alt?: string;
  fill?: boolean;
  height?: string;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  alt = 'Image',
  fill = false,
  height = 'h-[300px]',
}) => {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
    },
    [images.length],
  );

  const next = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));
    },
    [images.length],
  );

  if (!images.length) {
    return (
      <div
        className={`relative ${height} bg-gray-200 flex items-center justify-center`}
      >
        <span className="text-gray-400">No images</span>
      </div>
    );
  }

  return (
    <div className={`relative ${height} overflow-hidden group`}>
      <Image
        src={images[current]}
        alt={`${alt} ${current + 1}`}
        fill
        className="object-cover transition-all duration-300"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {images.length > 1 && (
        <>
          {/* Navigation buttons */}
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition hover:bg-white shadow-md"
          >
            <IoChevronBack size={16} />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition hover:bg-white shadow-md"
          >
            <IoChevronForward size={16} />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.slice(0, 5).map((_, i) => (
              <span
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition ${
                  i === current ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
            {images.length > 5 && (
              <span className="text-white text-[10px] leading-none ml-0.5">
                +{images.length - 5}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCarousel;
