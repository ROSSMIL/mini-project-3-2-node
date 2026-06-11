# Advanced Financial Balance API

## Setup

1. Install dependencies: `npm install`
2. Create `.env` file with `MONGO_URI` and `PORT`.
3. Start server: `npm start`

## Endpoints

- **POST** `/api/set-balance` -> `{ "initialBalance": 5000 }`
- **POST** `/api/add-balance` -> `{ "userId": "ID", "amount": 1500 }`
- **POST** `/api/add-expense` -> `{ "userId": "ID", "amount": 500 }`
- **GET** `/api/balance?userId=ID`
