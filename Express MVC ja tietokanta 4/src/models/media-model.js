import promisePool from '../utils/database.js';

const fetchAllMediaItems = async (limit) => {
    try {
        let result;
        if (limit) {
            // query() instead of execute(): LIMIT ? fails with prepared statements in some MySQL versions
            result = await promisePool.query('SELECT * FROM MediaItems ORDER BY created_at DESC LIMIT ?', [limit]);
        } else {
            result = await promisePool.execute('SELECT * FROM MediaItems ORDER BY created_at DESC');
        }
        const [rows] = result;
        return rows;
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message, code: error.code};
    }
};

const findMediaItemById = async (id) => {
    try {
        const sql = 'SELECT * FROM MediaItems WHERE media_id = ?';
        const params = [id];
        const result = await promisePool.execute(sql, params);
        const [rows] = result;
        return rows[0];
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message, code: error.code};
    }
};

const addMediaItem = async (media) => {
    const {user_id, filename, size, mimetype, title, description} = media;
    const sql = 'INSERT INTO MediaItems (user_id, filename, filesize, media_type, title, description) VALUES (?, ?, ?, ?, ?, ?)';
    const params = [user_id, filename, size, mimetype, title, description ?? null];
    try {
        const [result] = await promisePool.execute(sql, params);
        return {media_id: result.insertId};
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message, code: error.code};
    }
};

const modifyMediaItem = async (id, modifiedItem) => {
    const {title, description} = modifiedItem;
    // COALESCE keeps the old value if the new one is null (= not sent)
    const sql = 'UPDATE MediaItems SET title = COALESCE(?, title), description = COALESCE(?, description) WHERE media_id = ?';
    const params = [title ?? null, description ?? null, id];
    try {
        const [result] = await promisePool.execute(sql, params);
        return {affectedRows: result.affectedRows};
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message, code: error.code};
    }
};

// Likes, comments, ratings and tags reference the media item (foreign keys),
// so they are deleted first, all in one transaction
const removeMediaItem = async (id) => {
    const connection = await promisePool.getConnection();
    try {
        await connection.beginTransaction();
        await connection.execute('DELETE FROM Likes WHERE media_id = ?', [id]);
        await connection.execute('DELETE FROM Comments WHERE media_id = ?', [id]);
        await connection.execute('DELETE FROM Ratings WHERE media_id = ?', [id]);
        await connection.execute('DELETE FROM MediaItemTags WHERE media_id = ?', [id]);
        const [result] = await connection.execute('DELETE FROM MediaItems WHERE media_id = ?', [id]);
        await connection.commit();
        return {affectedRows: result.affectedRows};
    } catch (error) {
        await connection.rollback();
        console.error('error', error.message);
        return {error: error.message, code: error.code};
    } finally {
        connection.release();
    }
};

export {
    fetchAllMediaItems,
    findMediaItemById,
    addMediaItem,
    modifyMediaItem,
    removeMediaItem,
};