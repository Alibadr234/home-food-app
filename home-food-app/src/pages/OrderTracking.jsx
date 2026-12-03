import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useCart } from '../context/CartContext';
import '../styles.css';

const OrderTracking = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderStatus } = useCart();
  const [order, setOrder] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const orderData = getOrderStatus(parseInt(orderId));
    setOrder(orderData);

    // تحديث كل 5 ثواني عشان نشوف التحديثات
    const interval = setInterval(() => {
      const updatedOrder = getOrderStatus(parseInt(orderId));
      setOrder(updatedOrder);
      setRefresh(prev => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, [orderId, getOrderStatus]);

  if (!order) {
    return <div className="container">الطلب غير موجود</div>;
  }

  const getStatusText = (status) => {
    const statusMap = {
      'pending': 'قيد الانتظار',
      'preparing': 'جاري التحضير',
      'ready': 'جاهز',
      'delivered': 'تم التوصيل'
    };
    return statusMap[status] || status;
  };

  const getStatusStep = (status) => {
    const steps = ['pending', 'preparing', 'ready', 'delivered'];
    return steps.indexOf(status);
  };

  return (
    <div className="order-tracking-page">
      <div className="container">
        <div className="tracking-header">
          <button onClick={() => navigate(-1)} className="back-btn">
            <ArrowLeftIcon className="back-icon" />
          </button>
          <h1>تتبع الطلب #{order.id}</h1>
        </div>

        {/* الطلبات من كل طباخ */}
        <div className="cook-orders-tracking">
          {order.orders.map((cookOrder, index) => (
            <div key={index} className="cook-tracking-card">
              <div className="cook-tracking-header">
                <h3>{cookOrder.cookName}</h3>
                <span className={`order-status ${cookOrder.status}`}>
                  {getStatusText(cookOrder.status)}
                </span>
              </div>

              {/* شريط التقدم */}
              <div className="order-tracking-status">
                <div className="status-steps">
                  <div className={`status-step ${getStatusStep(cookOrder.status) >= 0 ? 'completed' : ''} ${cookOrder.status === 'pending' ? 'active' : ''}`}>1</div>
                  <div className={`status-step ${getStatusStep(cookOrder.status) >= 1 ? 'completed' : ''} ${cookOrder.status === 'preparing' ? 'active' : ''}`}>2</div>
                  <div className={`status-step ${getStatusStep(cookOrder.status) >= 2 ? 'completed' : ''} ${cookOrder.status === 'ready' ? 'active' : ''}`}>3</div>
                  <div className={`status-step ${getStatusStep(cookOrder.status) >= 3 ? 'completed' : ''} ${cookOrder.status === 'delivered' ? 'active' : ''}`}>4</div>
                </div>
                <div className="status-labels">
                  <span className={cookOrder.status === 'pending' ? 'active' : ''}>قيد الانتظار</span>
                  <span className={cookOrder.status === 'preparing' ? 'active' : ''}>جاري التحضير</span>
                  <span className={cookOrder.status === 'ready' ? 'active' : ''}>جاهز</span>
                  <span className={cookOrder.status === 'delivered' ? 'active' : ''}>تم التوصيل</span>
                </div>
              </div>

              {/* تفاصيل الطلب */}
              <div className="tracking-items">
                {cookOrder.items.map((item, idx) => (
                  <div key={idx} className="tracking-item">
                    <span>{item.name} x{item.quantity}</span>
                    <span>{item.price * item.quantity} ج.م</span>
                  </div>
                ))}
              </div>

              <div className="tracking-total">
                المجموع: {cookOrder.total} ج.م
              </div>
            </div>
          ))}
        </div>

        {/* معلومات التوصيل */}
        <div className="delivery-info-card">
          <h3>معلومات التوصيل</h3>
          <p><strong>العميل:</strong> {order.customerName}</p>
          <p><strong>رقم الهاتف:</strong> {order.customerPhone}</p>
          <p><strong>العنوان:</strong> {order.customerAddress}</p>
          <p><strong>تاريخ الطلب:</strong> {new Date(order.orderDate).toLocaleString('ar-EG')}</p>
          <p><strong>الإجمالي الكلي:</strong> {order.total} ج.م</p>
        </div>

        {/* زر تحديث يدوي */}
        <button 
          onClick={() => {
            const updatedOrder = getOrderStatus(parseInt(orderId));
            setOrder(updatedOrder);
          }}
          className="refresh-btn"
        >
          تحديث الحالة
        </button>
      </div>
    </div>
  );
};

export default OrderTracking;