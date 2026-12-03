import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [userOrders, setUserOrders] = useState([]);

  // تحميل الطلبات من localStorage عند بدء التشغيل
  useEffect(() => {
    const savedOrders = localStorage.getItem('allOrders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    const savedUserOrders = localStorage.getItem('userOrders');
    if (savedUserOrders) {
      setUserOrders(JSON.parse(savedUserOrders));
    }
  }, []);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    
    toast.success('تمت الإضافة إلى السلة');
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    toast.success('تم حذف المنتج من السلة');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  // ========== نظام الطلبات الجديد ==========
  
  // إنشاء طلب جديد
  const createOrder = (userInfo) => {
    // تجميع المنتجات حسب الطباخ
    const ordersByCook = {};
    
    cartItems.forEach(item => {
      if (!ordersByCook[item.cookId]) {
        ordersByCook[item.cookId] = {
          cookId: item.cookId,
          cookName: item.cookName,
          items: [],
          total: 0,
          status: 'pending',
          orderDate: new Date().toISOString()
        };
      }
      
      ordersByCook[item.cookId].items.push({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      });
      
      ordersByCook[item.cookId].total += item.price * item.quantity;
    });

    // إنشاء كائن الطلب الرئيسي
    const mainOrder = {
      id: Date.now(),
      userId: userInfo?.id || 'guest_' + Date.now(),
      customerName: userInfo?.name || 'زائر',
      customerPhone: userInfo?.phone || '',
      customerAddress: userInfo?.address || localStorage.getItem('userLocation') || '',
      orders: Object.values(ordersByCook),
      total: getCartTotal() + 20, // + التوصيل
      orderDate: new Date().toISOString(),
      status: 'pending'
    };

    // حفظ الطلب في localStorage
    const updatedOrders = [...orders, mainOrder];
    setOrders(updatedOrders);
    localStorage.setItem('allOrders', JSON.stringify(updatedOrders));

    // حفظ الطلب للمستخدم
    const updatedUserOrders = [...userOrders, mainOrder];
    setUserOrders(updatedUserOrders);
    localStorage.setItem('userOrders', JSON.stringify(updatedUserOrders));

    // إرسال إشعار للطباخين (هانعملها بعدين)
    notifyCooks(mainOrder);

    return mainOrder;
  };

  // إشعار الطباخين (مؤقتاً هنخزن في localStorage)
  const notifyCooks = (order) => {
    // كل طباخ ياخد الطلبات بتاعته
    order.orders.forEach(cookOrder => {
      const cookOrders = JSON.parse(localStorage.getItem(`cookOrders_${cookOrder.cookId}`) || '[]');
      cookOrders.push({
        ...cookOrder,
        mainOrderId: order.id,
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        customerAddress: order.customerAddress
      });
      localStorage.setItem(`cookOrders_${cookOrder.cookId}`, JSON.stringify(cookOrders));
    });
  };

  // جلب طلبات المستخدم
  const getUserOrders = () => {
    return userOrders;
  };

  // جلب طلبات طباخ معين
  const getCookOrders = (cookId) => {
    const cookOrders = JSON.parse(localStorage.getItem(`cookOrders_${cookId}`) || '[]');
    return cookOrders;
  };

  // تحديث حالة طلب طباخ
  const updateCookOrderStatus = (cookId, mainOrderId, newStatus) => {
    // تحديث في orders بتاعة الطباخ
    const cookOrders = JSON.parse(localStorage.getItem(`cookOrders_${cookId}`) || '[]');
    const updatedCookOrders = cookOrders.map(order => 
      order.mainOrderId === mainOrderId ? { ...order, status: newStatus } : order
    );
    localStorage.setItem(`cookOrders_${cookId}`, JSON.stringify(updatedCookOrders));

    // تحديث في allOrders
    const allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
    const updatedAllOrders = allOrders.map(order => {
      if (order.id === mainOrderId) {
        const updatedCookOrdersList = order.orders.map(cookOrder =>
          cookOrder.cookId === cookId ? { ...cookOrder, status: newStatus } : cookOrder
        );
        return { ...order, orders: updatedCookOrdersList };
      }
      return order;
    });
    localStorage.setItem('allOrders', JSON.stringify(updatedAllOrders));
    setOrders(updatedAllOrders);

    // تحديث في userOrders
    const userOrdersList = JSON.parse(localStorage.getItem('userOrders') || '[]');
    const updatedUserOrders = userOrdersList.map(order => {
      if (order.id === mainOrderId) {
        const updatedCookOrdersList = order.orders.map(cookOrder =>
          cookOrder.cookId === cookId ? { ...cookOrder, status: newStatus } : cookOrder
        );
        return { ...order, orders: updatedCookOrdersList };
      }
      return order;
    });
    localStorage.setItem('userOrders', JSON.stringify(updatedUserOrders));
    setUserOrders(updatedUserOrders);
  };

  // جلب حالة الطلب للمستخدم
  const getOrderStatus = (orderId) => {
    const order = userOrders.find(o => o.id === orderId);
    return order;
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      orders,
      userOrders,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount,
      createOrder,
      getUserOrders,
      getCookOrders,
      updateCookOrderStatus,
      getOrderStatus
    }}>
      {children}
    </CartContext.Provider>
  );
};