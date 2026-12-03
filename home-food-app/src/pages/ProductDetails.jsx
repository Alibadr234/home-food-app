import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StarIcon, ShoppingBagIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/solid';
import { useCart } from '../context/CartContext';
import productsData from '../data/products.json';
import '../styles.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState('');

  const product = productsData.products.find(p => p.id === parseInt(id));
  const cook = productsData.cooks.find(c => c.id === product?.cookId);

  if (!product) {
    return <div>المنتج غير موجود</div>;
  }

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity
    });
    navigate('/cart');
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  return (
    <div className="product-details-page">
      <div className="container">
        <div className="product-details-grid">
          {/* Product Image */}
          <div className="product-image-section">
            <img src={product.image} alt={product.name} className="product-details-image" />
          </div>

          {/* Product Info */}
          <div className="product-info-section">
            <div className="product-header">
              <h1 className="product-details-name">{product.name}</h1>
              <div className="product-details-cook">
                <span>من </span>
                <span className="cook-name">{product.cookName}</span>
              </div>
            </div>

            <div className="product-details-rating">
              <StarIcon className="star-icon" />
              <span>{product.rating}</span>
              <span className="rating-count">(١٢٣ تقييم)</span>
            </div>

            <div className="product-details-price">
              <span className="current-price">{product.price} ج.م</span>
              {product.oldPrice && (
                <span className="old-price">{product.oldPrice} ج.م</span>
              )}
            </div>

            <div className="product-description">
              <h3>الوصف</h3>
              <p>{product.description}</p>
            </div>

            {/* Cook Info */}
            {cook && (
              <div className="cook-info">
                <h3>معلومات الطباخ</h3>
                <div className="cook-details">
                  <img src={cook.image} alt={cook.name} className="cook-avatar" />
                  <div>
                    <div className="cook-name-large">{cook.name}</div>
                    <div className="cook-location">{cook.location}</div>
                    <div className="cook-rating">
                      <StarIcon className="star-icon-small" />
                      <span>{cook.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="quantity-selector">
              <h3>الكمية</h3>
              <div className="quantity-controls">
                <button onClick={incrementQuantity} className="quantity-btn">
                  <PlusIcon className="quantity-icon" />
                </button>
                <span className="quantity-display">{quantity}</span>
                <button onClick={decrementQuantity} className="quantity-btn">
                  <MinusIcon className="quantity-icon" />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button onClick={handleAddToCart} className="add-to-cart-large">
              <ShoppingBagIcon className="cart-icon" />
              أضف إلى السلة • {product.price * quantity} ج.م
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;