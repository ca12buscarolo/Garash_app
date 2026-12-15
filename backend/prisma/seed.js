import { prisma } from '../src/lib/prisma.js';

const seedUserId = process.env.SEED_USER_ID || '00000000-0000-4000-8000-000000000001';
const profileIds = {
  'profile-01': seedUserId,
  'profile-02': seedUserId,
  'profile-03': '00000000-0000-4000-8000-000000000002',
  'profile-04': '00000000-0000-4000-8000-000000000003',
  'profile-05': '00000000-0000-4000-8000-000000000004',
};

const trackIds = {
  'track-01': '00000000-0000-4000-8000-000000000011',
  'track-02': '00000000-0000-4000-8000-000000000012',
};

const reviewIds = {
  'review-01': '00000000-0000-4000-8000-000000000021',
  'review-02': '00000000-0000-4000-8000-000000000022',
  'review-03': '00000000-0000-4000-8000-000000000023',
};

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
let failed = false;

try {
  if (!uuidPattern.test(seedUserId)) {
    throw new Error('SEED_USER_ID must be a valid UUID.');
  }

  const reviewerIds = [
    profileIds['profile-03'],
    profileIds['profile-04'],
    profileIds['profile-05'],
  ];
  if (reviewerIds.some((id) => id.toLowerCase() === seedUserId.toLowerCase())) {
    throw new Error('SEED_USER_ID must differ from the fixed reviewer profile IDs.');
  }

  const profiles = [
    {
      id: seedUserId,
      name: 'Artista demo (profile-01)',
      birth_date: new Date('1990-01-01T00:00:00.000Z'),
      zone: 'El Palomar',
      roles: ['artist', 'listener'],
    },
    {
      id: profileIds['profile-03'],
      name: 'Oyente demo (profile-03)',
      birth_date: new Date('1990-01-01T00:00:00.000Z'),
      zone: 'El Palomar',
      roles: ['listener'],
    },
    {
      id: profileIds['profile-04'],
      name: 'Oyente demo (profile-04)',
      birth_date: new Date('1990-01-01T00:00:00.000Z'),
      zone: 'Morón',
      roles: ['listener'],
    },
    {
      id: profileIds['profile-05'],
      name: 'Oyente demo (profile-05)',
      birth_date: new Date('1990-01-01T00:00:00.000Z'),
      zone: 'Palermo',
      roles: ['listener'],
    },
  ];

  const tracks = [
    {
      id: trackIds['track-01'],
      artist_id: profileIds['profile-01'],
      title: 'Luces del Oeste',
      genre: 'Indie',
      zone: 'El Palomar',
      audio_url: 'https://example.com/audio/track-01',
      duration_sec: 45,
      review_count: 0,
      status: 'pending',
      created_at: new Date('2026-01-15T12:00:00.000Z'),
    },
    {
      id: trackIds['track-02'],
      artist_id: profileIds['profile-02'],
      title: 'Noche en Morón',
      genre: 'Rock',
      zone: 'Morón',
      audio_url: 'https://example.com/audio/track-02',
      duration_sec: 38,
      review_count: 0,
      status: 'pending',
      created_at: new Date('2026-01-16T12:00:00.000Z'),
    },
  ];

  const reviews = [
    {
      id: reviewIds['review-01'],
      track_id: trackIds['track-01'],
      reviewer_id: profileIds['profile-03'],
      rating_normalized: 8,
      comment: 'Buen clima y melodía.',
      reviewer_zone: 'El Palomar',
      created_at: new Date('2026-01-17T12:00:00.000Z'),
    },
    {
      id: reviewIds['review-02'],
      track_id: trackIds['track-01'],
      reviewer_id: profileIds['profile-04'],
      rating_normalized: 7,
      comment: 'Me gustó la producción.',
      reviewer_zone: 'Morón',
      created_at: new Date('2026-01-18T12:00:00.000Z'),
    },
    {
      id: reviewIds['review-03'],
      track_id: trackIds['track-01'],
      reviewer_id: profileIds['profile-05'],
      rating_normalized: 9,
      comment: 'La escucharía de nuevo.',
      reviewer_zone: 'Palermo',
      created_at: new Date('2026-01-19T12:00:00.000Z'),
    },
  ];

  await prisma.$transaction([
    ...profiles.map(({ id, ...data }) => prisma.profile.upsert({
      where: { id },
      update: data,
      create: { id, ...data },
    })),
    ...tracks.map(({ id, ...data }) => prisma.track.upsert({
      where: { id },
      update: data,
      create: { id, ...data },
    })),
    ...reviews.map(({ id, ...data }) => prisma.review.upsert({
      where: { id },
      update: data,
      create: { id, ...data },
    })),
  ]);
  console.log('Garash seed completed successfully.');
} catch (error) {
  failed = true;
  console.error('Garash seed failed:', error);
} finally {
  try {
    await prisma.$disconnect();
  } catch (error) {
    failed = true;
    console.error('Failed to disconnect Prisma:', error);
  }
}

if (failed) process.exit(1);
