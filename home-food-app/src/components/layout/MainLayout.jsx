import React from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import BackToTop from '../BackToTop';
import '../../styles.css';

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <BottomNav />
      <BackToTop />
    </>
  );
};

export default MainLayout;