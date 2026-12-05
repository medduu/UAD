import {
  fetchLikesByMediaId,
  fetchLikesByUserId,
  addLike,
  removeLike,
} from '../models/like-model.js';
import {sendDbError} from '../utils/errors.js';

const getLikesByMediaId = async (req, res) => {
  const likes = await fetchLikesByMediaId(req.params.id);
  if (likes.error) return sendDbError(res, likes);
  res.json({media_id: Number(req.params.id), count: likes.length, likes});
};

const getLikesByUserId = async (req, res) => {
  const likes = await fetchLikesByUserId(req.params.id);
  if (likes.error) return sendDbError(res, likes);
  res.json({user_id: Number(req.params.id), count: likes.length, likes});
};

const postLike = async (req, res) => {
  const {media_id, user_id} = req.body;
  if (!media_id || !user_id) {
    return res.status(400).json({error: 'media_id and user_id are required'});
  }
  const result = await addLike(media_id, user_id);
  if (result.error) return sendDbError(res, result);
  res.status(201).json({message: 'Like added.', ...result});
};

const deleteLike = async (req, res) => {
  const result = await removeLike(req.params.id);
  if (result.error) return sendDbError(res, result);
  if (result.affectedRows === 0) return res.status(404).json({error: 'Like not found'});
  res.json({message: 'Like removed.'});
};

export {getLikesByMediaId, getLikesByUserId, postLike, deleteLike};