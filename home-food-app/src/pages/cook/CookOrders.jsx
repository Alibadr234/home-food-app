import React, { useState, useEffect } from 'react';
import { useCook } from '../../context/CookContext';
import { useCart } from '../../context/CartContext';
import '../../styles/cook-dashboard.css';

const CookOrders = () => {
  const { currentCook } = useCook();
  const { getCookOrders, updateCookOrderStatus } = useCart();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (currentCook) {
      const cookOrders = getCookOrders(currentCook.id);
      setOrders(cookOrders);
    }
  }, [currentCook, getCookOrders, refresh]);

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return 'قيد الانتظار';
      case 'preparing': return 'جاري التحضير';
      case 'ready': return 'جاهز';
      case 'delivered': return 'تم التوصيل';
      default: return status;
    }
  };

  const handleStatusChange = (order, newStatus) => {
    updateCookOrderStatus(currentCook.id, order.mainOrderId, newStatus);
    setRefresh(prev => prev + 1);
  };

  return (
    <div className="cook-main">
      <div className="cook-header">
        <h1>إدارة الطلبات</h1>
        <div className="cook-date">
          {new Date().toLocaleDateString('ar-EG')}
        </div>
      </div>

      <div className="orders-filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          الكل ({orders.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          قيد الانتظار ({orders.filter(o => o.status === 'pending').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'preparing' ? 'active' : ''}`}
          onClick={() => setFilter('preparing')}
        >
          جاري التحضير ({orders.filter(o => o.status === 'preparing').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'ready' ? 'active' : ''}`}
          onClick={() => setFilter('ready')}
        >
          جاهز ({orders.filter(o => o.status === 'ready').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'delivered' ? 'active' : ''}`}
          onClick={() => setFilter('delivered')}
        >
          تم التوصيل ({orders.filter(o => o.status === 'delivered').length})
        </button>
      </div>

      <div className="orders-grid">
        {filteredOrders.map((order, index) => (
          <div key={index} className="order-card">
            <div className="order-header">
              <span className="order-id">طلب #{order.mainOrderId}</span>
              <span className={`order-status ${order.status}`}>
                {getStatusText(order.status)}
              </span>
            </div>

            <div className="customer-info">
              <div className="customer-name">{order.customerName}</div>
              <div className="customer-phone">📞 {order.customerPhone}</div>
              <div className="customer-address">📍 {order.customerAddress}</div>
            </div>

            <div className="order-items">
              {order.items.map((item, idx) => (
                <div key={idx} className="order-item-row">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{item.price * item.quantity} ج.م</span>
                </div>
              ))}
            </div>

            <div className="order-total">
              الإجمالي: {order.total} ج.م
            </div>

            <div className="order-actions">
              <select 
                className="status-select"
                value={order.status}
                onChange={(e) => handleStatusChange(order, e.target.value)}
              >
                <option value="pending">قيد الانتظار</option>
                <option value="preparing">جاري التحضير</option>
                <option value="ready">جاهز</option>
                <option value="delivered">تم التوصيل</option>
              </select>
            </div>

            <div style={{ fontSize: '12px', color: '#666', marginTop: '10px', textAlign: 'left' }}>
              🕒 {new Date(order.orderDate).toLocaleString('ar-EG')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CookOrders;