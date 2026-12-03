import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBagIcon, 
  UserIcon, 
  MapPinIcon,
  HeartIcon,
  BellIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import '../../styles.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            سفره
          </Link>

          {/* Desktop Navigation - للشاشات الكبيرة فقط */}
          <div className="desktop-nav">
            <div className="nav-links">
              <Link to="/location" className="nav-link">
                <MapPinIcon className="nav-icon" />
                <span>القاهرة</span>
              </Link>
              
              <Link to="/wishlist" className="nav-link">
                <div style={{ position: 'relative' }}>
                  <HeartIcon className="nav-icon" />
                  {wishlistItems.length > 0 && (
                    <span className="cart-badge">{wishlistItems.length}</span>
                  )}
                </div>
                <span>المفضلة</span>
              </Link>
              
              <Link to="/cart" className="nav-link">
                <div style={{ position: 'relative' }}>
                  <ShoppingBagIcon className="nav-icon" />
                  {getCartCount() > 0 && (
                    <span className="cart-badge">{getCartCount()}</span>
                  )}
                </div>
                <span>السلة</span>
              </Link>
              
              <Link to={user ? "/profile" : "/login"} className="nav-link">
                <UserIcon className="nav-icon" />
                <span>{user ? "حسابي" : "تسجيل الدخول"}</span>
              </Link>
            </div>
          </div>

          {/* Mobile Icons - للشاشات الصغيرة فقط (من غير سلة) */}
          <div className="mobile-icons">
            {/* الإشعارات */}
            <Link to="/notifications" className="mobile-icon">
              <div style={{ position: 'relative' }}>
                <BellIcon />
                <span className="mobile-badge">3</span>
              </div>
            </Link>

            {/* المفضلة */}


            {/* تسجيل الخروج - دايمًا ظاهر */}
            <button onClick={handleLogout} className="mobile-icon logout-btn" title="تسجيل الخروج">
              <ArrowRightOnRectangleIcon />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;