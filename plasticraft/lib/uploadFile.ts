import { upload } from '@vercel/blob/client';

// Dipakai di komponen client: unggah file langsung dari browser ke Vercel Blob
// dan kembalikan URL publiknya.
export async function uploadToBlob(file: File, folder: 'images' | 'videos'): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const blob = await upload(`${folder}/${safeName}`, file, {
    access: 'public',
    handleUploadUrl: '/api/blob/upload',
  });
  return blob.url;
}
