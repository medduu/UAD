import promisePool from '../utils/database.js';

// The password is never selected, so it is never sent to the client
const columns = 'user_id, username, email, user_level_id, created_at';

const fetchAllUsers = async () => {
  try {
    const [rows] = await promisePool.execute(`SELECT ${columns} FROM Users`);
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const findUserById = async (id) => {
  try {
    const [rows] = await promisePool.execute(
      `SELECT ${columns} FROM Users WHERE user_id = ?`,
      [id],
    );
    return rows[0];
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const addUser = async ({username, password, email, user_level_id}) => {
  const sql = `INSERT INTO Users (username, password, email, user_level_id)
               VALUES (?, ?, ?, ?)`;
  try {
    // default level 2 = 'User'
    const [result] = await promisePool.execute(sql, [
      username,
      password,
      email,
      user_level_id ?? 2,
    ]);
    return {user_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

const modifyUser = async (id, {username, password, email, user_level_id}) => {
  const sql = `UPDATE Users
               SET username = COALESCE(?, username),
                   password = COALESCE(?, password),
                   email = COALESCE(?, email),
                   user_level_id = COALESCE(?, user_level_id)
               WHERE user_id = ?`;
  try {
    const [result] = await promisePool.execute(sql, [
      username ?? null,
      password ?? null,
      email ?? null,
      user_level_id ?? null,
      id,
    ]);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  }
};

// Deletes the user and everything that references the user (in a transaction)
const removeUser = async (id) => {
  const connection = await promisePool.getConnection();
  try {
    await connection.beginTransaction();
    const ownMedia = '(SELECT media_id FROM MediaItems WHERE user_id = ?)';
    await connection.execute(`DELETE FROM Likes WHERE media_id IN ${ownMedia}`, [id]);
    await connection.execute(`DELETE FROM Comments WHERE media_id IN ${ownMedia}`, [id]);
    await connection.execute(`DELETE FROM Ratings WHERE media_id IN ${ownMedia}`, [id]);
    await connection.execute(`DELETE FROM MediaItemTags WHERE media_id IN ${ownMedia}`, [id]);
    await connection.execute('DELETE FROM MediaItems WHERE user_id = ?', [id]);
    await connection.execute('DELETE FROM Likes WHERE user_id = ?', [id]);
    await connection.execute('DELETE FROM Comments WHERE user_id = ?', [id]);
    await connection.execute('DELETE FROM Ratings WHERE user_id = ?', [id]);
    const [result] = await connection.execute('DELETE FROM Users WHERE user_id = ?', [id]);
    await connection.commit();
    return {affectedRows: result.affectedRows};
  } catch (e) {
    await connection.rollback();
    console.error('error', e.message);
    return {error: e.message, code: e.code};
  } finally {
    connection.release();
  }
};

export {fetchAllUsers, findUserById, addUser, modifyUser, removeUser};