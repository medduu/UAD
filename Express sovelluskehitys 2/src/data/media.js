/**
 * Mock media items from the API reference.
 * @type {Array<object>}
 */
const mediaItems = [
  {
    media_id: 9632,
    filename: 'ffd8.jpg',
    filesize: 887574,
    title: 'Favorite drink',
    description: '',
    user_id: 1606,
    media_type: 'image/jpeg',
    created_at: '2023-10-16T19:00:09.000Z',
  },
  {
    media_id: 9626,
    filename: 'dbbd.jpg',
    filesize: 60703,
    title: 'Miika',
    description: 'My Photo',
    user_id: 3671,
    media_type: 'image/jpeg',
    created_at: '2023-10-13T12:14:26.000Z',
  },
  {
    media_id: 9625,
    filename: '2f9b.jpg',
    filesize: 30635,
    title: 'Aksux',
    description: 'friends',
    user_id: 260,
    media_type: 'image/jpeg',
    created_at: '2023-10-12T20:03:08.000Z',
  },
  {
    media_id: 9592,
    filename: 'f504.jpg',
    filesize: 48975,
    title: 'Desert',
    description: '',
    user_id: 3609,
    media_type: 'image/jpeg',
    created_at: '2023-10-12T06:59:05.000Z',
  },
  {
    media_id: 9590,
    filename: '60ac.jpg',
    filesize: 23829,
    title: 'Basement',
    description: 'Light setup in basement',
    user_id: 305,
    media_type: 'image/jpeg',
    created_at: '2023-10-12T06:56:41.000Z',
  },
];

/**
 * Gets all media items, optionally limited to the first N items.
 * @param {string|number} [limit] - maximum number of items to return
 * @returns {Array<object>} media items
 */
const getAllMediaItems = (limit) => {
  if (limit) {
    return mediaItems.slice(0, limit);
  }
  return mediaItems;
};

/**
 * Gets one media item by id.
 * @param {string|number} id - id of the media item
 * @returns {object|undefined} media item or undefined if not found
 */
const getMediaItemById = (id) => {
  const itemFound = mediaItems.find((item) => id == item.media_id);
  return itemFound;
};

/**
 * Adds a new media item to the mock data array.
 * @param {object} item - filename, title, description, user_id, media_type
 * @returns {object} the added media item
 */
const addMediaItem = (item) => {
  item.media_id = mediaItems[0].media_id + 1;
  item.filesize = item.filesize ?? 0;
  item.description = item.description ?? '';
  item.created_at = new Date().toISOString();
  mediaItems.unshift(item);
  return item;
};

/**
 * Modifies a media item in the mock data array.
 * @param {string|number} id - id of the media item
 * @param {object} modifiedItem - fields to change
 * @returns {object|boolean} updated item, or false if not found
 */
const modifyMediaItem = (id, modifiedItem) => {
  const itemIndex = mediaItems.findIndex((item) => id == item.media_id);
  if (itemIndex > -1) {
    mediaItems[itemIndex] = {...mediaItems[itemIndex], ...modifiedItem};
    return mediaItems[itemIndex];
  }
  return false;
};

/**
 * Deletes a media item from the mock data array.
 * @param {string|number} id - id of the media item
 * @returns {boolean} true if deleted, false if not found
 */
const deleteMediaItem = (id) => {
  const itemIndex = mediaItems.findIndex((item) => id == item.media_id);
  if (itemIndex > -1) {
    mediaItems.splice(itemIndex, 1);
    return true;
  }
  return false;
};

export {
  addMediaItem,
  getAllMediaItems,
  getMediaItemById,
  modifyMediaItem,
  deleteMediaItem,
};