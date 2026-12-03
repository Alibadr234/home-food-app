import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles.css';

const MyOrders = () => {
  const navigate = useNavigate();
  const { getUserOrders } = useCart();
  const orders = getUserOrders();

  const getStatusText = (status) => {
    const statusMap = {
      'pending': 'قيد الانتظار',
      'preparing': 'جاري التحضير',
      'ready': 'جاهز',
      'delivered': 'تم التوصيل'
    };
    return statusMap[status] || status;
  };

  const getOverallStatus = (order) => {
    const statuses = order.orders.map(o => o.status);
    if (statuses.every(s => s === 'delivered')) return 'delivered';
    if (statuses.some(s => s === 'pending')) return 'pending';
    if (statuses.some(s => s === 'preparing')) return 'preparing';
    if (statuses.some(s => s === 'ready')) return 'ready';
    return 'pending';
  };

  if (orders.length === 0) {
    return (
      <div className="my-orders-page">
        <div className="container">
          <div className="empty-orders">
            <h2>لا توجد طلبات سابقة</h2>
            <p>ابدأ التسوق واطلب أكل بيتي دلوقتي</p>
            <button onClick={() => navigate('/')} className="shop-now-btn">
              تسوق الآن
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-orders-page">
      <div className="container">
        <h1 className="page-title">طلباتي</h1>
        
        <div className="orders-list">
          {orders.map(order => {
            const overallStatus = getOverallStatus(order);
            
            return (
              <div key={order.id} className="my-order-card">
                <div className="my-order-header">
                  <span className="my-order-id">طلب #{order.id}</span>
                  <span className={`my-order-status ${overallStatus}`}>
                    {getStatusText(overallStatus)}
                  </span>
                </div>

                <div className="my-order-cooks">
                  {order.orders.map((cookOrder, idx) => (
                    <div key={idx} className="my-order-cook-item">
                      <span>{cookOrder.cookName}</span>
                      <span className={`mini-status ${cookOrder.status}`}>
                        {getStatusText(cookOrder.status)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="my-order-total">
                  الإجمالي: {order.total} ج.م
                </div>

                <button 
                  onClick={() => navigate(`/order-tracking/${order.id}`)}
                  className="track-order-btn"
                >
                  تتبع الطلب
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;