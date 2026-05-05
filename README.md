# WanderWeather - Dynamic Travel & Weather Planner 🌍☁️

![WanderWeather Banner](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

WanderWeather is a modern, responsive single-page application (SPA) built to demonstrate robust frontend engineering practices. Rather than a simple weather fetcher, this application serves as a comprehensive travel planning dashboard. It seamlessly integrates RESTful APIs with persistent local state management to deliver a highly interactive user experience.

## 🚀 Technical Objectives & Architecture

This project was developed with a focus on clean code architecture and modern frontend development standards:

- **Asynchronous Data Handling:** Implementing robust asynchronous functions to fetch and parse data from external APIs (Open-Meteo Geocoding & Forecast APIs).
- **Advanced State Management:** Efficiently lifting and managing complex UI state across multiple React components using Hooks (`useState`, `useEffect`).
- **Data Persistence:** Utilizing the browser's `localStorage` API to ensure travel plans and user inputs are securely cached and persisted across sessions.
- **Dynamic Theming & UI:** Engineering a reactive CSS architecture where the entire application theme, color palette, and background gradients shift dynamically based on real-time API data payloads (e.g., weather conditions and time of day).

## ✨ Key Features

- **Real-Time Geocoding Search:** Debounced, auto-completing search bar that queries global city coordinates instantly.
- **Dynamic Glassmorphism UI:** Premium frosted-glass interfaces constructed entirely with Vanilla CSS—no heavy styling libraries required.
- **Contextual Theming:** The application background and UI accents transition smoothly depending on the weather of the searched location (Sunny, Rainy, Snowy, Night, etc.).
- **Location-Based Travel Planner:** A persistent To-Do list specifically tied to the currently selected city, allowing users to draft customized travel itineraries that save locally.

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Vanilla CSS (CSS Variables, Flexbox, CSS Grid, Keyframe Animations)
- **Icons:** Lucide React
- **APIs:** Open-Meteo (Weather & Geocoding)

## 💻 Running the Project Locally

To run this project on your local machine for development or testing:

1. Clone the repository:
   ```bash
   git clone https://github.com/davidson/wanderweather.git
   ```
2. Navigate into the directory:
   ```bash
   cd wanderweather
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
**Developed by Ramazan Çelik (Davidson)**
