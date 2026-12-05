import promisePool from '../utils/database.js';

const fetchLikesByMediaId = async (mediaId) => {
  try {
    const [rows] = await promisePool.execute(
      `SELECT l.like_id, l.user_id, u.username, l.created_at
       FROM Likes l JOIN Users u ON u.user_id = l.user_id
       WHERE l.media_id = ? ORDER BY l.created_at DESC`,
      [mediaId],
    );
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const fetchLikesByUserId = async (userId) => {
  try {
    const [rows] = await promisePool.execute(
      `SELECT l.like_id, l.media_id, m.title, l.created_at
       FROM Likes l JOIN MediaItems m ON m.media_id = l.media_id
       WHERE l.user_id = ? ORDER BY l.created_at DESC`,
      [userId],
    );
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const addLike = async (mediaId, userId) => {
  try {
    // one user can like a media item only once
    const [existing] = await promisePool.execute(
      'SELECT like_id FROM Likes WHERE media_id = ? AND user_id = ?',
      [mediaId, userId],
    );
    if (existing.length > 0) {
      return {error: 'Already liked', code: 'ER_DUP_ENTRY'};
    }
    const [result] = await promisePool.execute(
      'INSERT INTO Likes (media_id, user_id) VALUES (?, ?)',
      [mediaId, userId],
    );
    return {like_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const removeLike = async (id) => {
  try {
    const [result] = await promisePool.execute('DELETE FROM Likes WHERE like_id = ?', [id]);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

export {fetchLikesByMediaId, fetchLikesByUserId, addLike, removeLike};