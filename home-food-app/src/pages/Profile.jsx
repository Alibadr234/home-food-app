import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UserIcon, 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon,
  ClockIcon,
  ShoppingBagIcon,
  HeartIcon,
  ArrowLeftOnRectangleIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import '../styles.css';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const orders = [
    {
      id: 1,
      date: '2024-01-15',
      items: ['مكرونة بشاميل', 'محشي ورق عنب'],
      total: 155,
      status: 'تم التوصيل'
    },
    {
      id: 2,
      date: '2024-01-10',
      items: ['فتة باللحمة', 'صينية مكرونة'],
      total: 185,
      status: 'قيد التوصيل'
    }
  ];

  const favorites = [
    {
      id: 1,
      name: 'مكرونة بشاميل',
      cookName: 'أم أحمد',
      price: 85,
      image: 'https://via.placeholder.com/100'
    },
    {
      id: 2,
      name: 'فتة باللحمة',
      cookName: 'أم محمد',
      price: 95,
      image: 'https://via.placeholder.com/100'
    }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="profile-page">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <UserIcon />
          </div>
          <div className="profile-info">
            <h1>{user?.name || 'أحمد محمد'}</h1>
            <p>عضوية منذ يناير 2024</p>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="profile-tabs">
          <button
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <UserIcon />
            <span>الملف الشخصي</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ShoppingBagIcon />
            <span>الطلبات</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            <HeartIcon />
            <span>المفضلة</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Profile Info Tab */}
          {activeTab === 'profile' && (
            <div className="profile-info-card">
              <h2>معلومات الحساب</h2>
              
              <div className="info-item">
                <div className="info-icon">
                  <UserIcon />
                </div>
                <div className="info-details">
                  <label>الاسم</label>
                  <p>{user?.name || 'أحمد محمد'}</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <EnvelopeIcon />
                </div>
                <div className="info-details">
                  <label>البريد الإلكتروني</label>
                  <p>{user?.email || 'ahmed@example.com'}</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <PhoneIcon />
                </div>
                <div className="info-details">
                  <label>رقم الهاتف</label>
                  <p>{user?.phone || '01234567890'}</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <MapPinIcon />
                </div>
                <div className="info-details">
                  <label>العنوان</label>
                  <p>{user?.address || 'مدينة نصر، القاهرة'}</p>
                </div>
              </div>

              <button className="edit-profile-btn">
                تعديل البيانات
              </button>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="orders-card">
              <h2>الطلبات السابقة</h2>
              
              {orders.map(order => (
                <div key={order.id} className="order-item">
                  <div className="order-header">
                    <span className="order-id">طلب #{order.id}</span>
                    <span className={`order-status ${order.status === 'تم التوصيل' ? 'delivered' : 'pending'}`}>
                      {order.status}
                    </span>
                  </div>
                  
                  <div className="order-date">
                    <ClockIcon />
                    <span>{new Date(order.date).toLocaleDateString('ar-EG')}</span>
                  </div>
                  
                  <div className="order-items">
                    {order.items.map((item, index) => (
                      <span key={index} className="order-item-name">{item}</span>
                    ))}
                  </div>
                  
                  <div className="order-footer">
                    <span className="order-total">الإجمالي: {order.total} ج.م</span>
                    <button className="order-details-btn">التفاصيل</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Favorites Tab */}
          {activeTab === 'favorites' && (
            <div className="favorites-card">
              <h2>المفضلة</h2>
              
              <div className="favorites-grid">
                {favorites.map(item => (
                  <div key={item.id} className="favorite-item">
                    <img src={item.image} alt={item.name} />
                    <div className="favorite-info">
                      <h3>{item.name}</h3>
                      <p>{item.cookName}</p>
                      <span className="favorite-price">{item.price} ج.م</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Logout Button */}
        <button onClick={handleLogout} className="logout-btn">
          <ArrowLeftOnRectangleIcon />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
};

export default Profile;