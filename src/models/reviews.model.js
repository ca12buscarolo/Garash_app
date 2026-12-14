import { prisma } from '../../backend/src/lib/prisma.js';
import { isValidUUID, serializeReview } from '../../backend/src/lib/serialize.js';

const defaultReviewerId = '00000000-0000-4000-8000-000000000002';

export const getAllReviews = async () => {
    const reviews = await prisma.review.findMany({ orderBy: { created_at: 'asc' } });
    return reviews.map(serializeReview);
};

export const getReviewById = async (id) => {
    if (!isValidUUID(id)) return null;
    const review = await prisma.review.findUnique({ where: { id } });
    return serializeReview(review);
};

export const createReview = async (reviewData) => {
    const data = {
        ...reviewData,
        reviewer_id: reviewData.reviewer_id ?? defaultReviewerId,
    };
    delete data.id;
    delete data.created_at;

    const review = await prisma.review.create({ data });
    return serializeReview(review);
};

export const updateReview = async (id, changes) => {
    if (!isValidUUID(id)) return null;
    const data = { ...changes };
    delete data.id;

    try {
        const review = await prisma.review.update({ where: { id }, data });
        return serializeReview(review);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};

export const removeReview = async (id) => {
    if (!isValidUUID(id)) return null;
    try {
        const review = await prisma.review.delete({ where: { id } });
        return serializeReview(review);
    } catch (error) {
        if (error?.code === 'P2025') return null;
        throw error;
    }
};
