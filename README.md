# Places app with React, MUI, Express and MongoDB (learning project)

Personal learning project (Aug 2024) to practise building a full-stack (MERN) application.

- **Front end** (`front-end/`): React with MUI components (autocomplete and date picker).
- **Back end** (`back-end/`): a REST API in Node.js / Express that stores users and places in MongoDB Atlas.
  When a place is created, its address is converted to latitude and longitude with the Google Geocoding API.

## API

| Method | Path | Description |
|---|---|---|
| GET | `/api/place` | List all places |
| GET | `/api/place/:pid` | Get a place by ID |
| GET | `/api/place/user/:uid` | List places created by a user |
| POST | `/api/place` | Create a place (title, description, address, creator), with input validation |
| PATCH | `/api/place/:pid` | Update a place |
| DELETE | `/api/place/:pid` | Delete a place |
| GET | `/api/user` | List users |
| POST | `/api/user/signup` | Sign up (name, email, password), with input validation |
| POST | `/api/user/login` | Log in |
| DELETE | `/api/user/:uid` | Delete a user |

## Running the back end

```bash
cd back-end
cp .env.example .env   # then fill in your own values
npm install
npm start              # http://localhost:5001
```

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `GOOGLE_MAPS_API_KEY` | Google Geocoding API key |

Secrets are read from environment variables and are not stored in this repository.

## Tech

React, MUI, Node.js, Express, express-validator, MongoDB Atlas, Mongoose, Google Geocoding API
