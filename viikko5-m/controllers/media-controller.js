import {
  fetchAllMediaItems,
  findMediaItemById,
  addMediaItem,
  modifyMediaItem,
  removeMediaItem,
} from '../models/media-model.js';

const getMedia = async (req, res) => {
  let limit;
  if (req.query.limit) {
    limit = Number(req.query.limit);
    if (!Number.isInteger(limit) || limit < 1) {
      return res.status(400).json({error: 'Invalid limit parameter'});
    }
  }
  const result = await fetchAllMediaItems(limit);
  if (result.error) {
    return res.status(500).json(result);
  }
  res.json(result);
};

const getMediaById = async (req, res) => {
  const media = await findMediaItemById(req.params.id);
  if (media?.error) {
    return res.status(500).json(media);
  }
  if (!media) {
    return res.sendStatus(404);
  }
  res.json(media);
};

const postMedia = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({error: 'File missing'});
  }
  const {filename, size, mimetype} = req.file;
  const {title, description, user_id} = req.body;
  if (!title || !user_id) {
    return res.status(400).json({error: 'title and user_id are required'});
  }
  const result = await addMediaItem({filename, size, mimetype, title, description, user_id});
  if (result.error) {
    return res.status(500).json(result);
  }
  res.status(201).json({message: 'New media item added.', ...result});
};

const putMedia = async (req, res) => {
  const {title, description} = req.body;
  if (title === undefined && description === undefined) {
    return res.status(400).json({error: 'Nothing to update'});
  }
  const result = await modifyMediaItem(req.params.id, {title, description});
  if (result.error) {
    return res.status(500).json(result);
  }
  if (result.affectedRows === 0) {
    return res.sendStatus(404);
  }
  res.json({message: 'Media item updated.'});
};

const deleteMedia = async (req, res) => {
  const result = await removeMediaItem(req.params.id);
  if (result.error) {
    return res.status(500).json(result);
  }
  if (result.affectedRows === 0) {
    return res.sendStatus(404);
  }
  res.json({message: 'Media item deleted.'});
};

export {getMedia, getMediaById, postMedia, putMedia, deleteMedia};