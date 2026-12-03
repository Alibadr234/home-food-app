import React from 'react';
import { Link } from 'react-router-dom';
import { 
  StarIcon, 
  HeartIcon,
  ClockIcon,
  UserIcon,
  ShoppingBagIcon 
} from '@heroicons/react/24/solid';
import { HeartIcon as HeartOutlineIcon } from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import '../../styles.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  // حساب نسبة الخصم
  const discountPercentage = product.oldPrice 
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-image-container">
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-image"
            loading="lazy"
          />
          
          {/* زر المفضلة */}
          <button 
            onClick={handleToggleWishlist}
            className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
            aria-label="أضف إلى المفضلة"
            type="button"
          >
            {isInWishlist(product.id) ? (
              <HeartIcon className="wishlist-icon filled" />
            ) : (
              <HeartOutlineIcon className="wishlist-icon" />
            )}
          </button>

          {/* شارة الخصم لو موجودة */}
          {discountPercentage > 0 && (
            <div className="discount-badge">
              خصم {discountPercentage}%
            </div>
          )}
        </div>

        <div className="product-info">
          {/* اسم الطباخ مع أيقونة */}
          <div className="product-cook-wrapper">
            <UserIcon className="cook-icon" />
            <span className="product-cook">{product.cookName}</span>
          </div>

          {/* اسم المنتج */}
          <h3 className="product-name">{product.name}</h3>

          {/* صف السعر والتقييم */}
          <div className="product-price-row">
            <div className="price-container">
              <span className="current-price">{product.price} ج.م</span>
              {product.oldPrice && (
                <span className="old-price">{product.oldPrice} ج.م</span>
              )}
            </div>

            {/* التقييم */}
            <div className="rating-container">
              <StarIcon className="star-icon" />
              <span className="rating-value">{product.rating}</span>
            </div>
          </div>

          {/* وقت التحضير */}
          {product.prepTime && (
            <div className="prep-time">
              <ClockIcon className="clock-icon" />
              <span>التجهيز خلال {product.prepTime} دقيقة</span>
            </div>
          )}

          {/* زر الإضافة للسلة */}
          <button 
            onClick={handleAddToCart} 
            className="add-to-cart-btn"
            type="button"
          >
            <ShoppingBagIcon className="cart-icon-btn" />
            أضف إلى السلة
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;