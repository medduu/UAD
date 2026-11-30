# Assignment 2 – Getting started with Express framework

Linkki GitHubiin: https://github.com/medduu/UAD/tree/database/Express%20sovelluskehitys%202


**Code (branch express):** 

## Description

A media sharing REST API built with Node.js, the Express framework and the Pug template engine. The data is mock data kept in memory, so changes reset when the server restarts.

## Features

- Landing page `GET /` rendered with Pug. The endpoint list is generated dynamically from an array.
- REST API for media items (`/api/media`) and users (`/api/user`) following the API reference
- Status codes: 200 (OK), 201 (created), 400 (bad request), 404 (not found)
- Static media files served from `/media`
- jsDoc comments in the code (extra)


## Running the project

```
npm install
npm run dev
```

The server runs at http://127.0.0.1:3000/

## Endpoints

| Method | Path | Description |

| GET | /api/media | Get all media items |
| GET | /api/media/:id | Get one media item |
| POST | /api/media | Add a media item |
| PUT | /api/media/:id | Modify a media item |
| DELETE | /api/media/:id | Delete a media item |
| GET | /api/user | Get all users |
| GET | /api/user/:id | Get one user |
| POST | /api/user | Add a user |
| PUT | /api/user/:id | Modify a user |
| DELETE | /api/user/:id | Delete a user |
| GET | /media/:filename | Static media file |

## Screenshots

### Server running
![Server running](images2/server.png)

### Landing page
![Landing page](images2/landing.png)

### GET /api/media
![GET all media](images2/get-media.png)

### GET /api/media/:id
![GET media by id](images2/get-media-id.png)

### GET /api/media/:id (not found, 404)
![Media not found](images2/media-404.png)

### POST /api/media (201)
![POST media](images2/post-media.png)

### POST /api/media (bad request, 400)
![POST media bad request](images2/post-media-400.png)

### PUT /api/media/:id
![PUT media](images2/put-media.png)

### DELETE /api/media/:id
![DELETE media](images2/delete-media.png)

### User endpoints
![GET users](images2/get-users.png)
![POST user](images2/post-user.png)

### Static media file
![Static media](images2/media-file.png)

## What I learned

I learned how to separate dynamic API content from static files and organize code into modules. I also learned about ES module imports and JSDoc comments. The most challenging part was fixing import errors and understanding how file paths and export names work.
