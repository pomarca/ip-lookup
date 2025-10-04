# IP Lookup Web App

A full-stack web application that allows users to search for IP addresses and view geolocation details.

The project is divided into two parts:

- Backend (Express/Node.js) – Provides the API endpoints for IP lookup.
- Frontend (React) – Provides the user interface for searching, viewing results, and managing history.

## Features

- 🔑 Login (planned) using API authentication
- 🌍 Lookup geolocation info from an IP address
- 🧭 Detect and display the current user's geolocation
- 🕒 Search history saved locally with ability to reselect past lookups
- 🗑 Clear search history or reset to current location
- 🗺️ Map view (OpenLayers) with pin on IP location

## API Endpoints

1. Backend (Express/Node.js)
   - `GET /ipLookup/` : Fetch geolocation of the current user (based on IP).
   - `GET /ipLookup/:ip` : Lookup geolocation information for a given IP address.

## Setup

1. Setup Backend

   - Go to the folder:

     ```bash
     cd backend
     npm install
     ```

   - Create a .env file:

     ```env
     IPINFO_API_TOKEN=your_token_here
     ```

   - Run backend:

     ```bash
     npm start
     ```

2. Setup Fronend

   - Go to the folder:

     ```bash
     cd frontend
     npm install
     ```

   - Create a .env file:

     ```env
     VITE_BACKEND_API=http://localhost:5000/
     ```

   - Run backend:

     ```bash
     npm run dev
     ```

## Tech Stack

- Frontend: React (Vite), OpenLayers, LocalStorage
- Backend: Node.js, Express, Axios
- API Provider: ipinfo.io

## License

This project is licensed under the MIT License.
