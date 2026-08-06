import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { resolveApiBaseUrl } from '@/lib/apiBaseUrl';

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
      // Use production backend URL
      const API_BASE_URL = resolveApiBaseUrl(import.meta.env.VITE_API_URL);
      
      console.log('🌐 API URL:', API_BASE_URL);
      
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
        console.error('❌ API Error:', errorData);
        
        // Handle validation errors specifically
        if (response.status === 400 && errorData.errors) {
          const validationErrors = Object.values(errorData.errors).join(', ');
          throw new Error(`Validation Error: ${validationErrors}`);
        }
        
        throw new Error(errorData.message || 'Failed to submit lead');
      }

      const result = await response.json();
      console.log('✅ Lead captured successfully:', result);
      
      // Show generic success message for all submissions
      alert('Thanks for your interest, we will get back to you');
      
    } catch (error) {
      console.error('Error submitting lead:', error);
      
      // Show specific error message to user
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Error: ${errorMessage}`);
      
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
