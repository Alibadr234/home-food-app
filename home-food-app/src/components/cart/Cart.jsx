import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrashIcon, PlusIcon, MinusIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import '../../styles.css';

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal, 
    getCartCount,
    createOrder 
  } = useCart();
  
  const [orderNotes, setOrderNotes] = useState('');

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('سلتك فارغة');
      return;
    }

    // إنشاء الطلب
    const newOrder = createOrder({
      id: user?.id,
      name: user?.name,
      phone: user?.phone,
      address: user?.address
    });

    // تجهيز رسالة الواتساب
    const cookOrders = {};
    cartItems.forEach(item => {
      if (!cookOrders[item.cookName]) {
        cookOrders[item.cookName] = [];
      }
      cookOrders[item.cookName].push(`• ${item.name} (${item.quantity}) - ${item.price * item.quantity} ج.م`);
    });

    let message = 'مرحباً، أريد طلب:\n\n';
    
    Object.keys(cookOrders).forEach(cook => {
      message += `من ${cook}:\n`;
      message += cookOrders[cook].join('\n');
      message += '\n\n';
    });
    
    message += `الإجمالي: ${getCartTotal() + 20} ج.م (شامل التوصيل 20 ج.م)\n`;
    
    if (orderNotes) {
      message += `\nملاحظات: ${orderNotes}`;
    }

    if (user?.address) {
      message += `\n\nالعنوان: ${user.address}`;
    }

    const whatsappUrl = `https://wa.me/201279400906?text=${encodeURIComponent(message)}`;
    
    // فتح الواتساب
    window.open(whatsappUrl, '_blank');
    
    // التنقل لصفحة تتبع الطلب
    navigate(`/order-tracking/${newOrder.id}`);
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart-content">
            <img src="https://via.placeholder.com/200x200?text=سلة+فارغة" alt="سلة فارغة" />
            <h2>سلتك فارغة</h2>
            <p>أضف بعض الأطباق الشهية من أشهر الطباخين</p>
            <button onClick={handleContinueShopping} className="continue-shopping-btn">
              تسوق الآن
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <button onClick={() => navigate(-1)} className="back-btn">
            <ArrowLeftIcon className="back-icon" />
          </button>
          <h1>سلة التسوق ({getCartCount()})</h1>
        </div>

        <div className="cart-grid">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-cook">{item.cookName}</p>
                  
                  <div className="cart-item-price">
                    <span className="item-total-price">{item.price * item.quantity} ج.م</span>
                    <span className="item-unit-price">{item.price} ج.م للواحدة</span>
                  </div>
                  
                  <div className="cart-item-actions">
                    <div className="cart-quantity-controls">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="cart-quantity-btn"
                      >
                        <PlusIcon className="cart-quantity-icon" />
                      </button>
                      <span className="cart-quantity">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="cart-quantity-btn"
                      >
                        <MinusIcon className="cart-quantity-icon" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="remove-item-btn"
                    >
                      <TrashIcon className="remove-icon" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2>ملخص الطلب</h2>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>المجموع الفرعي</span>
                <span>{getCartTotal()} ج.م</span>
              </div>
              <div className="summary-row">
                <span>التوصيل</span>
                <span>٢٠ ج.م</span>
              </div>
              <div className="summary-row total">
                <span>الإجمالي</span>
                <span>{getCartTotal() + 20} ج.م</span>
              </div>
            </div>

            <div className="order-notes">
              <textarea
                placeholder="ملاحظات للطباخ (اختياري)"
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                rows="3"
              />
            </div>

            <button onClick={handleCheckout} className="checkout-btn">
              إتمام الطلب عبر واتساب
            </button>
            
            <button onClick={handleContinueShopping} className="continue-shopping-link">
              متابعة التسوق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;