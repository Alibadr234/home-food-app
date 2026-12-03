import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // التحقق من وجود مستخدم مسجل دخوله في localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      // هنا هتضيف API حقيقي بعدين
      // حالياً هنستخدم بيانات وهمية
      if (email === 'test@test.com' && password === '123456') {
        const userData = {
          id: 1,
          name: 'أحمد محمد',
          email: 'test@test.com',
          phone: '01234567890',
          address: 'مدينة نصر، القاهرة'
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        toast.success('تم تسجيل الدخول بنجاح');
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

  const register = async (userData) => {
    try {
      setLoading(true);
      // هنا هتضيف API حقيقي بعدين
      const newUser = {
        id: Date.now(),
        ...userData
      };
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      toast.success('تم إنشاء الحساب بنجاح');
      return true;
    } catch (error) {
      toast.error('حدث خطأ أثناء إنشاء الحساب');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.success('تم تسجيل الخروج بنجاح');
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};