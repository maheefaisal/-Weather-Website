import { useState } from 'react';
import { Key, ArrowRight } from 'lucide-react';

export default function ApiKeyInput({ onSave }) {
    const [inputVal, setInputVal] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputVal.trim().length > 10) { // Basic validation
            onSave(inputVal.trim());
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '3rem', maxWidth: '500px', margin: 'auto', marginTop: '10vh' }}>
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '50%' }}>
                    <Key size={48} color="white" />
                </div>
            </div>

            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>OpenWeather API</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                To use this premium weather app, please enter your OpenWeather API key below.
                Your key is stored locally in your browser.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                    type="text"
                    className="glass-input"
                    placeholder="Enter your API Key (e.g., 8a2b...)"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                />
                <button type="submit" className="glass-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    Get Started <ArrowRight size={18} />
                </button>
            </form>

            <p style={{ fontSize: '0.8rem', marginTop: '2rem', color: 'rgba(255,255,255,0.4)' }}>
                Don't have a key? Get one from <a href="https://openweathermap.org/" target="_blank" style={{ color: 'white' }}>openweathermap.org</a>
            </p>
        </div>
    );
}
