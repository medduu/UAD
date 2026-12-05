import express from 'express';
import {
  getLikesByMediaId,
  getLikesByUserId,
  postLike,
  deleteLike,
} from '../controllers/like-controller.js';

const likeRouter = express.Router();

likeRouter.post('/', postLike);
likeRouter.get('/media/:id', getLikesByMediaId);
likeRouter.get('/user/:id', getLikesByUserId);
likeRouter.delete('/:id', deleteLike);

export default likeRouter;