import api from './api.js';

export const getAll = async () => {
  const res = await api.get('/tracks');
  return res.data.data;
};

export const getById = async (id) => {
  const res = await api.get(`/tracks/${id}`);
  return res.data.data;
};

export const create = async (track) => {
  const res = await api.post('/tracks', track);
  return res.data.data;
};

export const update = async (id, changes) => {
  const res = await api.patch(`/tracks/${id}`, changes);
  return res.data.data;
};

export const remove = async (id) => {
  const res = await api.delete(`/tracks/${id}`);
  return res.data.data;
};
