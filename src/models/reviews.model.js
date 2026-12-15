import { prisma } from '../../backend/src/lib/prisma.js';
import { isValidUUID, serializeReview } from '../../backend/src/lib/serialize.js';

export const getAllReviews = async (userId) => {
    const reviews = await prisma.review.findMany({
        where: {
            OR: [
                { reviewer_id: userId },
                { track: { is: { artist_id: userId } } },
            ],
        },
        orderBy: { created_at: 'asc' },
    });
    return reviews.map(serializeReview);
};

export const getReviewById = async (id, userId) => {
    if (!isValidUUID(id)) return null;
    const review = await prisma.review.findFirst({
        where: {
            id,
            OR: [
                { reviewer_id: userId },
                { track: { is: { artist_id: userId } } },
            ],
        },
    });
    return serializeReview(review);
};

export const getOwnedReviewById = async (id, userId) => {
    if (!isValidUUID(id)) return null;
    const review = await prisma.review.findFirst({ where: { id, reviewer_id: userId } });
    return serializeReview(review);
};

export const createReview = async (reviewData, userId) => {
    const data = { ...reviewData };
    delete data.id;
    delete data.reviewer_id;
    delete data.created_at;
    data.reviewer_id = userId;

    const review = await prisma.review.create({ data });
    return serializeReview(review);
};

export const updateReview = async (id, changes, userId) => {
    if (!isValidUUID(id)) return null;
    const data = { ...changes };
    delete data.id;
    delete data.reviewer_id;
    delete data.track_id;

    try {
        const review = await prisma.review.update({ where: { id, reviewer_id: userId }, data });
        return serializeReview(review);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};

export const removeReview = async (id, userId) => {
    if (!isValidUUID(id)) return null;
    try {
        const review = await prisma.review.delete({ where: { id, reviewer_id: userId } });
        return serializeReview(review);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};
