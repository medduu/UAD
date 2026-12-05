import promisePool from '../utils/database.js';

const fetchCommentsByMediaId = async (mediaId) => {
  try {
    const [rows] = await promisePool.execute(
      `SELECT c.comment_id, c.user_id, u.username, c.comment_text, c.created_at
       FROM Comments c JOIN Users u ON u.user_id = c.user_id
       WHERE c.media_id = ? ORDER BY c.created_at ASC`,
      [mediaId],
    );
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const addComment = async (mediaId, userId, text) => {
  try {
    const [result] = await promisePool.execute(
      'INSERT INTO Comments (media_id, user_id, comment_text) VALUES (?, ?, ?)',
      [mediaId, userId, text],
    );
    return {comment_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const modifyComment = async (id, text) => {
  try {
    const [result] = await promisePool.execute(
      'UPDATE Comments SET comment_text = ? WHERE comment_id = ?',
      [text, id],
    );
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const removeComment = async (id) => {
  try {
    const [result] = await promisePool.execute(
      'DELETE FROM Comments WHERE comment_id = ?',
      [id],
    );
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

export {fetchCommentsByMediaId, addComment, modifyComment, removeComment};