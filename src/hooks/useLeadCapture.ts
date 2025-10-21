import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface LeadData {
  name: string;
  email: string;
  phone: string;
  college: string;
}

export const useLeadCapture = () => {
  const { user } = useAuth();
  const [showPopup, setShowPopup] = useState(false);
  const [hasShownPopup, setHasShownPopup] = useState(false);

  // Check if user has already seen the popup
  useEffect(() => {
    const popupShown = localStorage.getItem('lead-capture-shown');
    if (popupShown === 'true') {
      setHasShownPopup(true);
    }
  }, []);

  // Show popup logic
  useEffect(() => {
    // Don't show popup if:
    // 1. User is logged in
    // 2. Popup has already been shown
    // 3. User is on login/register pages
    if (user || hasShownPopup) {
      return;
    }

    // Check if user is on auth pages
    const currentPath = window.location.pathname;
    const authPages = ['/login', '/register', '/auth'];
    if (authPages.some(page => currentPath.includes(page))) {
      return;
    }

    // Show popup after a short delay
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 2000); // 2 second delay

    return () => clearTimeout(timer);
  }, [user, hasShownPopup]);

  const handleClose = () => {
    setShowPopup(false);
    // Mark popup as shown for this session
    localStorage.setItem('lead-capture-shown', 'true');
    setHasShownPopup(true);
  };

  const handleSubmit = async (data: LeadData) => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://trizenfypcmsbackend.llp.trizenventures.com/api/v1';
      
      const response = await fetch(`${API_BASE_URL}/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          source: 'website_popup'
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to submit lead');
      }

      const result = await response.json();
      console.log('✅ Lead captured successfully:', result);
      
      // Show success message
      alert('Thank you for your interest! We\'ll get back to you soon.');
      
    } catch (error) {
      console.error('Error submitting lead:', error);
      alert('Sorry, there was an error submitting your information. Please try again.');
      throw error;
    }
  };

  const resetPopup = () => {
    localStorage.removeItem('lead-capture-shown');
    setHasShownPopup(false);
    setShowPopup(false);
  };

  return {
    showPopup,
    handleClose,
    handleSubmit,
    resetPopup
  };
};
