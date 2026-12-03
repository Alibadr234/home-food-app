import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';
import cooksData from '../data/cooks.json';

const CookContext = createContext();

export const useCook = () => {
  const context = useContext(CookContext);
  if (!context) {
    throw new Error('useCook must be used within a CookProvider');
  }
  return context;
};

export const CookProvider = ({ children }) => {
  const [currentCook, setCurrentCook] = useState(null);
  const [cookProducts, setCookProducts] = useState([]);
  const [cookOrders, setCookOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // تحميل بيانات الطباخ عند تسجيل الدخول
  useEffect(() => {
    if (currentCook) {
      loadCookData(currentCook.id);
    }
  }, [currentCook]);

  const loadCookData = (cookId) => {
    // Load products
    const products = cooksData.products.filter(p => p.cookId === cookId);
    setCookProducts(products);

    // Load orders
    const orders = cooksData.orders.filter(o => o.cookId === cookId);
    setCookOrders(orders);
  };

  const cookLogin = (email, password) => {
    setLoading(true);
    try {
      // البحث عن الطباخ في البيانات
      const cook = cooksData.cooks.find(c => c.email === email && c.password === password);
      
      if (cook) {
        setCurrentCook(cook);
        localStorage.setItem('currentCook', JSON.stringify(cook));
        toast.success(`مرحباً ${cook.name}!`);
        return true;
      } else {
        toast.error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        return false;
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء تسجيل الدخول');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const cookLogout = () => {
    setCurrentCook(null);
    setCookProducts([]);
    setCookOrders([]);
    localStorage.removeItem('currentCook');
    toast.success('تم تسجيل الخروج بنجاح');
  };

  // إضافة منتج جديد
  const addProduct = (productData) => {
    const newProduct = {
      id: Date.now(),
      cookId: currentCook.id,
      ...productData,
      available: true,
      rating: 0
    };

    const updatedProducts = [...cookProducts, newProduct];
    setCookProducts(updatedProducts);
    
    // هنا هنضيف API بعدين
    toast.success('تم إضافة المنتج بنجاح');
  };

  // تعديل منتج
  const updateProduct = (productId, updatedData) => {
    const updatedProducts = cookProducts.map(p => 
      p.id === productId ? { ...p, ...updatedData } : p
    );
    setCookProducts(updatedProducts);
    toast.success('تم تحديث المنتج بنجاح');
  };

  // حذف منتج
  const deleteProduct = (productId) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      const updatedProducts = cookProducts.filter(p => p.id !== productId);
      setCookProducts(updatedProducts);
      toast.success('تم حذف المنتج بنجاح');
    }
  };

  // تحديث حالة الطلب
  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = cookOrders.map(o => 
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    setCookOrders(updatedOrders);
    
    let statusMessage = '';
    switch(newStatus) {
      case 'preparing': statusMessage = 'جاري التحضير'; break;
      case 'ready': statusMessage = 'الطلب جاهز'; break;
      case 'delivered': statusMessage = 'تم التوصيل'; break;
      default: statusMessage = 'قيد الانتظار';
    }
    
    toast.success(`تم تحديث حالة الطلب إلى: ${statusMessage}`);
  };

  // إحصائيات الطباخ
  const getCookStats = () => {
    const totalOrders = cookOrders.length;
    const pendingOrders = cookOrders.filter(o => o.status === 'pending').length;
    const preparingOrders = cookOrders.filter(o => o.status === 'preparing').length;
    const readyOrders = cookOrders.filter(o => o.status === 'ready').length;
    const deliveredOrders = cookOrders.filter(o => o.status === 'delivered').length;
    
    const totalRevenue = cookOrders.reduce((sum, order) => sum + order.total, 0);
    const todayRevenue = cookOrders
      .filter(o => new Date(o.orderDate).toDateString() === new Date().toDateString())
      .reduce((sum, order) => sum + order.total, 0);
    
    const totalProducts = cookProducts.length;
    const availableProducts = cookProducts.filter(p => p.available).length;

    return {
      totalOrders,
      pendingOrders,
      preparingOrders,
      readyOrders,
      deliveredOrders,
      totalRevenue,
      todayRevenue,
      totalProducts,
      availableProducts
    };
  };

  return (
    <CookContext.Provider value={{
      currentCook,
      cookProducts,
      cookOrders,
      loading,
      cookLogin,
      cookLogout,
      addProduct,
      updateProduct,
      deleteProduct,
      updateOrderStatus,
      getCookStats
    }}>
      {children}
    </CookContext.Provider>
  );
};