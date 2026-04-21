import { uploadFile } from '@/lib/firebase/storage';

/**
 * Upload user avatar
 */
export const uploadAvatar = async (
  uid: string,
  file: File,
  onProgress?: (progress: number) => void,
): Promise<string> => {
  const ext = file.name.split('.').pop();
  const path = `avatars/${uid}.${ext}`;
  return uploadFile(file, path, onProgress);
};

/**
 * Upload listing images
 */
export const uploadListingImages = async (
  files: File[],
  listingType: 'vehicle' | 'experience',
  onProgress?: (fileIndex: number, progress: number) => void,
): Promise<string[]> => {
  const urls: string[] = [];
  for (let i = 0; i < files.length; i++) {
    const ext = files[i].name.split('.').pop();
    const path = `${listingType}s/${Date.now()}_${i}.${ext}`;
    const url = await uploadFile(files[i], path, (p) => onProgress?.(i, p));
    urls.push(url);
  }
  return urls;
};
