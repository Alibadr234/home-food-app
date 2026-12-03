import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartIcon, TrashIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import '../styles.css';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    // اختياري: نشيل من المفضلة بعد الإضافة للسلة
    // removeFromWishlist(product.id);
  };

  const handleRemoveFromWishlist = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromWishlist(productId);
  };

  const handleClearWishlist = (e) => {
    e.preventDefault();
    if (window.confirm('هل أنت متأكد من مسح كل المنتجات من المفضلة؟')) {
      clearWishlist();
    }
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="empty-wishlist">
            <HeartIcon className="empty-heart-icon" />
            <h2>المفضلة فارغة</h2>
            <p>أضف بعض الأطباق التي تعجبك وستظهر هنا</p>
            <button onClick={() => navigate('/')} className="shop-now-btn">
              تسوق الآن
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <button onClick={() => navigate(-1)} className="back-btn">
            <ArrowLeftIcon className="back-icon" />
          </button>
          <h1>المفضلة ({wishlistItems.length})</h1>
          <button onClick={handleClearWishlist} className="clear-wishlist-btn">
            <TrashIcon /> مسح الكل
          </button>
        </div>

        <div className="wishlist-grid">
          {wishlistItems.map(product => (
            <div key={product.id} className="wishlist-card">
              <Link to={`/product/${product.id}`} className="wishlist-image-link" onClick={(e) => e.stopPropagation()}>
                <img src={product.image} alt={product.name} className="wishlist-image" />
              </Link>
              
              <div className="wishlist-info">
                <Link to={`/product/${product.id}`} className="wishlist-name" onClick={(e) => e.stopPropagation()}>
                  {product.name}
                </Link>
                <p className="wishlist-cook">{product.cookName}</p>
                <div className="wishlist-price">
                  <span className="current-price">{product.price} ج.م</span>
                  {product.oldPrice && (
                    <span className="old-price">{product.oldPrice} ج.م</span>
                  )}
                </div>
                <div className="wishlist-actions">
                  <button 
                    onClick={(e) => handleAddToCart(e, product)}
                    className="add-to-cart-wishlist"
                    type="button"
                  >
                    أضف للسلة
                  </button>
                  <button 
                    onClick={(e) => handleRemoveFromWishlist(e, product.id)}
                    className="remove-from-wishlist"
                    title="إزالة من المفضلة"
                    type="button"
                  >
                    <TrashIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;