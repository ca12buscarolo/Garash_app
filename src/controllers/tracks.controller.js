import {
    createTrack,
    getAllTracks,
    getTrackById,
    removeTrack,
    updateTrack,
} from '../models/tracks.model.js';

const requiredFields = ['title', 'genre', 'zone', 'audio_url', 'duration_sec'];
const validStatuses = ['pending', 'approved', 'rejected'];

const validateTrack = (track) => {
    if (!track || typeof track !== 'object' || Array.isArray(track)) {
        return 'El cuerpo debe ser un objeto JSON';
    }
    if (requiredFields.some((field) => track[field] === undefined || track[field] === null || track[field] === '')) {
        return 'title, genre, zone, audio_url y duration_sec son obligatorios';
    }
    if (!Number.isFinite(Number(track.duration_sec)) || Number(track.duration_sec) <= 0) {
        return 'duration_sec debe ser un número mayor a 0';
    }
    if (track.status !== undefined && !validStatuses.includes(track.status)) {
        return 'status debe ser pending, approved o rejected';
    }
    return null;
};

export const getAll = async (req, res) => {
    const tracks = await getAllTracks(req.user.id);
    return res.status(200).json({ status: 'ok', data: tracks });
};

export const getById = async (req, res) => {
    const track = await getTrackById(req.params.id, req.user.id);
    if (!track) return res.status(404).json({ status: 'error', message: 'Track no encontrado' });
    return res.status(200).json({ status: 'ok', data: track });
};

export const create = async (req, res) => {
    const validationError = validateTrack(req.body);
    if (validationError) return res.status(400).json({ status: 'error', message: validationError });
    const track = await createTrack(req.body, req.user.id);
    return res.status(201).json({ status: 'ok', data: track });
};

export const update = async (req, res) => {
    const currentTrack = await getTrackById(req.params.id, req.user.id);
    if (!currentTrack) return res.status(404).json({ status: 'error', message: 'Track no encontrado' });
    const validationError = validateTrack({ ...currentTrack, ...req.body, artist_id: req.user.id });
    if (validationError) return res.status(400).json({ status: 'error', message: validationError });
    const track = await updateTrack(req.params.id, req.body, req.user.id);
    return res.status(200).json({ status: 'ok', data: track });
};

export const remove = async (req, res) => {
    const track = await removeTrack(req.params.id, req.user.id);
    if (!track) return res.status(404).json({ status: 'error', message: 'Track no encontrado' });
    return res.status(200).json({ status: 'ok', data: track });
};
