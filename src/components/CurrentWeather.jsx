import { Wind, Droplets, Thermometer, MapPin } from 'lucide-react';

export default function CurrentWeather({ data }) {
    const { name, main, weather, wind } = data;
    const current = weather[0];

    return (
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>

                {/* Main Info */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                        <MapPin size={18} />
                        <span style={{ fontSize: '1.2rem' }}>{name}</span>
                    </div>
                    <div style={{ fontSize: '6rem', fontWeight: 700, lineHeight: 1 }}>
                        {Math.round(main.temp)}°
                    </div>
                    <div style={{ fontSize: '1.5rem', textTransform: 'capitalize', marginTop: '0.5rem' }}>
                        {current.description}
                    </div>
                </div>

                {/* Icon */}
                <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '50%', padding: '1rem' }}>
                    <img
                        src={`https://openweathermap.org/img/wn/${current.icon}d@4x.png`}
                        alt={current.description}
                        style={{ width: '100px', height: '100px' }}
                    />
                </div>
            </div>

            {/* Details Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem', marginTop: '3rem' }}>
                <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        <Thermometer size={16} /> Feels Like
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{Math.round(main.feels_like)}°</div>
                </div>

                <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        <Droplets size={16} /> Humidity
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{main.humidity}%</div>
                </div>

                <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        <Wind size={16} /> Wind
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{wind.speed} m/s</div>
                </div>
            </div>
        </div>
    );
}
