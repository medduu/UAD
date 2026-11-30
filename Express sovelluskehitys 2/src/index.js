import express from 'express';
import {
  addMediaItem,
  deleteMediaItem,
  getAllMediaItems,
  getMediaItemById,
  modifyMediaItem,
} from './data/media.js';
import {
  addUser,
  deleteUser,
  getAllUsers,
  getUserById,
  modifyUser,
} from './data/users.js';

const hostname = '127.0.0.1';
const app = express();
const port = 3000;

app.set('view engine', 'pug');
app.set('views', 'src/views');

// read request bodies in JSON format
app.use(express.json());

// serve media files at /media/filename
app.use('/media', express.static('media'));

/**
 * Endpoint documentation shown on the landing page.
 * @type {Array<{method: string, path: string, description: string}>}
 */
const endpoints = [
  {method: 'GET', path: '/api/media', description: 'Get all media items'},
  {method: 'GET', path: '/api/media/:id', description: 'Get one media item'},
  {method: 'POST', path: '/api/media', description: 'Add a media item'},
  {method: 'PUT', path: '/api/media/:id', description: 'Modify a media item'},
  {method: 'DELETE', path: '/api/media/:id', description: 'Delete a media item'},
  {method: 'GET', path: '/api/user', description: 'Get all users'},
  {method: 'GET', path: '/api/user/:id', description: 'Get one user'},
  {method: 'POST', path: '/api/user', description: 'Add a user'},
  {method: 'PUT', path: '/api/user/:id', description: 'Modify a user'},
  {method: 'DELETE', path: '/api/user/:id', description: 'Delete a user'},
  {method: 'GET', path: '/media/:filename', description: 'Static media file'},
];

/**
 * Landing page rendered with the Pug template engine.
 * GET /
 * @param {express.Request} req - request
 * @param {express.Response} res - response (HTML page)
 */
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Media sharing REST API',
    message: 'Version 0.0.1. Available endpoints:',
    endpoints,
  });
});

/**
 * API root, returns the endpoint list as JSON.
 * GET /api
 * @param {express.Request} req - request
 * @param {express.Response} res - response (JSON)
 */
app.get('/api', (req, res) => {
  res.json({message: 'Media sharing REST API v0.0.1', endpoints});
});

// ---------- Media resource routes (/api/media) ----------

/**
 * Get all media items. Optional query parameter: limit.
 * GET /api/media
 * @param {express.Request} req - request
 * @param {express.Response} res - response, 200 with an array of media items
 */
app.get('/api/media', (req, res) => {
  const items = getAllMediaItems(req.query.limit);
  res.json(items);
});

/**
 * Get one media item by id.
 * GET /api/media/:id
 * @param {express.Request} req - request, id in req.params.id
 * @param {express.Response} res - response, 200 with the item or 404
 */
app.get('/api/media/:id', (req, res) => {
  const mediaItem = getMediaItemById(req.params.id);
  if (mediaItem) {
    res.json(mediaItem);
  } else {
    res.status(404).json({error: 404, message: 'Not found'});
  }
});

/**
 * Add a new media item. File upload is not supported yet.
 * POST /api/media
 * @param {express.Request} req - request, JSON body with the item data
 * @param {express.Response} res - response, 201 with the new item or 400
 */
app.post('/api/media', (req, res) => {
  const {filename, title, user_id, media_type} = req.body ?? {};
  if (!filename || !title || user_id === undefined || !media_type) {
    return res.status(400).json({
      error: 400,
      message: 'Required fields: filename, title, user_id, media_type',
    });
  }
  const newItem = addMediaItem(req.body);
  res.status(201).json({message: 'New media item added.', item: newItem});
});

/**
 * Modify a media item (title and description).
 * PUT /api/media/:id
 * @param {express.Request} req - request, id in params and changes in body
 * @param {express.Response} res - response, 200 with the updated item or 404
 */
app.put('/api/media/:id', (req, res) => {
  const updatedItem = modifyMediaItem(req.params.id, req.body ?? {});
  if (!updatedItem) {
    return res.status(404).json({error: 404, message: 'Item not found!'});
  }
  res.json({message: 'Media updated!', updatedItem});
});

/**
 * Delete a media item.
 * DELETE /api/media/:id
 * @param {express.Request} req - request, id in req.params.id
 * @param {express.Response} res - response, 200 when deleted or 404
 */
app.delete('/api/media/:id', (req, res) => {
  const success = deleteMediaItem(req.params.id);
  if (!success) {
    return res.status(404).json({error: 404, message: 'Item not found!'});
  }
  res.json({message: 'Media deleted!'});
});

// ---------- User resource routes (/api/user) ----------

/**
 * Get all users.
 * GET /api/user
 * @param {express.Request} req - request
 * @param {express.Response} res - response, 200 with an array of users
 */
app.get('/api/user', (req, res) => {
  res.json(getAllUsers());
});

/**
 * Get one user by id.
 * GET /api/user/:id
 * @param {express.Request} req - request, id in req.params.id
 * @param {express.Response} res - response, 200 with the user or 404
 */
app.get('/api/user/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({error: 404, message: 'User not found'});
  }
});

/**
 * Add a new user.
 * POST /api/user
 * @param {express.Request} req - request, JSON body with username, password, email
 * @param {express.Response} res - response, 201 with the new user or 400
 */
app.post('/api/user', (req, res) => {
  const {username, password, email} = req.body ?? {};
  if (!username || !password || !email) {
    return res.status(400).json({
      error: 400,
      message: 'Required fields: username, password, email',
    });
  }
  const newUser = addUser(req.body);
  res.status(201).json({message: 'New user added.', user: newUser});
});

/**
 * Modify a user (username, password, email).
 * PUT /api/user/:id
 * @param {express.Request} req - request, id in params and changes in body
 * @param {express.Response} res - response, 200 with the updated user or 404
 */
app.put('/api/user/:id', (req, res) => {
  const updatedUser = modifyUser(req.params.id, req.body ?? {});
  if (!updatedUser) {
    return res.status(404).json({error: 404, message: 'User not found!'});
  }
  res.json({message: 'User updated!', user: updatedUser});
});

/**
 * Delete a user.
 * DELETE /api/user/:id
 * @param {express.Request} req - request, id in req.params.id
 * @param {express.Response} res - response, 200 when deleted or 404
 */
app.delete('/api/user/:id', (req, res) => {
  const success = deleteUser(req.params.id);
  if (!success) {
    return res.status(404).json({error: 404, message: 'User not found!'});
  }
  res.json({message: 'User deleted!'});
});

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});