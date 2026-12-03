import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles.css';

const LocationPicker = () => {
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const cities = [
    'القاهرة', 'الجيزة', 'الإسكندرية', 'الدقهلية',
    'الشرقية', 'القليوبية', 'الغربية', 'المنوفية'
  ];

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setAddress(`${city}، مصر`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (address) {
      localStorage.setItem('userLocation', address);
      navigate('/');
    }
  };

  return (
    <div className="location-page">
      <div className="location-card">
        <div className="location-header">
          <h1>بيتي</h1>
          <p>اختر موقعك لبدء التسوق</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="location-input">
            <label>أدخل عنوان التوصيل</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="مثال: 12 شارع النصر، مدينة نصر"
              required
            />
          </div>

          <p style={{ marginBottom: '15px', color: 'var(--secondary)' }}>
            أو اختر مدينتك
          </p>

          <div className="cities-grid">
            {cities.map((city) => (
              <button
                key={city}
                type="button"
                className={`city-btn ${selectedCity === city ? 'active' : ''}`}
                onClick={() => handleCitySelect(city)}
              >
                {city}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '30px' }}
          >
            ابدأ التسوق
          </button>
        </form>
      </div>
    </div>
  );
};

export default LocationPicker;