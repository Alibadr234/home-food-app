import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserIcon, EnvelopeIcon, LockClosedIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import '../styles.css';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    const success = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      password: formData.password
    });

    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>بيتي</h1>
          <h2>إنشاء حساب جديد</h2>
          <p>انضم لينا وابدأ تطلب أكل بيتي</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>الاسم بالكامل</label>
            <div className="input-with-icon">
              <UserIcon className="input-icon" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="أحمد محمد"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>البريد الإلكتروني</label>
            <div className="input-with-icon">
              <EnvelopeIcon className="input-icon" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>رقم الهاتف</label>
            <div className="input-with-icon">
              <PhoneIcon className="input-icon" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="01234567890"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>العنوان</label>
            <div className="input-with-icon">
              <MapPinIcon className="input-icon" />
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="مدينة نصر، القاهرة"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>كلمة المرور</label>
            <div className="input-with-icon">
              <LockClosedIcon className="input-icon" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>تأكيد كلمة المرور</label>
            <div className="input-with-icon">
              <LockClosedIcon className="input-icon" />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit-btn">
            إنشاء حساب
          </button>
        </form>

        <div className="auth-footer">
          <p>معاك حساب؟ <Link to="/login">سجل دخول</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;