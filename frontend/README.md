# VidHub - Video Streaming Frontend

A YouTube-like video platform frontend built with React + Vite.

## Features

- **Authentication**: Register, Login, Logout with JWT (cookies)
- **Videos**: Browse, watch, upload, search
- **Comments**: Add and view comments on videos
- **Likes**: Like videos, view liked videos
- **Playlists**: Create playlists, add/remove videos, save videos to playlists
- **Subscriptions**: Subscribe/unsubscribe to channels
- **Channels**: View channel profile, stats, and videos
- **Watch History**: Track recently watched videos

## Setup

1. Start the backend server first (from project root):
   ```bash
   npm run dev
   ```

2. Install dependencies and run the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open http://localhost:5173

## Tech Stack

- React 19 + Vite 7
- React Router
- Axios (with credentials for cookies)
- CSS Modules
