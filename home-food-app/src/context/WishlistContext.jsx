import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // تحميل المفضلة من localStorage عند بدء التشغيل
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (error) {
        console.error('Error parsing wishlist:', error);
      }
    }
  }, []);

  // حفظ المفضلة في localStorage عند التغيير
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // إضافة منتج للمفضلة
  const addToWishlist = useCallback((product) => {
    setWishlistItems(prev => {
      // لو المنتج موجود بالفعل، نرجعه زي ما هو
      if (prev.some(item => item.id === product.id)) {
        toast.error('المنتج موجود بالفعل في المفضلة', {
          id: 'wishlist-error' // منع تكرار نفس التحذير
        });
        return prev;
      }
      toast.success('تمت الإضافة إلى المفضلة ❤️', {
        id: 'wishlist-success',
        icon: '❤️'
      });
      return [...prev, product];
    });
  }, []);

  // إزالة منتج من المفضلة
  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems(prev => {
      const newList = prev.filter(item => item.id !== productId);
      toast.success('تمت الإزالة من المفضلة', {
        id: 'wishlist-remove'
      });
      return newList;
    });
  }, []);

  // التحقق إذا كان المنتج في المفضلة
  const isInWishlist = useCallback((productId) => {
    return wishlistItems.some(item => item.id === productId);
  }, [wishlistItems]);

  // تبديل حالة المنتج (إضافة/إزالة)
  const toggleWishlist = useCallback((product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }, [isInWishlist, removeFromWishlist, addToWishlist]);

  // مسح المفضلة بالكامل
  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
    toast.success('تم مسح المفضلة', {
      id: 'wishlist-clear'
    });
  }, []);

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      toggleWishlist,
      clearWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};