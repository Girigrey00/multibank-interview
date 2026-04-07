# Real-Time Trading Dashboard

## Overview
This is a full-stack real-time trading dashboard built with React, TypeScript, Node.js, Express, and WebSockets.
It simulates a market data feed and streams real-time price updates to the frontend.

## Features
- **Backend Service**: Node.js/Express microservice that simulates market data and streams it via WebSockets.
- **Frontend Dashboard**: React application displaying live ticker prices and interactive charts using Recharts.
- **Real-time Updates**: WebSocket connection for low-latency price updates.
- **Historical Data**: REST API for fetching historical price data.
- **Alerts**: Basic alerting system for price thresholds (mocked).
- **Authentication**: Mocked user authentication state.

## Architecture
- **Frontend**: React 19, Vite, Tailwind CSS, Recharts, Lucide React.
- **Backend**: Node.js, Express, `ws` for WebSockets.
- **Communication**: REST for initial data load, WebSockets for real-time streaming.

## Running the Application
The application is designed to run in a containerized environment or locally using Node.js.
- Development: `npm run dev`
- Production Build: `npm run build`
- Production Start: `npm start`

## Assumptions & Trade-offs
- Market data is simulated using random walks to mimic realistic price movements.
- Historical data is generated on the fly and cached in memory for simplicity.
- Authentication is mocked on the frontend for demonstration purposes.
- In a real-world scenario, a message broker (like Kafka or Redis Pub/Sub) would be used to distribute WebSocket messages across multiple backend instances.
