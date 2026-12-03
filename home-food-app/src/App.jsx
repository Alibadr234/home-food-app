import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { CookProvider } from './context/CookContext';
import { WishlistProvider } from './context/WishlistContext';
import MainLayout from './components/layout/MainLayout';
import LocationPicker from './components/location/LocationPicker';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './components/cart/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Search from './pages/Search';
import Wishlist from './pages/Wishlist';
import MyOrders from './pages/MyOrders';
import OrderTracking from './pages/OrderTracking';

// Cook Pages
import CookLogin from './pages/cook/CookLogin';
import CookLayout from './components/cook/CookLayout';
import CookDashboard from './pages/cook/CookDashboard';
import CookProducts from './pages/cook/CookProducts';
import CookOrders from './pages/cook/CookOrders';
import CookPage from './pages/CookPage';

import './styles.css';

function App() {
  const hasLocation = localStorage.getItem('userLocation');

  return (
    <Router>
        <AuthProvider>
          <CartProvider>
            <CookProvider>
              <WishlistProvider>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/location" element={<LocationPicker />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  
                  {/* Cook Routes */}
                  <Route path="/cook/login" element={<CookLogin />} />
                  <Route path="/cook" element={<CookLayout />}>
                    <Route path="dashboard" element={<CookDashboard />} />
                    <Route path="products" element={<CookProducts />} />
                    <Route path="orders" element={<CookOrders />} />
                  </Route>

                  {/* Main App Routes */}
                  <Route
                    path="/*"
                    element={
                      hasLocation ? (
                        <MainLayout>
                          <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/product/:id" element={<ProductDetails />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/search" element={<Search />} />
                            <Route path="/wishlist" element={<Wishlist />} />
                            <Route path="/my-orders" element={<MyOrders />} />
                            <Route path="/order-tracking/:orderId" element={<OrderTracking />} />
                            <Route path="/cook/:cookId" element={<CookPage />} />
                          </Routes>
                        </MainLayout>
                      ) : (
                        <LocationPicker />
                      )
                    }
                  />
                </Routes>
              </WishlistProvider>
            </CookProvider>
          </CartProvider>
        </AuthProvider>
    </Router>
  );
}

export default App;