import type { NextApiRequest, NextApiResponse } from 'next';
import { CreationType } from '@prisma/client';
import prisma from '@/lib/prisma';
import { getSession } from '@/lib/session';
import { isBlobUrl } from '@/lib/blob';

// File gambar/video sudah diunggah browser langsung ke Vercel Blob
// (lihat /api/blob/upload). Endpoint ini hanya menerima JSON berisi URL-nya.

interface UploadBody {
  type?: string;
  judul?: string;
  categoryBahanId?: string | number;
  categoryProdukId?: string | number;
  deskripsi?: string;
  alatBahan?: string;
  langkah?: string;
  gambarUrl?: string;
  videoUrl?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const user = await getSession(req);
  if (!user) {
    return res.status(401).json({ error: 'Akses ditolak. Sesi tidak valid atau kadaluarsa.' });
  }

  try {
    const {
      type, judul, categoryBahanId, categoryProdukId,
      deskripsi, alatBahan, langkah, gambarUrl, videoUrl,
    } = (req.body ?? {}) as UploadBody;

    if (!type || !judul || !categoryBahanId || !categoryProdukId) {
      return res.status(400).json({ error: 'Data wajib (judul, tipe, kategori) tidak lengkap.' });
    }

    const bahanId = parseInt(String(categoryBahanId), 10);
    const produkId = parseInt(String(categoryProdukId), 10);
    if (isNaN(bahanId) || isNaN(produkId)) {
      return res.status(400).json({ error: 'Kategori bahan dan produk harus dipilih.' });
    }

    const creationType = type.toUpperCase() as CreationType;
    if (creationType !== 'KARYA' && creationType !== 'TUTORIAL') {
      return res.status(400).json({ error: 'Tipe kreasi tidak valid.' });
    }
    if (creationType === 'TUTORIAL' && user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Hanya admin yang dapat membuat tutorial.' });
    }

    if (!isBlobUrl(gambarUrl)) {
      return res.status(400).json({ error: 'Gambar utama wajib diunggah.' });
    }
    if (videoUrl && !isBlobUrl(videoUrl)) {
      return res.status(400).json({ error: 'URL video tidak valid.' });
    }

    const newCreation = await prisma.creation.create({
      data: {
        userId: user.id,
        type: creationType,
        judul,
        categoryBahanId: bahanId,
        categoryProdukId: produkId,
        deskripsi: deskripsi || '',
        gambar: gambarUrl,
        alatBahan: alatBahan || undefined,
        langkah: langkah || undefined,
        video: videoUrl || undefined,
      },
    });

    return res.status(201).json({ message: 'Unggah berhasil!', data: newCreation });
  } catch (error) {
    console.error('[API Catch Block] Upload error:', error);
    return res.status(500).json({ error: 'Terjadi kesalahan pada server saat mengunggah.' });
  }
}
