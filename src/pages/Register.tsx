import React from 'react';
import Navigation from '@/components/Navigation';
import RegisterForm from '@/components/auth/RegisterForm';
import Footer from '@/components/Footer';

const Register: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center min-h-[60vh]">
          <RegisterForm />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Register;
