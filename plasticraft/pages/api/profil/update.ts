import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '@/lib/prisma';
import { getSession } from '@/lib/session';
import { isBlobUrl } from '@/lib/blob';

// Foto profil sudah diunggah browser langsung ke Vercel Blob
// (lihat /api/blob/upload). Endpoint ini menerima JSON: { name, email, fotoUrl }.

interface UpdateBody {
  name?: string;
  email?: string;
  fotoUrl?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const session = await getSession(req);
    if (!session?.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const loggedInUserId = session.id;
    const { name, email, fotoUrl } = (req.body ?? {}) as UpdateBody;

    const updateData: { name?: string; email?: string; foto?: string } = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;

    if (fotoUrl) {
      if (!isBlobUrl(fotoUrl)) {
        return res.status(400).json({ message: 'URL foto tidak valid.' });
      }
      updateData.foto = fotoUrl;
    }

    await prisma.user.update({
      where: { id: loggedInUserId },
      data: updateData,
    });

    const updatedFullUser = await prisma.user.findUnique({
      where: { id: loggedInUserId },
      include: {
        _count: {
          select: {
            creations: true,
            bookmarks: true,
          },
        },
      },
    });

    if (!updatedFullUser) {
      return res.status(404).json({ message: 'Gagal mengambil data setelah update.' });
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = updatedFullUser;
    res.status(200).json(result);
  } catch (error) {
    console.error('API Update Error:', error);
    if ((error as { code?: string }).code === 'P2002') {
      return res.status(409).json({ message: 'Email sudah dipakai akun lain.' });
    }
    res.status(500).json({ message: 'Internal Server Error' });
  }
}
