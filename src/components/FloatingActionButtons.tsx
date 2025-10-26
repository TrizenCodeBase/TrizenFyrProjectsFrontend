import React from 'react';
import { Phone } from 'lucide-react';

const FloatingActionButtons = () => {
  return (
    <>
      {/* Call Floating Button - Bottom Left */}
      <a
        href="tel:+918639648822"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
        aria-label="Call Support"
      >
        <Phone className="h-7 w-7" />
        
        {/* Tooltip */}
        <div className="absolute left-full ml-3 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          Call Support
          <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-r-4 border-r-gray-900 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
        </div>
      </a>
    </>
  );
};

export default FloatingActionButtons;
