🌦️ Weather App

A simple weather app built with React and Material-UI that fetches live weather data from the OpenWeather API.

Users can search for any city worldwide and see details like temperature, humidity, and weather conditions, all displayed in a clean Material-UI card layout.

🚀 Features

Search weather by city name
Displays:

🌡️ Temperature (current, min, max)
🌥️ Weather description
💧 Humidity
🧾 Feels like temperature

Dynamic background image and icons depending on weather condition (hot, cold, rainy)

Error handling for invalid city names

🛠️ Tech Stack

-React (functional components + hooks)
-Material-UI (MUI) for UI components
-OpenWeather API for live weather data
-Unsplash images for dynamic backgrounds

📂 Project Structure

minor-project-react/
 ├── public/              # Static files
 ├── src/                 # Source code
 │   ├── assets/          # Images & assets
 │   ├── App.jsx          # Root component
 │   ├── App.css          # Global styles
 │   ├── index.css        # Base styles
 │   ├── main.jsx         # Entry point
 │   ├── WeatherApp.jsx   # Main weather container
 │   ├── SearchBox.jsx    # Search input & API fetch
 │   ├── SearchBox.css    # Styles for SearchBox
 │   ├── InfoBox.jsx      # Weather info card
 │   ├── InfoBox.css      # Styles for InfoBox
 ├── index.html           # HTML template
 ├── package.json         # Project metadata & deps
 ├── vite.config.js       # Vite configuration
 └── README.md            # Project docs


⚙️ Setup & Installation

Clone the repository

git clone https://github.com/PrachiPatel16-06/react-weather-app.git
cd react-weather-app


Install dependencies

npm install


Get your OpenWeather API key

Sign up at OpenWeather

Generate an API key

Add your API key
In SearchBox.jsx, replace:

const API_KEY = "your_api_key_here";


⚠️ For production, store your API key in an environment variable instead of hardcoding.

Run the app

npm run dev


Then open http://localhost:5173
 in your browser.