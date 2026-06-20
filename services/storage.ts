import { IS_MOCK, storage } from './firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

/**
 * Uploads a file to Firebase Storage (or returns a mock URL if in Mock Mode)
 * @param file The file to upload
 * @param path The storage path (e.g. 'products/iphone15.jpg')
 * @returns Promise resolving to the download URL
 */
export async function uploadImage(file: File, path: string): Promise<string> {
  if (IS_MOCK) {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check file type to choose a generic mock category
    if (file.name.toLowerCase().includes('phone') || file.name.toLowerCase().includes('mobile')) {
      return '/images/products/iphone_15_pro_max.jpg';
    }
    if (file.name.toLowerCase().includes('watch')) {
      return '/images/products/apple_watch.jpg';
    }
    if (file.name.toLowerCase().includes('headphone') || file.name.toLowerCase().includes('audio')) {
      return '/images/products/sony_headphones.jpg';
    }
    if (file.name.toLowerCase().includes('laptop') || file.name.toLowerCase().includes('macbook')) {
      return '/images/products/macbook_pro.jpg';
    }
    
    // Default mock image
    return '/images/products/galaxy_s24_ultra.jpg';
  }

  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error('Error uploading image to storage:', error);
    throw error;
  }
}
