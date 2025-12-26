import { useState, useEffect } from 'react';
import { getWeather, getForecast } from '../services/weatherApi';
import SearchBar from './SearchBar';
import CurrentWeather from './CurrentWeather';
import Forecast from './Forecast';
import { Loader, AlertCircle } from 'lucide-react';

export default function WeatherDashboard() {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeatherData = async (city) => {
        setLoading(true);
        setError(null);
        try {
            const weatherData = await getWeather(city);
            const forecastData = await getForecast(city);
            setWeather(weatherData);
            setForecast(forecastData);
        } catch (err) {
            setError(err.message || 'Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    };

    // Initial fetch for a default city
    useEffect(() => {
        fetchWeatherData('London');
    }, []);

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <header style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Weather</h2>
            </header>

            <SearchBar onSearch={fetchWeatherData} />

            {loading && (
                <div style={{ textAlign: 'center', margin: '4rem 0' }}>
                    <Loader className="spin" size={48} />
                </div>
            )}

            {error && (
                <div className="glass-panel" style={{ color: '#ff6b6b', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
                    <AlertCircle /> {error}
                </div>
            )}

            {!loading && !error && weather && (
                <div className="fade-in">
                    <CurrentWeather data={weather} />
                    {forecast && <Forecast data={forecast} />}
                </div>
            )}
        </div>
    );
}
