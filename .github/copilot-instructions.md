# Copilot Instructions for Zproject

## Project Overview
This is a full-stack web application with a React frontend (`client/`) and an Express/Sequelize backend (`server/`). The app supports user registration, authentication, posting, liking, and commenting features. Data is stored in a MySQL database via Sequelize ORM.

## Architecture & Data Flow
- **Frontend (`client/`)**: Built with Create React App, using React Router for navigation and Axios for API calls. State management is mostly local, with some context for authentication (`src/helpers/AuthContext.js`).
- **Backend (`server/`)**: Express REST API with Sequelize models for `User`, `Post`, `Comment`, and `Like`. Authentication uses JWT tokens, validated by middleware (`middlewares/AuthMiddlewares.js`).
- **API Communication**: All client API requests target `http://localhost:3001/` endpoints. Authenticated routes require an `accessToken` header from localStorage.

## Key Workflows
- **Frontend**
  - Start: `npm start` in `client/` (runs on port 3000)
  - Build: `npm run build` in `client/`
  - Test: `npm test` in `client/`
  - Main pages: `Home.js`, `CreatePost.js`, `Login.js`, `Profile.js`, `Post.js`, `Registration.js`, `PageNotFound.js`
  - Auth context: Use `AuthContext` for login state. Store JWT in localStorage as `accessToken`.
  - API calls: Use Axios, always include `accessToken` for protected endpoints.
- **Backend**
  - Start: `npm start` in `server/` (uses nodemon, runs on port 3001)
  - Models: Defined in `server/models/`. Associations are set up for cascading deletes.
  - Routes: Defined in `server/routes/`. Each resource (Post, Comment, Like, User) has its own router.
  - Auth: JWT secret is hardcoded as `"secret"` (see `AuthMiddlewares.js`).
  - DB Sync: Sequelize syncs models on server start.

## Patterns & Conventions
- **React**: Use functional components and hooks. Form validation via Formik + Yup. Navigation via `useNavigate`.
- **API**: All requests use RESTful endpoints. Likes and comments are managed via separate endpoints and models.
- **Auth**: JWT-based, token stored in localStorage, sent as `accessToken` header.
- **Sequelize**: Models use `hasMany` for relationships. Deleting a user/post cascades to related likes/comments.
- **Error Handling**: API errors are returned as `{ error: ... }` JSON. Frontend displays alerts for errors.

## Integration Points
- **Material UI**: Used for icons and some UI elements (`@mui/icons-material`, `@mui/material`).
- **Formik/Yup**: Used for form handling and validation.
- **Testing**: Uses React Testing Library (see `client/package.json` dependencies).

## Examples
- **Like a post**: POST to `/like/like` with `{ PostId }` and `accessToken` header.
- **Create a post**: POST to `/posts` with `{ title, postText }` and `accessToken` header.
- **Get profile info**: GET `/auth/profile/:id` returns user info (excluding password).

## Tips for AI Agents
- Always check for `accessToken` in localStorage before making protected API calls.
- Update state immutably (e.g., with `map`, `filter`, spread operator).
- Use model associations for cascading deletes in Sequelize.
- Reference `client/src/pages/` for main UI flows and `server/routes/` for API logic.
- For new features, follow existing RESTful patterns and React hooks usage.

---
_If any section is unclear or missing, please provide feedback for further refinement._
