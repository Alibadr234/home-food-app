import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  ShoppingBagIcon, 
  UserIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { 
  HomeIcon as HomeIconSolid,
  UserIcon as UserIconSolid,
  ShoppingBagIcon as ShoppingBagIconSolid,
  HeartIcon as HeartIconSolid
} from '@heroicons/react/24/solid';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import '../../styles.css';

const BottomNav = () => {
  const location = useLocation();
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bottom-nav">
      <div className="container">
        <div className="bottom-nav-items">
          <Link to="/" className={`bottom-nav-item ${isActive('/') ? 'active' : ''}`}>
            {isActive('/') ? <HomeIconSolid className="bottom-nav-icon" /> : <HomeIcon className="bottom-nav-icon" />}
            <span>الرئيسية</span>
          </Link>

          <Link to="/search" className={`bottom-nav-item ${isActive('/search') ? 'active' : ''}`}>
            <MagnifyingGlassIcon className="bottom-nav-icon" />
            <span>بحث</span>
          </Link>

          <Link to="/wishlist" className={`bottom-nav-item ${isActive('/wishlist') ? 'active' : ''}`}>
            <div style={{ position: 'relative' }}>
              {isActive('/wishlist') ? 
                <HeartIconSolid className="bottom-nav-icon" /> : 
                <HeartIcon className="bottom-nav-icon" />
              }
              {wishlistItems.length > 0 && (
                <span className="wishlist-badge">{wishlistItems.length}</span>
              )}
            </div>
            <span>المفضلة</span>
          </Link>

          <Link to="/cart" className={`bottom-nav-item ${isActive('/cart') ? 'active' : ''}`}>
            <div style={{ position: 'relative' }}>
              {isActive('/cart') ? 
                <ShoppingBagIconSolid className="bottom-nav-icon" /> : 
                <ShoppingBagIcon className="bottom-nav-icon" />
              }
              {getCartCount() > 0 && (
                <span className="cart-badge-bottom">{getCartCount()}</span>
              )}
            </div>
            <span>السلة</span>
          </Link>

          <Link to="/profile" className={`bottom-nav-item ${isActive('/profile') ? 'active' : ''}`}>
            {isActive('/profile') ? <UserIconSolid className="bottom-nav-icon" /> : <UserIcon className="bottom-nav-icon" />}
            <span>حسابي</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;