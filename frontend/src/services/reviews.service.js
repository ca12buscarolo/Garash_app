import axios from 'axios';

const API_URL = '/api/reviews';

export const getAll = async (trackId) => {
  const res = await axios.get(API_URL, {
    params: trackId ? { trackId } : undefined,
  });
  return res.data.data;
};

export const getById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data.data;
};

export const create = async (review) => {
  const res = await axios.post(API_URL, review);
  return res.data.data;
};

export const update = async (id, changes) => {
  const res = await axios.patch(`${API_URL}/${id}`, changes);
  return res.data.data;
};

export const remove = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data.data;
};
