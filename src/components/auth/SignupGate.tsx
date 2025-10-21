import React, { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

interface SignupGateProps {
  children: React.ReactNode;
  targetPath?: string;
}

const SignupGate: React.FC<SignupGateProps> = ({ children, targetPath }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to register page with return path
  useEffect(() => {
    if (!isAuthenticated) {
      const redirectPath = targetPath || location.pathname;
      navigate('/register', { 
        state: { from: redirectPath } 
      });
    }
  }, [navigate, targetPath, location.pathname, isAuthenticated]);

  // If user is authenticated, show the protected content
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // Show loading while redirecting
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-100 p-4">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Redirecting to signup...</p>
      </div>
    </div>
  );
};

export default SignupGate;
