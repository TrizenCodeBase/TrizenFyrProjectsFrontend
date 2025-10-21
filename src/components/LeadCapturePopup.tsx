import React, { useState, useEffect } from 'react';
import { X, User, Mail, Phone, Globe, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface LeadCapturePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: LeadData) => void;
}

interface LeadData {
  name: string;
  email: string;
  phone: string;
  college: string;
}

const colleges = [
  'IIT Delhi', 'IIT Bombay', 'IIT Madras', 'IIT Kanpur', 'IIT Kharagpur',
  'IIT Roorkee', 'IIT Guwahati', 'IIT Hyderabad', 'IIT Indore', 'IIT Ropar',
  'NIT Trichy', 'NIT Warangal', 'NIT Surathkal', 'NIT Calicut', 'NIT Durgapur',
  'BITS Pilani', 'BITS Goa', 'BITS Hyderabad', 'VIT Vellore', 'SRM University',
  'Anna University', 'Jadavpur University', 'Delhi Technological University',
  'Netaji Subhas Institute of Technology', 'Other'
];

export const LeadCapturePopup: React.FC<LeadCapturePopupProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    email: '',
    phone: '',
    college: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<LeadData>>({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Partial<LeadData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.college) {
      newErrors.college = 'Please select your college';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        college: ''
      });
      onClose();
    } catch (error) {
      console.error('Error submitting lead:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof LeadData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Popup */}
      <div className="relative w-full max-w-4xl mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[500px]">
          {/* Left Side - Promotional */}
          <div className="w-full md:w-1/2 bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-700 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 right-10 w-32 h-32 bg-indigo-400 rounded-full blur-3xl" />
              <div className="absolute bottom-20 left-10 w-24 h-24 bg-indigo-300 rounded-full blur-2xl" />
            </div>
            
            <div className="relative z-10 p-6 md:p-8 flex flex-col justify-between text-white">
              <div>
                <div className="flex items-center mb-4 md:mb-6">
                  <img 
                    src="/lovable-uploads/5388c539-cddb-44b2-8ad4-a1b8cfd37341.png" 
                    alt="Trizen Logo" 
                    className="w-10 h-10 md:w-12 md:h-12 mr-3 md:mr-4"
                  />
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">TRIZEN</h3>
                    <p className="text-xs md:text-sm text-indigo-200">ENGINEERING THE FUTURE</p>
                  </div>
                </div>
                
                <div className="mb-6 md:mb-8">
                  <h1 className="text-2xl md:text-4xl font-bold mb-2">
                    Build <span className="text-indigo-300">INNOVATIVE</span> Solutions
                  </h1>
                  <p className="text-base md:text-lg text-indigo-100 mb-4 md:mb-6">
                    With Trizen Engineering Projects
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-indigo-300 rounded-full" />
                  <span className="text-xs md:text-sm">Cutting-Edge Technology Projects</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-indigo-300 rounded-full" />
                  <span className="text-xs md:text-sm">Expert Engineering Mentorship</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-indigo-300 rounded-full" />
                  <span className="text-xs md:text-sm">Real-World Industry Experience</span>
                </div>
              </div>
              
              <div className="text-xs text-indigo-200 mt-4 md:mt-6">
                *Terms & Conditions Apply
              </div>
            </div>
          </div>
          
          {/* Right Side - Form */}
          <div className="w-full md:w-1/2 p-6 md:p-8">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 bg-indigo-100 hover:bg-indigo-200 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-indigo-600" />
            </button>
            
            <div className="max-w-sm mx-auto">
              <div className="text-center mb-6 md:mb-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  Start Your Engineering Journey
                </h2>
                <p className="text-sm md:text-base text-gray-600">
                  Join our community of innovative engineers and build the future
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Your Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name..."
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`pl-10 ${errors.name ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-sm text-red-500">{errors.name}</p>
                  )}
                </div>
                
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Your E-Mail ID
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your e-mail..."
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
                
                {/* Phone Field */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    Your Mobile Number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number..."
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-sm text-red-500">{errors.phone}</p>
                  )}
                </div>
                
                {/* College Field */}
                <div className="space-y-2">
                  <Label htmlFor="college" className="text-sm font-medium text-gray-700">
                    Your College Name
                  </Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
                    <Select
                      value={formData.college}
                      onValueChange={(value) => handleInputChange('college', value)}
                    >
                      <SelectTrigger className={`pl-10 ${errors.college ? 'border-red-500' : ''}`}>
                        <SelectValue placeholder="Select Your College" />
                      </SelectTrigger>
                      <SelectContent>
                        {colleges.map((college) => (
                          <SelectItem key={college} value={college}>
                            {college}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {errors.college && (
                    <p className="text-sm text-red-500">{errors.college}</p>
                  )}
                </div>
                
                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send className="w-4 h-4" />
                      <span>JOIN TRIZEN COMMUNITY</span>
                    </div>
                  )}
                </Button>
                
                <p className="text-xs text-gray-500 text-center">
                  *All information provided will be kept confidential.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
