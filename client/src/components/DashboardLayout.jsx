import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const DashboardLayout = ({ activeMenu, children }) => {
  const { user, loading } = useContext(UserContext);
  const navigate = useNavigate();

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
  if (!user) {
    navigate('/'); // redirect to landing page or login
    return null;
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f7ff 0%, #f0f4ff 40%, #f5f8ff 100%)' }}>
      <div className="container mx-auto pt-4 pb-8">{children}</div>
    </div>
  );
};

export default DashboardLayout;
