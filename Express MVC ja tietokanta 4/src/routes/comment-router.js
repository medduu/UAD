import express from 'express';
import {
  getCommentsByMediaId,
  postComment,
  putComment,
  deleteComment,
} from '../controllers/comment-controller.js';

const commentRouter = express.Router();

commentRouter.post('/', postComment);
commentRouter.get('/media/:id', getCommentsByMediaId);
commentRouter.route('/:id').put(putComment).delete(deleteComment);

export default commentRouter;