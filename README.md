# My-Youtube

A React learning project inspired by YouTube's web interface. The goal is to practise component architecture, routing, shared state, search performance and real-time UI patterns.

## Current progress

- Shared header, search input and sidebar layout.
- React Router routes for the home and video pages.
- Redux Toolkit state for sidebar visibility; opening the video page hides the sidebar.

The home feed and video playback are currently placeholders. Live YouTube API integration is not complete.

## Tech stack

React, React Router, Redux Toolkit, React Redux, Tailwind CSS and Create React App.

## Run locally

```bash
npm ci
npm start
```

Open http://localhost:3000. For a production build, run `npm run build`.

## Next learning milestones

1. Render a video feed from local mock data before connecting a live API.
2. Implement debounced search and a small LRU cache for suggestions.
3. Practise recursive rendering with nested comment or recommendation examples.
4. Build mock live chat first, then explore WebSockets and long polling with a Node.js backend.

This is a work in progress, not a production YouTube clone. Keep API credentials out of source control.
