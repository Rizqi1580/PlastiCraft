// Dipakai di API route: pastikan URL yang dikirim client benar-benar file
// di Vercel Blob, bukan URL sembarang dari luar.
export function isBlobUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname.endsWith('.public.blob.vercel-storage.com');
  } catch {
    return false;
  }
}
