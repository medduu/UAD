import express from 'express';
import multer from 'multer';
import path from 'path';
import crypto from 'crypto';
import {
  getMedia,
  getMediaById,
  postMedia,
  putMedia,
  deleteMedia,
} from '../controllers/media-controller.js';

// DiskStorage: random filename + original extension
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const name = crypto.randomBytes(8).toString('hex');
    cb(null, name + path.extname(file.originalname).toLowerCase());
  },
});
const upload = multer({storage});

const mediaRouter = express.Router();

mediaRouter.route('/').get(getMedia).post(upload.single('file'), postMedia);

mediaRouter.route('/:id').get(getMediaById).put(putMedia).delete(deleteMedia);

export default mediaRouter;