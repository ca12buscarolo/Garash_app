import axios from 'axios';

const API_URL = '/api/tracks';

export const getAll = async () => {
  const res = await axios.get(API_URL);
  return res.data.data;
};

export const getById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data.data;
};

export const create = async (track) => {
  const res = await axios.post(API_URL, track);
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
