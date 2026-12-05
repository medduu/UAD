import {
  fetchCommentsByMediaId,
  addComment,
  modifyComment,
  removeComment,
} from '../models/comment-model.js';
import {sendDbError} from '../utils/errors.js';

const getCommentsByMediaId = async (req, res) => {
  const comments = await fetchCommentsByMediaId(req.params.id);
  if (comments.error) return sendDbError(res, comments);
  res.json({media_id: Number(req.params.id), count: comments.length, comments});
};

const postComment = async (req, res) => {
  const {media_id, user_id, comment_text} = req.body;
  if (!media_id || !user_id || !comment_text?.trim()) {
    return res.status(400).json({error: 'media_id, user_id and comment_text are required'});
  }
  const result = await addComment(media_id, user_id, comment_text.trim());
  if (result.error) return sendDbError(res, result);
  res.status(201).json({message: 'Comment added.', ...result});
};

const putComment = async (req, res) => {
  const {comment_text} = req.body;
  if (!comment_text?.trim()) {
    return res.status(400).json({error: 'comment_text is required'});
  }
  const result = await modifyComment(req.params.id, comment_text.trim());
  if (result.error) return sendDbError(res, result);
  if (result.affectedRows === 0) return res.status(404).json({error: 'Comment not found'});
  res.json({message: 'Comment updated.'});
};

const deleteComment = async (req, res) => {
  const result = await removeComment(req.params.id);
  if (result.error) return sendDbError(res, result);
  if (result.affectedRows === 0) return res.status(404).json({error: 'Comment not found'});
  res.json({message: 'Comment deleted.'});
};

export {getCommentsByMediaId, postComment, putComment, deleteComment};