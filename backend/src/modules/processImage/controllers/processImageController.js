const model = require('../models/processImageModel');
const db = require('../../../config/db');

async function getProfileGeotag(userId) {
  const result = await db.query(
    `SELECT latitude AS profile_latitude, longitude AS profile_longitude,
      COALESCE(NULLIF(profile_location, ''), NULLIF(concat_ws(', ', village_area, district, state), '')) AS profile_location
     FROM users WHERE user_id = $1 LIMIT 1;`,
    [userId],
  );
  return result.rows[0] || {};
}

function validCoordinatePair(latitude, longitude) {
  if (latitude === null || latitude === undefined || longitude === null || longitude === undefined) return null;
  const lat = Number(latitude);
  const lon = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return { profile_latitude: lat, profile_longitude: lon };
}

function resolveProcessGeotag(profile, submitted = {}) {
  const coordinates = validCoordinatePair(profile.profile_latitude, profile.profile_longitude)
    || validCoordinatePair(submitted.profile_latitude, submitted.profile_longitude);
  return {
    profile_latitude: coordinates?.profile_latitude ?? null,
    profile_longitude: coordinates?.profile_longitude ?? null,
    profile_location: profile.profile_location || submitted.profile_location || null,
  };
}

const resetVideoLock = (userId) =>
  db.query('UPDATE users SET video_locked = false WHERE user_id = $1', [userId]);

exports.create = async (req, res) => {
  try {
    if (
      req.body?.plantation_id === undefined ||
      !req.body?.stage ||
      !req.body?.process_name ||
      !req.body?.image_url
    ) {
      return res.status(400).json({
        error: 'plantation_id, stage, process_name, and image_url are required',
      });
    }

    const profileGeotag = await getProfileGeotag(req.user.user_id);
    const result = await model.createProcessImage({
      ...(req.body || {}),
      ...resolveProcessGeotag(profileGeotag, req.body || {}),
      user_id: req.user.user_id,
    });
    await resetVideoLock(req.user.user_id);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const filters = {
      user_id: req.user.user_id,
      plantation_id: req.query.plantation_id ? Number(req.query.plantation_id) : undefined,
      stage: req.query.stage,
      process_name: req.query.process_name,
    };

    const result = await model.listProcessImages(filters);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });

    const result = await model.getProcessImageById(id);
    const row = result.rows[0];
    if (!row) return res.status(404).json({ error: 'Process image not found' });
    if (row.user_id !== req.user.user_id) return res.status(404).json({ error: 'Process image not found' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });

    const existing = await model.getProcessImageById(id);
    const existingRow = existing.rows[0];
    if (!existingRow || existingRow.user_id !== req.user.user_id) {
      return res.status(404).json({ error: 'Process image not found' });
    }

    const profileGeotag = await getProfileGeotag(req.user.user_id);
    const result = await model.updateProcessImage(id, {
      ...(req.body || {}),
      ...resolveProcessGeotag(profileGeotag, req.body || {}),
    });
    const row = result.rows[0];
    if (!row) return res.status(404).json({ error: 'Process image not found' });
    await resetVideoLock(req.user.user_id);
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });

    const existing = await model.getProcessImageById(id);
    const existingRow = existing.rows[0];
    if (!existingRow || existingRow.user_id !== req.user.user_id) {
      return res.status(404).json({ error: 'Process image not found' });
    }

    const result = await model.deleteProcessImage(id);
    const row = result.rows[0];
    if (!row) return res.status(404).json({ error: 'Process image not found' });
    await resetVideoLock(req.user.user_id);
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
