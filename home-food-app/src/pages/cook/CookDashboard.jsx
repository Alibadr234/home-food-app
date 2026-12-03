import React from 'react';
import { useCook } from '../../context/CookContext';
import '../../styles/cook-dashboard.css';

const CookDashboard = () => {
  const { currentCook, cookOrders, cookProducts, getCookStats } = useCook();
  const stats = getCookStats();

  const recentOrders = cookOrders.slice(0, 5);

  return (
    <div className="cook-main">
      <div className="cook-header">
        <h1>مرحباً {currentCook?.name} 👋</h1>
        <div className="cook-date">
          {new Date().toLocaleDateString('ar-EG', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon orders">📦</div>
          <div className="stat-info">
            <h3>إجمالي الطلبات</h3>
            <div className="stat-number">{stats.totalOrders}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon revenue">💰</div>
          <div className="stat-info">
            <h3>إيرادات اليوم</h3>
            <div className="stat-number">{stats.todayRevenue} ج.م</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon products">🍳</div>
          <div className="stat-info">
            <h3>المنتجات</h3>
            <div className="stat-number">{stats.availableProducts}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon rating">⭐</div>
          <div className="stat-info">
            <h3>التقييم</h3>
            <div className="stat-number">{currentCook?.rating || 0}</div>
          </div>
        </div>
      </div>

      {/* Orders Summary */}
      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ marginBottom: '15px', color: 'var(--secondary)' }}>حالة الطلبات</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
          <div style={{ background: '#fff3cd', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#856404' }}>{stats.pendingOrders}</div>
            <div style={{ fontSize: '14px', color: '#856404' }}>قيد الانتظار</div>
          </div>
          <div style={{ background: '#cce5ff', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#004085' }}>{stats.preparingOrders}</div>
            <div style={{ fontSize: '14px', color: '#004085' }}>جاري التحضير</div>
          </div>
          <div style={{ background: '#d4edda', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#155724' }}>{stats.readyOrders}</div>
            <div style={{ fontSize: '14px', color: '#155724' }}>جاهز</div>
          </div>
          <div style={{ background: '#d1ecf1', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#0c5460' }}>{stats.deliveredOrders}</div>
            <div style={{ fontSize: '14px', color: '#0c5460' }}>تم التوصيل</div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h2 style={{ color: 'var(--secondary)' }}>آخر الطلبات</h2>
          <a href="/cook/orders" style={{ color: 'var(--primary)', textDecoration: 'none' }}>عرض الكل</a>
        </div>

        <div style={{ background: 'white', borderRadius: '15px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--gray-light)' }}>
                <th style={{ padding: '15px', textAlign: 'right' }}>رقم الطلب</th>
                <th style={{ padding: '15px', textAlign: 'right' }}>العميل</th>
                <th style={{ padding: '15px', textAlign: 'right' }}>المبلغ</th>
                <th style={{ padding: '15px', textAlign: 'right' }}>الحالة</th>
                <th style={{ padding: '15px', textAlign: 'right' }}>الوقت</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--gray-light)' }}>
                  <td style={{ padding: '15px' }}>#{order.id}</td>
                  <td style={{ padding: '15px' }}>{order.customerName}</td>
                  <td style={{ padding: '15px', fontWeight: '700', color: 'var(--primary)' }}>{order.total} ج.م</td>
                  <td style={{ padding: '15px' }}>
                    <span className={`order-status ${order.status}`}>
                      {order.status === 'pending' && 'قيد الانتظار'}
                      {order.status === 'preparing' && 'جاري التحضير'}
                      {order.status === 'ready' && 'جاهز'}
                      {order.status === 'delivered' && 'تم التوصيل'}
                    </span>
                  </td>
                  <td style={{ padding: '15px' }}>
                    {new Date(order.orderDate).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CookDashboard;