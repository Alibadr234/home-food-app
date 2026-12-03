import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  HomeIcon, 
  ShoppingBagIcon, 
  ClipboardDocumentListIcon,
  ArrowLeftOnRectangleIcon 
} from '@heroicons/react/24/outline';
import { useCook } from '../../context/CookContext';

const CookSidebar = () => {
  const { currentCook, cookLogout } = useCook();

  return (
    <div className="cook-sidebar">
      <div className="cook-sidebar-header">
        <h2>بيتي</h2>
        <p>لوحة تحكم الطباخين</p>
      </div>

      <div className="cook-profile-mini">
        <div className="cook-avatar-mini">
          <img src={currentCook?.image} alt={currentCook?.name} />
        </div>
        <div className="cook-name-mini">{currentCook?.name}</div>
        <div className="cook-location-mini">{currentCook?.location}</div>
      </div>

      <nav className="cook-nav">
        <NavLink to="/cook/dashboard" className={({ isActive }) => 
          `cook-nav-item ${isActive ? 'active' : ''}`
        }>
          <HomeIcon />
          <span>الرئيسية</span>
        </NavLink>

        <NavLink to="/cook/products" className={({ isActive }) => 
          `cook-nav-item ${isActive ? 'active' : ''}`
        }>
          <ShoppingBagIcon />
          <span>المنتجات</span>
        </NavLink>

        <NavLink to="/cook/orders" className={({ isActive }) => 
          `cook-nav-item ${isActive ? 'active' : ''}`
        }>
          <ClipboardDocumentListIcon />
          <span>الطلبات</span>
        </NavLink>

        <button onClick={cookLogout} className="cook-nav-item" style={{ width: '100%', marginTop: '20px' }}>
          <ArrowLeftOnRectangleIcon />
          <span>تسجيل الخروج</span>
        </button>
      </nav>
    </div>
  );
};

export default CookSidebar;