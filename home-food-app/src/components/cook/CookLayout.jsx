import React from 'react';
import { Navigate } from 'react-router-dom';
import { useCook } from '../../context/CookContext';
import CookSidebar from './CookSidebar';

const CookLayout = ({ children }) => {
  const { currentCook } = useCook();

  if (!currentCook) {
    return <Navigate to="/cook/login" />;
  }

  return (
    <div className="cook-dashboard">
      <CookSidebar />
      {children}
    </div>
  );
};

export default CookLayout;