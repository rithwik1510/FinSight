# Finsight - Personal Finance Tracker

A modern, high-performance, and privacy-focused personal finance application built with the MERN stack (MongoDB, Express, React, Node.js).

![Finsight Dashboard](https://via.placeholder.com/800x400?text=Finsight+Dashboard+Preview)

## Features

-   **Full Stack Architecture**: Built with React (Vite) frontend and Node.js/Express backend.
-   **Data Persistence**: Uses MongoDB for reliable data storage.
-   **Interactive Dashboard**: Real-time overview of net worth, income, and expenses.
-   **Financial Insights**: Visual spending trends and category breakdowns using Recharts.
-   **Transaction Management**: Add, view, and manage income/expense transactions.
-   **Premium UI/UX**: Glassmorphism design with smooth animations and hover effects.
-   **Theme Support**: Fully functional Dark and Light modes.
-   **Responsive Design**: Optimized for various screen sizes.

## Tech Stack

-   **Frontend**: React, Vite, Framer Motion, Recharts, Lucide React, Vanilla CSS (Variables & Glassmorphism).
-   **Backend**: Node.js, Express.js, Mongoose.
-   **Database**: MongoDB.

## Getting Started

### Prerequisites

-   Node.js (v14 or higher)
-   MongoDB (Local instance or Atlas URI)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/finsight.git
    cd finsight
    ```

2.  **Install Dependencies**
    ```bash
    # Install root dependencies (concurrently, etc.)
    npm install

    # Install server dependencies
    cd server
    npm install
    cd ..
    ```

3.  **Configuration**
    -   Create a `.env` file in the `server/` directory based on `.env.example`.
    -   Ensure your MongoDB instance is running.

    ```env
    # server/.env
    NODE_ENV=development
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/finsight
    ```

4.  **Run the Application**
    ```bash
    # Runs both frontend (Vite) and backend (Express) concurrently
    npm run dev
    ```

    -   Frontend: `http://localhost:5173`
    -   Backend: `http://localhost:5000`

## Project Structure

```
finsight/
├── server/                 # Backend Node.js/Express server
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   └── index.js            # Server entry point
├── src/                    # Frontend React application
│   ├── components/         # Reusable UI components
│   ├── context/            # Global state (FinanceContext)
│   ├── styles/             # Global and component CSS
│   └── App.jsx             # Main application component
└── package.json            # Root configuration
```

## License

MIT
