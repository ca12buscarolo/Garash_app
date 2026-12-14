import {
    createReview,
    getAllReviews,
    getReviewById,
    removeReview,
    updateReview,
} from '../models/reviews.model.js';
import { getTrackById } from '../models/tracks.model.js';

const requiredFields = ['track_id', 'reviewer_id', 'rating_normalized', 'reviewer_zone'];

const validateReview = async (review) => {
    if (!review || typeof review !== 'object' || Array.isArray(review)) {
        return { message: 'El cuerpo debe ser un objeto JSON' };
    }
    if (requiredFields.some((field) => review[field] === undefined || review[field] === null || review[field] === '')) {
        return { message: 'track_id, reviewer_id, rating_normalized y reviewer_zone son obligatorios' };
    }
    const rating = Number(review.rating_normalized);
    if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
        return { message: 'rating_normalized debe ser un entero entre 1 y 10' };
    }
    // Verifica el padre antes de aceptar la relación y la regla de autoría.
    const track = await getTrackById(review.track_id);
    if (!track) return { message: 'El track_id indicado no existe' };
    if (track.artist_id === review.reviewer_id) {
        return { message: 'El artista no puede reseñar su propio track' };
    }
    return null;
};

export const getAll = async (req, res) => {
    const reviews = await getAllReviews();
    // El filtro devuelve [] cuando el track existe pero todavía no tiene reviews.
    const filteredReviews = req.query.trackId
        ? reviews.filter((review) => review.track_id === req.query.trackId)
        : reviews;
    return res.status(200).json({ status: 'ok', data: filteredReviews });
};

export const getById = async (req, res) => {
    const review = await getReviewById(req.params.id);
    if (!review) return res.status(404).json({ status: 'error', message: 'Review no encontrada' });
    return res.status(200).json({ status: 'ok', data: review });
};

export const create = async (req, res) => {
    const validationError = await validateReview(req.body);
    if (validationError) {
        const statusCode = validationError.message.includes('no existe') ? 404 : 400;
        return res.status(statusCode).json({ status: 'error', message: validationError.message });
    }
    const review = await createReview(req.body);
    return res.status(201).json({ status: 'ok', data: review });
};

export const update = async (req, res) => {
    const currentReview = await getReviewById(req.params.id);
    if (!currentReview) return res.status(404).json({ status: 'error', message: 'Review no encontrada' });
    const validationError = await validateReview({ ...currentReview, ...req.body });
    if (validationError) {
        const statusCode = validationError.message.includes('no existe') ? 404 : 400;
        return res.status(statusCode).json({ status: 'error', message: validationError.message });
    }
    const review = await updateReview(req.params.id, req.body);
    return res.status(200).json({ status: 'ok', data: review });
};

export const remove = async (req, res) => {
    const review = await removeReview(req.params.id);
    if (!review) return res.status(404).json({ status: 'error', message: 'Review no encontrada' });
    return res.status(200).json({ status: 'ok', data: review });
};
