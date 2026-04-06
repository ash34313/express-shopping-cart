# Express Shopping Cart

This project converts a static shopping cart website into a dynamic ExpressJS application using cookies for state management.

## Project Structure
- `server.js`: The main entry point that configures the Express server and middleware.
- `public/`: Contains static assets (HTML, CSS, Client-side JS).
- `routes/cart.js`: Backend routes for managing cart data via cookies.

## Setup Instructions

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Installation
Navigate to the project folder and initialize the project to install dependencies:
`npm install express cookie-parser`

## Testing

### Start Server
- `node server.js`
- Visit http://localhost:3000 in browser.
- Open the Developer Console (F12) to monitor API calls and cookie storage as you add items to and clear the cart.