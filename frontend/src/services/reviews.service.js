import api from './api.js';

export const getAll = async (trackId) => {
  const res = await api.get('/reviews', {
    params: trackId ? { trackId } : undefined,
  });
  return res.data.data;
};

export const getById = async (id) => {
  const res = await api.get(`/reviews/${id}`);
  return res.data.data;
};

export const create = async (review) => {
  const res = await api.post('/reviews', review);
  return res.data.data;
};

export const update = async (id, changes) => {
  const res = await api.patch(`/reviews/${id}`, changes);
  return res.data.data;
};

export const remove = async (id) => {
  const res = await api.delete(`/reviews/${id}`);
  return res.data.data;
};
