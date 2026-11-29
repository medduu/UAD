DROP DATABASE IF EXISTS MediaSharingApp;
CREATE DATABASE MediaSharingApp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE MediaSharingApp;

CREATE TABLE UserLevels (
  level_id   INT AUTO_INCREMENT PRIMARY KEY,
  level_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Users (
  user_id       INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(50)  NOT NULL UNIQUE,
  password      VARCHAR(255) NOT NULL,           -- store a hash, never plain text
  email         VARCHAR(100) NOT NULL UNIQUE,
  user_level_id INT NOT NULL DEFAULT 3,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_level_id) REFERENCES UserLevels(level_id)
);

CREATE TABLE MediaItems (
  media_id    INT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  filename    VARCHAR(255) NOT NULL,
  filesize    INT NOT NULL,                      -- bytes
  media_type  VARCHAR(100) NOT NULL,             -- e.g. image/jpeg
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

CREATE TABLE Comments (
  comment_id   INT AUTO_INCREMENT PRIMARY KEY,
  media_id     INT NOT NULL,
  user_id      INT NOT NULL,
  comment_text TEXT NOT NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (media_id) REFERENCES MediaItems(media_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id)  REFERENCES Users(user_id)       ON DELETE CASCADE
);

CREATE TABLE Likes (
  like_id    INT AUTO_INCREMENT PRIMARY KEY,
  media_id   INT NOT NULL,
  user_id    INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (media_id, user_id),                    -- one like per user per item
  FOREIGN KEY (media_id) REFERENCES MediaItems(media_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id)  REFERENCES Users(user_id)       ON DELETE CASCADE
);

CREATE TABLE Ratings (
  rating_id    INT AUTO_INCREMENT PRIMARY KEY,
  media_id     INT NOT NULL,
  user_id      INT NOT NULL,
  rating_value TINYINT NOT NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (media_id, user_id),                    -- one rating per user per item
  CONSTRAINT chk_rating CHECK (rating_value BETWEEN 1 AND 5),
  FOREIGN KEY (media_id) REFERENCES MediaItems(media_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id)  REFERENCES Users(user_id)       ON DELETE CASCADE
);

CREATE TABLE Tags (
  tag_id   INT AUTO_INCREMENT PRIMARY KEY,
  tag_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE MediaItemTags (
  media_id INT NOT NULL,
  tag_id   INT NOT NULL,
  PRIMARY KEY (media_id, tag_id),
  FOREIGN KEY (media_id) REFERENCES MediaItems(media_id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id)   REFERENCES Tags(tag_id)         ON DELETE CASCADE
);

-- ---------- new tables ----------
CREATE TABLE Albums (
  album_id    INT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  album_name  VARCHAR(100) NOT NULL,
  description VARCHAR(500),
  is_public   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

CREATE TABLE AlbumMedia (
  album_id INT NOT NULL,
  media_id INT NOT NULL,
  added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (album_id, media_id),
  FOREIGN KEY (album_id) REFERENCES Albums(album_id)     ON DELETE CASCADE,
  FOREIGN KEY (media_id) REFERENCES MediaItems(media_id) ON DELETE CASCADE
);

CREATE TABLE Follows (
  follower_id INT NOT NULL,
  followed_id INT NOT NULL,
  followed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (follower_id, followed_id),
  FOREIGN KEY (follower_id) REFERENCES Users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (followed_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

CREATE TABLE Reports (
  report_id   INT AUTO_INCREMENT PRIMARY KEY,
  media_id    INT NOT NULL,
  reporter_id INT NOT NULL,
  reason      VARCHAR(255) NOT NULL,
  status      ENUM('open','reviewed','dismissed') NOT NULL DEFAULT 'open',
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (media_id)    REFERENCES MediaItems(media_id) ON DELETE CASCADE,
  FOREIGN KEY (reporter_id) REFERENCES Users(user_id)       ON DELETE CASCADE
);

-- =====================================================
-- 6. INSERT MOCK DATA
-- (ids are 1, 2, 3... because the tables are freshly created)
-- =====================================================
INSERT INTO UserLevels (level_name) VALUES ('Admin'), ('Moderator'), ('User');

INSERT INTO Users (username, password, email, user_level_id) VALUES
  ('anna_admin', '$2b$10$mockhash0000000000000000000001', 'anna@example.com',  1),
  ('mikko',      '$2b$10$mockhash0000000000000000000002', 'mikko@example.com', 3),
  ('liisa',      '$2b$10$mockhash0000000000000000000003', 'liisa@example.com', 3),
  ('jari_mod',   '$2b$10$mockhash0000000000000000000004', 'jari@example.com',  2),
  ('sofia',      '$2b$10$mockhash0000000000000000000005', 'sofia@example.com', 3),
  ('newbie',     '$2b$10$mockhash0000000000000000000006', 'newbie@example.com',3);

INSERT INTO MediaItems (user_id, filename, filesize, media_type, title, description) VALUES
  (2, 'sunset_helsinki.jpg', 2048000,  'image/jpeg', 'Sunset in Helsinki', 'Evening light over the harbour'),
  (2, 'skate_trick.mp4',     15360000, 'video/mp4',  'Kickflip practice',  'First clean kickflip!'),
  (3, 'cat_nap.jpg',         1024000,  'image/jpeg', 'Cat nap',            'My cat sleeping in a sunbeam'),
  (3, 'lofi_beat.mp3',       4096000,  'audio/mpeg', 'Lo-fi beat #3',      'Made with a cheap midi keyboard'),
  (5, 'forest_walk.mp4',     32768000, 'video/mp4',  'Forest walk',        'Walking trail in Nuuksio'),
  (5, 'forest_fog.jpg',      3072000,  'image/jpeg', 'Foggy forest',       'Early morning fog'),
  (1, 'welcome.jpg',         512000,   'image/jpeg', 'Welcome to the app', 'Official welcome picture'),
  (4, 'rules.jpg',           256000,   'image/jpeg', 'Community rules',    'Please be nice');

INSERT INTO Comments (media_id, user_id, comment_text) VALUES
  (1, 3, 'Beautiful colours!'),
  (1, 5, 'Where exactly was this taken?'),
  (1, 2, 'Thanks! Near Kaivopuisto.'),
  (2, 3, 'Nice one, keep practising!'),
  (3, 2, 'So cute :)'),
  (4, 5, 'Love the vibe'),
  (5, 2, 'I need to go there'),
  (6, 3, 'Looks like a movie scene');

INSERT INTO Likes (media_id, user_id) VALUES
  (1,3), (1,5), (1,4), (2,3), (2,5), (3,2),
  (3,5), (4,2), (5,2), (5,3), (6,2), (7,2);

INSERT INTO Ratings (media_id, user_id, rating_value) VALUES
  (1,3,5), (1,5,4), (2,3,4), (3,2,5), (3,5,5), (4,5,3), (5,2,4), (6,2,5);

INSERT INTO Tags (tag_name) VALUES
  ('nature'), ('city'), ('music'), ('video'), ('pets'), ('skate');

INSERT INTO MediaItemTags (media_id, tag_id) VALUES
  (1,2), (1,1), (2,6), (2,4), (3,5), (4,3), (5,1), (5,4), (6,1), (7,2);

INSERT INTO Albums (user_id, album_name, description, is_public) VALUES
  (2, 'Helsinki days',   'Photos and clips around the city', TRUE),
  (5, 'Forest',          'Everything from the woods',        TRUE),
  (3, 'Private drafts',  'Not ready to share yet',           FALSE);

INSERT INTO AlbumMedia (album_id, media_id) VALUES
  (1,1), (1,2), (2,5), (2,6), (3,4);

INSERT INTO Follows (follower_id, followed_id) VALUES
  (3,2), (5,2), (2,3), (2,5), (3,5), (6,2);

INSERT INTO Reports (media_id, reporter_id, reason, status) VALUES
  (4, 6, 'Possible copyrighted music', 'open'),
  (2, 5, 'Wrong category',             'dismissed');

-- =====================================================
-- 7a. QUERIES (typical app screens)
-- =====================================================

-- Q1: Home feed – latest media with like, comment and rating info
SELECT m.media_id, m.title, m.media_type, u.username, m.created_at,
       (SELECT COUNT(*) FROM Likes l    WHERE l.media_id = m.media_id) AS likes,
       (SELECT COUNT(*) FROM Comments c WHERE c.media_id = m.media_id) AS comments,
       (SELECT ROUND(AVG(r.rating_value), 1) FROM Ratings r WHERE r.media_id = m.media_id) AS avg_rating
FROM MediaItems m
JOIN Users u ON u.user_id = m.user_id
ORDER BY m.created_at DESC, m.media_id DESC
LIMIT 10;

-- Q2: Search by tag
SELECT m.media_id, m.title, u.username
FROM MediaItems m
JOIN MediaItemTags mt ON mt.media_id = m.media_id
JOIN Tags t           ON t.tag_id = mt.tag_id
JOIN Users u          ON u.user_id = m.user_id
WHERE t.tag_name = 'nature';

-- Q3: Top 3 most liked items
SELECT m.media_id, m.title, COUNT(l.like_id) AS like_count
FROM MediaItems m
LEFT JOIN Likes l ON l.media_id = m.media_id
GROUP BY m.media_id, m.title
ORDER BY like_count DESC, m.media_id
LIMIT 3;

-- Q4: "Following" feed – media from users that liisa (user 3) follows
SELECT m.media_id, m.title, u.username, m.created_at
FROM Follows f
JOIN MediaItems m ON m.user_id = f.followed_id
JOIN Users u      ON u.user_id = m.user_id
WHERE f.follower_id = 3
ORDER BY m.created_at DESC, m.media_id DESC;

-- Q5: Comments of one media item (media 1), oldest first
SELECT c.comment_id, u.username, c.comment_text, c.created_at
FROM Comments c
JOIN Users u ON u.user_id = c.user_id
WHERE c.media_id = 1
ORDER BY c.created_at, c.comment_id;

-- Q6: Contents of a public album (album 1)
SELECT a.album_name, m.title, m.media_type, am.added_at
FROM Albums a
JOIN AlbumMedia am ON am.album_id = a.album_id
JOIN MediaItems m  ON m.media_id = am.media_id
WHERE a.album_id = 1 AND a.is_public = TRUE;

-- Q7: Storage used per user (admin view); users without uploads show 0
SELECT u.username, COUNT(m.media_id) AS uploads,
       COALESCE(SUM(m.filesize), 0) AS bytes_used
FROM Users u
LEFT JOIN MediaItems m ON m.user_id = u.user_id
GROUP BY u.user_id, u.username
ORDER BY bytes_used DESC;

-- Q8: Open reports for moderators
SELECT r.report_id, m.title, owner.username AS uploader,
       rep.username AS reported_by, r.reason, r.created_at
FROM Reports r
JOIN MediaItems m ON m.media_id = r.media_id
JOIN Users owner  ON owner.user_id = m.user_id
JOIN Users rep    ON rep.user_id = r.reporter_id
WHERE r.status = 'open';

-- Q9: Users who have never uploaded anything
SELECT u.user_id, u.username
FROM Users u
LEFT JOIN MediaItems m ON m.user_id = u.user_id
WHERE m.media_id IS NULL;

-- =====================================================
-- 7b. UPDATES
-- =====================================================

-- U1: Owner edits own media (AND user_id prevents editing others' items)
UPDATE MediaItems
SET title = 'Helsinki sunset (edited)', description = 'Evening light over the harbour, taken at 20:15'
WHERE media_id = 1 AND user_id = 2;

-- U2: Admin promotes a user to moderator
UPDATE Users SET user_level_id = 2 WHERE username = 'sofia';

-- U3: Rate an item, or change an existing rating (insert or update)
INSERT INTO Ratings (media_id, user_id, rating_value)
VALUES (1, 3, 3)
ON DUPLICATE KEY UPDATE rating_value = VALUES(rating_value);

-- U4: Moderator marks a report as handled
UPDATE Reports SET status = 'reviewed' WHERE report_id = 1;

-- U5: Make an album private
UPDATE Albums SET is_public = FALSE WHERE album_id = 2;

-- =====================================================
-- 7c. DELETES
-- =====================================================

-- D1: Unlike
DELETE FROM Likes WHERE media_id = 1 AND user_id = 4;

-- D2: User deletes own comment
DELETE FROM Comments WHERE comment_id = 2 AND user_id = 5;

-- D3: Unfollow
DELETE FROM Follows WHERE follower_id = 6 AND followed_id = 2;

-- D4: Delete a media item – comments, likes, ratings, tags, album links and
--     reports of that item are removed automatically (ON DELETE CASCADE)
DELETE FROM MediaItems WHERE media_id = 4;

-- D5: Clean up tags that no media item uses any more
DELETE FROM Tags
WHERE tag_id NOT IN (SELECT tag_id FROM MediaItemTags);

-- D6: Delete a user account – all their media, comments, likes etc. go too
DELETE FROM Users WHERE username = 'newbie';

-- Check the result
SELECT 'Users' AS tbl, COUNT(*) AS n FROM Users
UNION ALL SELECT 'MediaItems', COUNT(*) FROM MediaItems
UNION ALL SELECT 'Comments',   COUNT(*) FROM Comments
UNION ALL SELECT 'Likes',      COUNT(*) FROM Likes;