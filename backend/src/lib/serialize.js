const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const formatTimestamp = (value) => (
  value == null ? null : value instanceof Date ? value.toISOString() : value
);

export const isValidUUID = (id) => typeof id === 'string' && uuidPattern.test(id);

export const formatDate = (value) => (
  value == null ? null : value.toISOString().slice(0, 10)
);

export const formatTime = (value) => (
  value == null ? null : value.toISOString().slice(11, 16)
);

export const toNumber = (value) => (
  value == null ? null : Number(value)
);

export const serializeProfile = (profile) => {
  if (profile == null) return null;
  return {
    id: profile.id,
    name: profile.name,
    birth_date: formatDate(profile.birth_date),
    zone: profile.zone,
    roles: profile.roles,
  };
};

export const serializeTrack = (track) => {
  if (track == null) return null;
  return {
    id: track.id,
    artist_id: track.artist_id,
    title: track.title,
    genre: track.genre,
    zone: track.zone,
    audio_url: track.audio_url,
    duration_sec: track.duration_sec,
    review_count: track.review_count,
    status: track.status,
    created_at: formatTimestamp(track.created_at),
  };
};

export const serializeReview = (review) => {
  if (review == null) return null;
  return {
    id: review.id,
    track_id: review.track_id,
    reviewer_id: review.reviewer_id,
    rating_normalized: review.rating_normalized,
    comment: review.comment,
    reviewer_zone: review.reviewer_zone,
    created_at: formatTimestamp(review.created_at),
  };
};
