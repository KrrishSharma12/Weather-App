# Weather App

A simple, responsive weather application that displays the current weather of a city. It can automatically detect your location or allow you to search for any city worldwide.

---

## Features

- Fetches weather data using **OpenWeatherMap API**.
- Detects the user's current location using the **Geolocation API**.
- Displays:
  - Weather icon
  - City and country
  - Temperature in Celsius
  - Weather description
- Responsive design for **desktop, tablets, and mobile devices**.
- Loading animation while fetching data.
- Handles errors for invalid city names.

---

## File Structure

weather-app/
│
├── index.html       # Main HTML file
├── style.css        # Styling for the app
├── app.js           # JavaScript logic for fetching weather and handling UI
├── loading.gif      # Loading animation
└── README.md        # Project documentation


---

## How It Works

1. On page load, the app uses **navigator.geolocation** to get the user's coordinates.
2. The coordinates are sent to **OpenStreetMap Nominatim API** to get the city name.
3. The city name is then used to fetch weather data from **OpenWeatherMap API**.
4. While data is being fetched, a **loading GIF** is displayed.
5. After data is received:
   - Weather icon, temperature, city, country, and description are displayed.
6. If an invalid city is entered, an error message is shown.

---

## How to Use

1. **Clone the repository**:

```bash
git clone https://github.com/KrrishSharma12/Weather-App.git



