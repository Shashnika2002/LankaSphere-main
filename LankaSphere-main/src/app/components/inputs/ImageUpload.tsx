'use client';

import React, { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { TbPhotoPlus, TbTrash } from 'react-icons/tb';
import {
  MAX_IMAGES_PER_LISTING,
  MAX_IMAGE_SIZE_MB,
  ACCEPTED_IMAGE_TYPES,
} from '@/lib/constants';

interface ImageUploadProps {
  images: string[];
  imageFiles: File[];
  onChange: (urls: string[], files: File[]) => void;
  maxImages?: number;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  images,
  imageFiles,
  onChange,
  maxImages = MAX_IMAGES_PER_LISTING,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previews, setPreviews] = useState<string[]>([]);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      const totalCount = images.length + imageFiles.length + files.length;

      if (totalCount > maxImages) {
        alert(`Maximum ${maxImages} images allowed`);
        return;
      }

      const validFiles = files.filter((f) => {
        if (!ACCEPTED_IMAGE_TYPES.includes(f.type)) {
          alert(`${f.name} is not a valid image type`);
          return false;
        }
        if (f.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
          alert(`${f.name} exceeds ${MAX_IMAGE_SIZE_MB}MB limit`);
          return false;
        }
        return true;
      });

      // Create preview URLs
      const newPreviews = validFiles.map((f) => URL.createObjectURL(f));
      setPreviews((prev) => [...prev, ...newPreviews]);
      onChange(images, [...imageFiles, ...validFiles]);

      // Reset input
      if (inputRef.current) inputRef.current.value = '';
    },
    [images, imageFiles, onChange, maxImages],
  );

  const removeExistingImage = useCallback(
    (index: number) => {
      const newImages = [...images];
      newImages.splice(index, 1);
      onChange(newImages, imageFiles);
    },
    [images, imageFiles, onChange],
  );

  const removeNewImage = useCallback(
    (index: number) => {
      const newFiles = [...imageFiles];
      newFiles.splice(index, 1);
      const newPreviews = [...previews];
      URL.revokeObjectURL(newPreviews[index]);
      newPreviews.splice(index, 1);
      setPreviews(newPreviews);
      onChange(images, newFiles);
    },
    [images, imageFiles, previews, onChange],
  );

  const totalImages = images.length + imageFiles.length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {/* Existing uploaded images */}
        {images.map((url, index) => (
          <div
            key={`existing-${index}`}
            className="relative aspect-video rounded-lg overflow-hidden group"
          >
            <Image
              src={url}
              alt={`Image ${index + 1}`}
              fill
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => removeExistingImage(index)}
              className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full 
                opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
            >
              <TbTrash size={16} />
            </button>
            {index === 0 && (
              <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white text-xs rounded">
                Cover
              </span>
            )}
          </div>
        ))}

        {/* New file previews */}
        {previews.map((preview, index) => (
          <div
            key={`new-${index}`}
            className="relative aspect-video rounded-lg overflow-hidden group"
          >
            <Image
              src={preview}
              alt={`New ${index + 1}`}
              fill
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => removeNewImage(index)}
              className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full 
                opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
            >
              <TbTrash size={16} />
            </button>
          </div>
        ))}

        {/* Add button */}
        {totalImages < maxImages && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="aspect-video rounded-lg border-2 border-dashed border-gray-300 
              flex flex-col items-center justify-center gap-2 hover:border-primary-500 
              hover:bg-primary-50 transition cursor-pointer"
          >
            <TbPhotoPlus size={32} className="text-gray-400" />
            <span className="text-sm text-gray-500">
              Add Photo ({totalImages}/{maxImages})
            </span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        multiple
        className="hidden"
        onChange={handleFileSelect}
      />

      {totalImages === 0 && (
        <p className="text-sm text-gray-400 text-center">
          Upload at least one image. First image will be the cover photo.
        </p>
      )}
    </div>
  );
};

export default ImageUpload;
