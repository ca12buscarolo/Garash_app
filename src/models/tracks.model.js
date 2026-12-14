import { prisma } from '../../backend/src/lib/prisma.js';
import { isValidUUID, serializeTrack } from '../../backend/src/lib/serialize.js';

const defaultArtistId = process.env.SEED_USER_ID || '00000000-0000-4000-8000-000000000001';

export const getAllTracks = async () => {
    const tracks = await prisma.track.findMany({ orderBy: { created_at: 'asc' } });
    return tracks.map(serializeTrack);
};

export const getTrackById = async (id) => {
    if (!isValidUUID(id)) return null;
    const track = await prisma.track.findUnique({ where: { id } });
    return serializeTrack(track);
};

export const createTrack = async (trackData) => {
    const data = {
        ...trackData,
        artist_id: trackData.artist_id ?? defaultArtistId,
    };
    delete data.id;
    delete data.review_count;
    delete data.status;
    delete data.created_at;

    const track = await prisma.track.create({ data });
    return serializeTrack(track);
};

export const updateTrack = async (id, changes) => {
    if (!isValidUUID(id)) return null;
    const data = { ...changes };
    delete data.id;

    try {
        const track = await prisma.track.update({ where: { id }, data });
        return serializeTrack(track);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};

export const removeTrack = async (id) => {
    if (!isValidUUID(id)) return null;
    try {
        const track = await prisma.track.delete({ where: { id } });
        return serializeTrack(track);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};
