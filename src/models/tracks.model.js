import { prisma } from '../../backend/src/lib/prisma.js';
import { isValidUUID, serializeTrack } from '../../backend/src/lib/serialize.js';

export const getAllTracks = async (userId) => {
    const tracks = await prisma.track.findMany({
        where: { artist_id: userId },
        orderBy: { created_at: 'asc' },
    });
    return tracks.map(serializeTrack);
};

export const getTrackById = async (id, userId) => {
    if (!isValidUUID(id)) return null;
    const track = await prisma.track.findFirst({ where: { id, artist_id: userId } });
    return serializeTrack(track);
};

export const getTrackForReview = async (id) => {
    if (!isValidUUID(id)) return null;
    const track = await prisma.track.findUnique({ where: { id } });
    return serializeTrack(track);
};

export const createTrack = async (trackData, userId) => {
    const data = { ...trackData };
    delete data.id;
    delete data.artist_id;
    delete data.review_count;
    delete data.status;
    delete data.created_at;
    data.artist_id = userId;

    const track = await prisma.track.create({ data });
    return serializeTrack(track);
};

export const updateTrack = async (id, changes, userId) => {
    if (!isValidUUID(id)) return null;
    const data = { ...changes };
    delete data.id;
    delete data.artist_id;

    try {
        const track = await prisma.track.update({ where: { id, artist_id: userId }, data });
        return serializeTrack(track);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};

export const removeTrack = async (id, userId) => {
    if (!isValidUUID(id)) return null;
    try {
        const track = await prisma.track.delete({ where: { id, artist_id: userId } });
        return serializeTrack(track);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};
