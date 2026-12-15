import {
    createReview,
    getAllReviews,
    getOwnedReviewById,
    getReviewById,
    removeReview,
    updateReview,
} from '../models/reviews.model.js';
import { getTrackForReview } from '../models/tracks.model.js';

const requiredFields = ['track_id', 'rating_normalized', 'reviewer_zone'];

const validateReview = async (review) => {
    if (!review || typeof review !== 'object' || Array.isArray(review)) {
        return { message: 'El cuerpo debe ser un objeto JSON' };
    }
    if (requiredFields.some((field) => review[field] === undefined || review[field] === null || review[field] === '')) {
        return { message: 'track_id, rating_normalized y reviewer_zone son obligatorios' };
    }
    const rating = Number(review.rating_normalized);
    if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
        return { message: 'rating_normalized debe ser un entero entre 1 y 10' };
    }
    // Verifica el padre antes de aceptar la relación y la regla de autoría.
    const track = await getTrackForReview(review.track_id);
    if (!track) return { message: 'El track_id indicado no existe' };
    if (track.artist_id === review.reviewer_id) {
        return { message: 'El artista no puede reseñar su propio track' };
    }
    return null;
};

export const getAll = async (req, res) => {
    const reviews = await getAllReviews(req.user.id);
    // El filtro devuelve [] cuando el track existe pero todavía no tiene reviews.
    const filteredReviews = req.query.trackId
        ? reviews.filter((review) => review.track_id === req.query.trackId)
        : reviews;
    return res.status(200).json({ status: 'ok', data: filteredReviews });
};

export const getById = async (req, res) => {
    const review = await getReviewById(req.params.id, req.user.id);
    if (!review) return res.status(404).json({ status: 'error', message: 'Review no encontrada' });
    return res.status(200).json({ status: 'ok', data: review });
};

export const create = async (req, res) => {
    const payload = { ...req.body, reviewer_id: req.user.id };
    const validationError = await validateReview(payload);
    if (validationError) {
        const statusCode = validationError.message.includes('no existe') ? 404 : 400;
        return res.status(statusCode).json({ status: 'error', message: validationError.message });
    }
    const review = await createReview(payload, req.user.id);
    return res.status(201).json({ status: 'ok', data: review });
};

export const update = async (req, res) => {
    const currentReview = await getOwnedReviewById(req.params.id, req.user.id);
    if (!currentReview) return res.status(404).json({ status: 'error', message: 'Review no encontrada' });
    const changes = { ...req.body, reviewer_id: req.user.id, track_id: currentReview.track_id };
    const validationError = await validateReview({ ...currentReview, ...changes });
    if (validationError) {
        const statusCode = validationError.message.includes('no existe') ? 404 : 400;
        return res.status(statusCode).json({ status: 'error', message: validationError.message });
    }
    const review = await updateReview(req.params.id, changes, req.user.id);
    return res.status(200).json({ status: 'ok', data: review });
};

export const remove = async (req, res) => {
    const review = await removeReview(req.params.id, req.user.id);
    if (!review) return res.status(404).json({ status: 'error', message: 'Review no encontrada' });
    return res.status(200).json({ status: 'ok', data: review });
};
