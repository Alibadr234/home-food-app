import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCook } from '../../context/CookContext';
import '../../styles/cook-dashboard.css';

const CookLogin = () => {
  const navigate = useNavigate();
  const { cookLogin } = useCook();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await cookLogin(formData.email, formData.password);
    if (success) {
      navigate('/cook/dashboard');
    }
  };

  return (
    <div className="cook-login-page">
      <div className="cook-login-card">
        <div className="cook-login-header">
          <h1>بيتي</h1>
          <h2>لوحة تحكم الطباخين</h2>
          <p>سجل دخولك لإدارة منتجاتك وطلباتك</p>
        </div>

        <form onSubmit={handleSubmit} className="cook-login-form">
          <input
            type="email"
            name="email"
            className="cook-login-input"
            placeholder="البريد الإلكتروني"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            className="cook-login-input"
            placeholder="كلمة المرور"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="cook-login-btn">
            تسجيل الدخول
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', color: '#666', fontSize: '14px' }}>
          <p>للاختبار: omahmed@test.com / 123456</p>
        </div>
      </div>
    </div>
  );
};

export default CookLogin;