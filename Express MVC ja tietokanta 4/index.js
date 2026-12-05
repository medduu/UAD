import express from 'express';
import mediaRouter from './src/routes/media-router.js';
import userRouter from './src/routes/user-router.js';
import likeRouter from './src/routes/like-router.js';
import commentRouter from './src/routes/comment-router.js';

const hostname = '127.0.0.1';
const port = 3000;
const app = express();

// parse JSON request bodies
app.use(express.json());

// uploaded files
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.send('<p>Tervetuloa esimerkkirajapintaan</p>');
});

// bind base urls to routers
app.use('/api/media', mediaRouter);
app.use('/api/users', userRouter);
app.use('/api/likes', likeRouter);
app.use('/api/comments', commentRouter);

// unknown route -> 404 (same as notFound in the old http version)
app.use((req, res) => {
  res.status(404).json({message: 'Resource not found'});
});

// error handler (invalid JSON, multer errors)
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 400).json({message: err.message});
});

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});