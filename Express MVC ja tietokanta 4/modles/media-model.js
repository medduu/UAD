import promisePool from '../utils/database.js';

const fetchAllMediaItems = async (limit) => {
    try {
        let result;
        if (limit) {
            result = await promisePool.execute('SELECT * FROM media LIMIT ?', [String(limit)]);
        } else {
            result = await promisePool.execute('SELECT * FROM media');
        }
        const [rows] = result;
        return rows;
        } catch (error) {
        console.error('error', error.message);
        return {error: error.message};
    }
};

const findMediaItemById = async (id) => {
    try {
        const sql ='SELECT * FROM media WHERE id = ?';
        const params = [id];
        const result = await promisePool.execute(sql, params);
        const [rows] = result;
        return rows[0];
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message};
    }
};

const addMediaItem = async (media) => {
    if (!media.description) {
        return {error: 'Something missing'};
    }
    const {user_id, filename, size, mimetype, title, description} = media;
    const sql = 'INSERT INTO media (user_id, filename, size, mimetype, title, description) VALUES (?, ?, ?, ?, ?, ?)';
    const params = [user_id, filename, size, mimetype, title, description];
    try {
        const [result] = await promisePool.execute(sql, params);
        return {id: result.insertId};
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message};
    }
};

const modifyMediaItem = async (id, modifiedItem) => {
    const {title, description} = modifiedItem;
    // COALESCE keeps the old value if the new one is null (= not sent)
    const sql = 'UPDATE media SET title = COALESCE(?, title), description = COALESCE(?, description) WHERE id = ?';
    const params = [title ?? null, description ?? null, id];
    try {
        const [result] = await promisePool.execute(sql, params);
        return {affectedRows: result.affectedRows};
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message};
    }
};

const removeMediaItem = async (id) => {
    try {
        const [result] = await promisePool.execute('DELETE FROM media WHERE id = ?', [id]);
        return {affectedRows: result.affectedRows};
    } catch (error) {
        console.error('error', error.message);
        return {error: error.message};
    }
};

export {
    fetchAllMediaItems,
    findMediaItemById,
    addMediaItem,
    modifyMediaItem,
    removeMediaItem,
};