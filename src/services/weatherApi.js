const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// Geocode city name to get coordinates
const geocodeCity = async (city) => {
    const response = await fetch(`${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    if (!response.ok) {
        throw new Error('Failed to geocode city');
    }
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
        throw new Error('City not found');
    }
    return data.results[0];
};

// Weather code to description mapping (WMO Weather interpretation codes)
const getWeatherDescription = (code) => {
    const weatherCodes = {
        0: { main: 'Clear', description: 'clear sky', icon: '01' },
        1: { main: 'Clear', description: 'mainly clear', icon: '01' },
        2: { main: 'Clouds', description: 'partly cloudy', icon: '02' },
        3: { main: 'Clouds', description: 'overcast', icon: '03' },
        45: { main: 'Fog', description: 'foggy', icon: '50' },
        48: { main: 'Fog', description: 'depositing rime fog', icon: '50' },
        51: { main: 'Drizzle', description: 'light drizzle', icon: '09' },
        53: { main: 'Drizzle', description: 'moderate drizzle', icon: '09' },
        55: { main: 'Drizzle', description: 'dense drizzle', icon: '09' },
        61: { main: 'Rain', description: 'slight rain', icon: '10' },
        63: { main: 'Rain', description: 'moderate rain', icon: '10' },
        65: { main: 'Rain', description: 'heavy rain', icon: '10' },
        71: { main: 'Snow', description: 'slight snow', icon: '13' },
        73: { main: 'Snow', description: 'moderate snow', icon: '13' },
        75: { main: 'Snow', description: 'heavy snow', icon: '13' },
        77: { main: 'Snow', description: 'snow grains', icon: '13' },
        80: { main: 'Rain', description: 'slight rain showers', icon: '09' },
        81: { main: 'Rain', description: 'moderate rain showers', icon: '09' },
        82: { main: 'Rain', description: 'violent rain showers', icon: '09' },
        85: { main: 'Snow', description: 'slight snow showers', icon: '13' },
        86: { main: 'Snow', description: 'heavy snow showers', icon: '13' },
        95: { main: 'Thunderstorm', description: 'thunderstorm', icon: '11' },
        96: { main: 'Thunderstorm', description: 'thunderstorm with slight hail', icon: '11' },
        99: { main: 'Thunderstorm', description: 'thunderstorm with heavy hail', icon: '11' }
    };
    return weatherCodes[code] || { main: 'Unknown', description: 'unknown', icon: '01' };
};

export const getWeather = async (city) => {
    // First, geocode the city
    const location = await geocodeCity(city);

    // Fetch current weather
    const response = await fetch(
        `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch weather data');
    }

    const data = await response.json();
    const weatherInfo = getWeatherDescription(data.current.weather_code);

    // Transform to match the old OpenWeather format for easier component integration
    return {
        name: location.name,
        main: {
            temp: data.current.temperature_2m,
            feels_like: data.current.apparent_temperature,
            humidity: data.current.relative_humidity_2m
        },
        weather: [{
            main: weatherInfo.main,
            description: weatherInfo.description,
            icon: weatherInfo.icon
        }],
        wind: {
            speed: data.current.wind_speed_10m
        }
    };
};

export const getForecast = async (city) => {
    // First, geocode the city
    const location = await geocodeCity(city);

    // Fetch 7-day forecast
    const response = await fetch(
        `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`
    );

    if (!response.ok) {
        throw new Error('Forecast data unavailable');
    }

    const data = await response.json();

    // Transform to match the old OpenWeather format
    const list = data.daily.time.map((date, index) => {
        const weatherInfo = getWeatherDescription(data.daily.weather_code[index]);
        return {
            dt: new Date(date).getTime() / 1000,
            dt_txt: `${date} 12:00:00`,
            main: {
                temp: (data.daily.temperature_2m_max[index] + data.daily.temperature_2m_min[index]) / 2,
                temp_max: data.daily.temperature_2m_max[index],
                temp_min: data.daily.temperature_2m_min[index]
            },
            weather: [{
                main: weatherInfo.main,
                description: weatherInfo.description,
                icon: weatherInfo.icon
            }]
        };
    });

    return { list };
};
