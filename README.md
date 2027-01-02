# MyManager

A full-stack task and project management web application with a React frontend and a Node.js/Express backend backed by MongoDB.

**[Deployed application](https://manager-prakhar.vercel.app)**

## Architecture

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Frontend | React 19, Vite, Tailwind CSS, Ant Design | User interface, navigation and task-management workflows |
| API | Node.js, Express 5 | User and task routes, controllers and middleware |
| Persistence | MongoDB, Mongoose | Application data models and database access |
| Authentication dependencies | bcrypt, JSON Web Token, cookie-parser | Password hashing, token and cookie handling |

The frontend uses Axios for HTTP requests. The backend separates routing, business logic, middleware and data models, enabling the interface and API to evolve independently.

## Repository layout

~~~text
MyManager/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── index.js
│   └── package.json
└── frontend/
    ├── src/
    ├── public/
    ├── vite.config.js
    ├── vercel.json
    └── package.json
~~~

## Local development

Prerequisites: Node.js and npm, access to a MongoDB instance, and local environment configuration for the API.

~~~bash
git clone https://github.com/CosmicGalactus/MyManager.git
cd MyManager/backend
npm ci
~~~

Before starting the backend, configure the environment variables expected by the source (database connection, authentication and email configuration as applicable). Do not commit credentials or tokens.

~~~bash
npm run dev
~~~

In a separate terminal, from the repository root:

~~~bash
cd frontend
npm ci
npm run dev
~~~

Use the URL printed by Vite. Set `VITE_API_URL` in `frontend/.env.local` to the backend base URL including `/api/v1`. The landing page list resets on navigation unless you enable local saving. Saved items are visible to anyone using the same browser profile. Disable saving to remove the stored copy. For a frontend production build, run npm run build in frontend/.

## Code entry points

- [Backend user routes](backend/src/routes/user.routes.js)
- [Backend task routes](backend/src/routes/task.routes.js)
- [Express application](backend/src/app.js)
- [Frontend source](frontend/src)

## Notes

The linked deployment is hosted on Vercel. Local configuration and end-to-end runtime behavior should be verified before deploying your own instance.

## Account service availability

The Node server starts before the initial MongoDB connection. `GET /health` checks the process. `GET /api/v1/ready` checks storage readiness. The API responds with 503 while disconnected and retries initial connection with a delay capped at 60 seconds. The browser list remains independent of the account database.

Run `node --test recovery.test.js` from backend to check startup retries and the disconnected response. The tests use no production database or email service.
