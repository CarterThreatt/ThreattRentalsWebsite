// Where the website's server is. render.yaml names it threattrentals-api, which makes this address.
export const LIVE_API = 'https://threattrentals-api.onrender.com';

// On your computer, "npm start" uses http://localhost:3001 instead (set in .env.development).
// If the server ever gets another address, change LIVE_API above.
export const API_URL = process.env.REACT_APP_API_URL || LIVE_API;
