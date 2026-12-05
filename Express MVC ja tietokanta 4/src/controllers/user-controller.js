import {
  fetchAllUsers,
  findUserById,
  addUser,
  modifyUser,
  removeUser,
} from '../models/user-model.js';
import {sendDbError} from '../utils/errors.js';

const getUsers = async (req, res) => {
  const result = await fetchAllUsers();
  if (result.error) return sendDbError(res, result);
  res.json(result);
};

const getUserById = async (req, res) => {
  const user = await findUserById(req.params.id);
  if (user?.error) return sendDbError(res, user);
  if (!user) return res.status(404).json({error: 'User not found'});
  res.json(user);
};

const postUser = async (req, res) => {
  const {username, password, email, user_level_id} = req.body;
  if (!username || !password || !email) {
    return res.status(400).json({error: 'username, password and email are required'});
  }
  const result = await addUser({username, password, email, user_level_id});
  if (result.error) return sendDbError(res, result);
  res.status(201).json({message: 'New user added.', ...result});
};

const putUser = async (req, res) => {
  const {username, password, email, user_level_id} = req.body;
  if ([username, password, email, user_level_id].every((v) => v === undefined)) {
    return res.status(400).json({error: 'Nothing to update'});
  }
  const result = await modifyUser(req.params.id, {username, password, email, user_level_id});
  if (result.error) return sendDbError(res, result);
  if (result.affectedRows === 0) return res.status(404).json({error: 'User not found'});
  res.json({message: 'User updated.'});
};

const deleteUser = async (req, res) => {
  const result = await removeUser(req.params.id);
  if (result.error) return sendDbError(res, result);
  if (result.affectedRows === 0) return res.status(404).json({error: 'User not found'});
  res.json({message: 'User deleted.'});
};

export {getUsers, getUserById, postUser, putUser, deleteUser};