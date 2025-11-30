# 🚀 Finsight - Personal Finance Tracker

<div align="center">

![Finsight Hero](docs/assets/hero_dark.png)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

**A modern, high-performance, and privacy-focused personal finance application built with the MERN stack.**

[Features](#-features) • [Screenshots](#-screenshots) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Contributing](#-contributing)

</div>

---

## 💡 About

**Finsight** is designed to be the ultimate personal finance companion. It combines a stunning, high-end user interface with powerful full-stack capabilities to help you track your net worth, manage transactions, and visualize your spending habits.

Built with a focus on **aesthetics** and **performance**, Finsight offers a premium experience with glassmorphism effects, smooth animations, and a responsive design that looks great on any device.

## ✨ Features

-   **🎨 Premium UI/UX**: A visually striking interface featuring glassmorphism, smooth transitions, and a polished design system.
-   **🌓 Dark & Light Mode**: Fully supported themes that adapt to your preference, ensuring a pristine look in any lighting.
-   **📊 Interactive Dashboard**: Real-time overview of your Total Net Worth, Income, and Expenses.
-   **📈 Financial Insights**: Visualize your spending trends and category breakdowns with beautiful, interactive charts.
-   **💸 Transaction Management**: Easily add, view, and manage your income and expense records.
-   **⚡ Full Stack Architecture**: Robust backend with Node.js/Express and reliable data persistence with MongoDB.
-   **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices.

## 📸 Screenshots

### 🌗 Theme Support
Experience Finsight in both Dark and Light modes.

| Dark Mode | Light Mode |
|:---:|:---:|
| ![Dark Mode](docs/assets/hero_dark.png) | ![Light Mode](docs/assets/hero_light.png) |

### 📊 Insights & Analytics
Deep dive into your financial data with interactive charts.

![Insights View](docs/assets/insights_dark.png)

### 📝 Seamless Interaction
Add transactions effortlessly with our intuitive input forms.

![Transaction Entry](docs/assets/modal_interaction.png)

## 🛠️ Tech Stack

### Frontend
-   **Framework**: [React](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
-   **Styling**: Vanilla CSS (CSS Variables, Flexbox/Grid, Glassmorphism)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Charts**: [Recharts](https://recharts.org/)
-   **HTTP Client**: [Axios](https://axios-http.com/)

### Backend
-   **Runtime**: [Node.js](https://nodejs.org/)
-   **Framework**: [Express.js](https://expressjs.com/)
-   **Database**: [MongoDB](https://www.mongodb.com/)
-   **ODM**: [Mongoose](https://mongoosejs.com/)

## 🚀 Getting Started

Follow these steps to get a local copy up and running.

### Prerequisites

-   **Node.js** (v16 or higher)
-   **MongoDB** (Local instance or Atlas connection string)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/finsight.git
    cd finsight
    ```

2.  **Install Dependencies**
    ```bash
    # Install root dependencies (for concurrent execution)
    npm install

    # Install server dependencies
    cd server
    npm install
    cd ..
    ```

3.  **Environment Setup**
    Create a `.env` file in the `server/` directory:
    ```env
    NODE_ENV=development
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/finsight
    ```

4.  **Run the Application**
    Start both the frontend and backend concurrently:
    ```bash
    npm run dev
    ```

    -   **Frontend**: `http://localhost:5173`
    -   **Backend**: `http://localhost:5000`

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
    Made with ❤️ by <a href="https://github.com/yourusername">Your Name</a>
</div>
