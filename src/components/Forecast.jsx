export default function Forecast({ data }) {
    // Filter for one forecast per day (e.g., around noon)
    // The API returns data every 3 hours.
    const dailyForecasts = data.list.filter(item => item.dt_txt.includes('12:00:00'));

    // If we don't have 5 days (e.g. late in the day), we might get less. 
    // We can just show what we have.

    return (
        <div>
            <h3 style={{ marginBottom: '1rem', textAlign: 'left', fontWeight: 600, fontSize: '1.2rem' }}>5-Day Forecast</h3>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '1rem'
            }}>
                {dailyForecasts.map((item) => (
                    <div key={item.dt} className="glass-panel" style={{
                        padding: '1.5rem 1rem',
                        background: 'rgba(255,255,255,0.05)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            {new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </div>

                        <img
                            src={`https://openweathermap.org/img/wn/${item.weather[0].icon}d@2x.png`}
                            alt={item.weather[0].description}
                            style={{ width: '50px', height: '50px' }}
                        />

                        <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                            {Math.round(item.main.temp)}°
                        </div>
                        <div style={{ fontSize: '0.8rem', textTransform: 'capitalize', color: 'var(--text-secondary)' }}>
                            {item.weather[0].main}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
