import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Headphones } from 'lucide-react';

const SocialMediaSidebar = () => {
  const socialLinks = [
    {
      name: 'Support',
      icon: Headphones,
      href: 'https://wa.me/918639648822',
      color: 'bg-green-500 hover:bg-green-600',
      label: 'WhatsApp Support'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://www.facebook.com/trizenventures/',
      color: 'bg-blue-600 hover:bg-blue-700',
      label: 'Facebook'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://www.instagram.com/trizenventures',
      color: 'bg-pink-600 hover:bg-pink-700',
      label: 'Instagram'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: '#',
      color: 'bg-red-600 hover:bg-red-700',
      label: 'YouTube'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/company/trizenventuresllp/',
      color: 'bg-blue-700 hover:bg-blue-800',
      label: 'LinkedIn'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://x.com/TrizenVenture',
      color: 'bg-sky-500 hover:bg-sky-600',
      label: 'Twitter'
    }
  ];

  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className="flex flex-col space-y-2">
        {socialLinks.map((social, index) => {
          const IconComponent = social.icon;
          return (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className={`
                w-8 h-8 ${social.color} rounded-lg 
                flex items-center justify-center text-white 
                transition-all duration-300 hover:scale-110 hover:shadow-lg
                group relative
              `}
            >
              <IconComponent className="h-4 w-4" />
              
              {/* Tooltip */}
              <div className="absolute right-full mr-3 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                {social.name}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-900 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default SocialMediaSidebar;
