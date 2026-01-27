import React, {useState} from "react";
import axios from "axios";

const Weather = () => {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState();

    const API_KEY = "924791514504dc37621a5fc9c484c7bb";

    const getWeather = async () => {
        if(!city){
            setError("Please enter a city name");
            return;
        }
        try{
            setError("");
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );
            setWeather(response.data);
        } catch (err) {
            setWeather(null);
            setError("City not found or API error");
        }
    }
    return (
        <div className="weather-container">
            <h1>🌤️Weather Report App</h1>

        <div className="search-box">
            <input
                type="text"
                placeholder="Enter city name..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                />
                <button onClick ={getWeather}>search</button>
        </div>
        {error && <p className="error">{error}</p>}

        {weather && (
            <div className="Weather-card">
                <h2>{weather.name},{weather.sys.country}</h2>
                <p>Temperature: {weather.main.temp}°C</p>
                <p>Condition: {weather.weather[0].description}</p>
                <p>Humidity: {weather.main.humidity}%</p>
                <p>Wind Speed: {weather.wind.speed} m/s</p>
            </div>
        )}
        </div>
    )
}

export default Weather;