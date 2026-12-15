import { createRemoteJWKSet, jwtVerify } from 'jose';
import { prisma } from '../../backend/src/lib/prisma.js';
import { isValidUUID } from '../../backend/src/lib/serialize.js';

const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, '');
const developmentUserId = process.env.SEED_USER_ID || '00000000-0000-4000-8000-000000000001';
const validRoles = new Set(['artist', 'listener']);

if (process.env.NODE_ENV === 'production' && !supabaseUrl) {
  throw new Error('SUPABASE_URL is required in production.');
}

if (!supabaseUrl && process.env.NODE_ENV !== 'production' && !isValidUUID(developmentUserId)) {
  throw new Error('SEED_USER_ID must be a valid UUID when Supabase auth is disabled.');
}

const issuer = supabaseUrl ? `${supabaseUrl}/auth/v1` : null;
const jwks = issuer
  ? createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`))
  : null;
const tokenValidationErrorCodes = new Set([
  'ERR_JWS_INVALID',
  'ERR_JWS_SIGNATURE_VERIFICATION_FAILED',
  'ERR_JWT_CLAIM_VALIDATION_FAILED',
  'ERR_JWT_EXPIRED',
  'ERR_JWT_INVALID',
  'ERR_JWKS_NO_MATCHING_KEY',
]);

const sendAuthError = (res, status, message) => (
  res.status(status).json({ status: 'error', message })
);

const parseProfileMetadata = (payload) => {
  const metadata = payload.user_metadata;
  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) return null;

  const { name, birth_date: birthDate, zone, roles } = metadata;
  const parsedBirthDate = typeof birthDate === 'string'
    ? new Date(`${birthDate}T00:00:00.000Z`)
    : null;
  if (
    typeof name !== 'string'
    || !name.trim()
    || typeof birthDate !== 'string'
    || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)
    || Number.isNaN(parsedBirthDate?.getTime())
    || parsedBirthDate.toISOString().slice(0, 10) !== birthDate
    || typeof zone !== 'string'
    || !zone.trim()
    || !Array.isArray(roles)
    || roles.length === 0
    || roles.some((role) => !validRoles.has(role))
  ) {
    return null;
  }

  return {
    name: name.trim(),
    birth_date: parsedBirthDate,
    zone: zone.trim(),
    roles: [...new Set(roles)],
  };
};

const isTokenValidationError = (error) => tokenValidationErrorCodes.has(error?.code);

export const requireAuth = async (req, res, next) => {
  if (!jwks) {
    req.user = { id: developmentUserId };
    return next();
  }

  const match = /^Bearer\s+(.+)$/i.exec(req.get('authorization') || '');
  if (!match) return sendAuthError(res, 401, 'Se requiere un Bearer token válido.');

  let payload;
  try {
    ({ payload } = await jwtVerify(match[1], jwks, {
      issuer,
      audience: 'authenticated',
    }));
  } catch (error) {
    if (isTokenValidationError(error)) {
      return sendAuthError(res, 401, 'El token de autenticación no es válido.');
    }
    return next(error);
  }

  if (typeof payload.sub !== 'string' || !isValidUUID(payload.sub)) {
    return sendAuthError(res, 401, 'El token de autenticación no es válido.');
  }

  const profileData = parseProfileMetadata(payload);
  if (!profileData) {
    return sendAuthError(res, 422, 'El perfil debe incluir name, birth_date, zone y roles en user_metadata.');
  }

  try {
    await prisma.profile.upsert({
      where: { id: payload.sub },
      update: profileData,
      create: { id: payload.sub, ...profileData },
    });
  } catch (error) {
    return next(error);
  }

  req.user = { id: payload.sub };
  return next();
};
