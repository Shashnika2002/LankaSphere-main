import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  UploadTaskSnapshot,
} from 'firebase/storage';
import { storage } from './config';

export type UploadProgress = {
  progress: number;
  snapshot: UploadTaskSnapshot;
};

/**
 * Upload a file to Firebase Storage
 * @param file - File or Blob to upload
 * @param path - Storage path (e.g., "listings/abc123/image1.jpg")
 * @param onProgress - Optional progress callback
 * @returns Download URL of the uploaded file
 */
export const uploadFile = (
  file: File,
  path: string,
  onProgress?: (progress: number) => void,
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        onProgress?.(progress);
      },
      (error) => reject(error),
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(downloadURL);
      },
    );
  });
};

/**
 * Upload multiple files to Firebase Storage
 */
export const uploadMultipleFiles = async (
  files: File[],
  basePath: string,
  onProgress?: (fileIndex: number, progress: number) => void,
): Promise<string[]> => {
  const urls: string[] = [];
  for (let i = 0; i < files.length; i++) {
    const ext = files[i].name.split('.').pop();
    const path = `${basePath}/${Date.now()}_${i}.${ext}`;
    const url = await uploadFile(files[i], path, (p) => onProgress?.(i, p));
    urls.push(url);
  }
  return urls;
};

/**
 * Delete a file from Firebase Storage
 */
export const deleteFile = async (fileUrl: string): Promise<void> => {
  try {
    const storageRef = ref(storage, fileUrl);
    await deleteObject(storageRef);
  } catch (error: any) {
    // Ignore "object-not-found" errors
    if (error.code !== 'storage/object-not-found') throw error;
  }
};

/**
 * Delete multiple files from Firebase Storage
 */
export const deleteMultipleFiles = async (
  fileUrls: string[],
): Promise<void> => {
  await Promise.all(fileUrls.map(deleteFile));
};
