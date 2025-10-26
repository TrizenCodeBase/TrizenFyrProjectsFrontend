import React, { useState, useEffect } from 'react';
import { X, User, Mail, Phone, Building, Send, Globe, GraduationCap, Code } from 'lucide-react';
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
  otherCollege?: string;
  qualification: string;
  domain: string;
}

const colleges = [
  'IIT Delhi', 'IIT Bombay', 'IIT Madras', 'IIT Kanpur', 'IIT Kharagpur',
  'IIT Roorkee', 'IIT Guwahati', 'IIT Hyderabad', 'IIT Indore', 'IIT Ropar',
  'NIT Trichy', 'NIT Warangal', 'NIT Surathkal', 'NIT Calicut', 'NIT Durgapur',
  'BITS Pilani', 'BITS Goa', 'BITS Hyderabad', 'VIT Vellore', 'SRM University',
  'Anna University', 'Jadavpur University', 'Delhi Technological University',
  'Netaji Subhas Institute of Technology', 'Other'
];

const qualifications = [
  'B.Tech/B.E.', 'M.Tech/M.E.', 'B.Sc.', 'M.Sc.', 'BBA', 'MBA', 
  'BCA', 'MCA', 'B.Com', 'M.Com', 'Diploma', 'Ph.D.', 'Other'
];

const domains = [
  'Computer Science', 'Electronics & Communication', 'Mechanical', 'Civil', 
  'Electrical', 'Information Technology', 'Aerospace', 'Chemical', 
  'Biotechnology', 'Data Science', 'Artificial Intelligence', 'Machine Learning',
  'Cybersecurity', 'Cloud Computing', 'Mobile App Development', 'Web Development',
  'IoT', 'Blockchain', 'Robotics', 'Other'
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
    college: '',
    otherCollege: '',
    qualification: '',
    domain: ''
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
      newErrors.email = 'Please enter a valid email address (e.g., user@example.com)';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number (e.g., 9876543210)';
    }

    if (!formData.college) {
      newErrors.college = 'Please select your college';
    } else if (formData.college === 'Other' && !formData.otherCollege?.trim()) {
      newErrors.otherCollege = 'Please enter your college name';
    }

    if (!formData.qualification) {
      newErrors.qualification = 'Please select your qualification';
    }

    if (!formData.domain) {
      newErrors.domain = 'Please select your domain';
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
        college: '',
        otherCollege: '',
        qualification: '',
        domain: ''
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
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Popup */}
      <div className="relative w-full max-w-5xl mx-4 my-4 md:my-8 bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[450px] max-h-[90vh] md:max-h-[80vh]">
          {/* Left Side - Promotional */}
          <div className="w-full md:w-2/5 bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-700 relative overflow-hidden min-h-[200px] md:min-h-[450px]">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 right-10 w-32 h-32 bg-indigo-400 rounded-full blur-3xl" />
              <div className="absolute bottom-20 left-10 w-24 h-24 bg-indigo-300 rounded-full blur-2xl" />
            </div>
            
            <div className="relative z-10 p-4 md:p-6 flex flex-col justify-between text-white h-full">
              <div>
                <div className="flex items-center mb-3">
                  <img 
                    src="/lovable-uploads/5388c539-cddb-44b2-8ad4-a1b8cfd37341.png" 
                    alt="Trizen Logo" 
                    className="w-8 h-8 md:w-10 md:h-10 mr-2 md:mr-3"
                  />
                  <div>
                    <h3 className="text-base md:text-lg font-bold">TRIZEN</h3>
                    <p className="text-xs text-indigo-200">ENGINEERING THE FUTURE</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h1 className="text-xl md:text-2xl font-bold mb-2">
                    Build <span className="text-indigo-300">INNOVATIVE</span> Solutions
                  </h1>
                  <p className="text-sm md:text-base text-indigo-100 mb-3">
                    With Trizen Engineering Projects
                  </p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full" />
                  <span className="text-xs">Cutting-Edge Technology Projects</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full" />
                  <span className="text-xs">Expert Engineering Mentorship</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full" />
                  <span className="text-xs">Real-World Industry Experience</span>
                </div>
              </div>
              
              <div className="text-xs text-indigo-200 mt-3">
                *Terms & Conditions Apply
              </div>
            </div>
          </div>
          
          {/* Right Side - Form */}
          <div className="w-full md:w-3/5 p-4 md:p-6 overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-6 h-6 bg-indigo-100 hover:bg-indigo-200 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <X className="w-3 h-3 text-indigo-600" />
            </button>
            
            <div className="max-w-lg mx-auto pt-2">
              <div className="text-center mb-4">
                <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
                  Start Your Engineering Journey
                </h2>
                <p className="text-xs md:text-sm text-gray-600">
                  Join our community of innovative engineers and build the future
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-3 pb-4">
                {/* First Row - Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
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
                      <p className="text-xs text-red-500">{errors.name}</p>
                  )}
                </div>
                
                  <div className="space-y-1">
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
                      <p className="text-xs text-red-500">{errors.email}</p>
                  )}
                  </div>
                </div>
                
                {/* Second Row - Phone and College */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    Your Mobile Number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.phone && (
                      <p className="text-xs text-red-500">{errors.phone}</p>
                  )}
                </div>
                
                  <div className="space-y-1">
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
                      <SelectContent className="max-h-60">
                        {colleges.map((college) => (
                          <SelectItem 
                            key={college} 
                            value={college}
                            className={college === 'Other' ? 'font-semibold text-indigo-600 border-t border-gray-200 mt-1 pt-2' : ''}
                          >
                            {college}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {errors.college && (
                      <p className="text-xs text-red-500">{errors.college}</p>
                    )}
                    
                    {/* Other College Input - Only show when "Other" is selected */}
                    {formData.college === 'Other' && (
                      <div className="mt-1">
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input
                            type="text"
                            placeholder="Enter your college name..."
                            value={formData.otherCollege || ''}
                            onChange={(e) => handleInputChange('otherCollege', e.target.value)}
                            className={`pl-10 ${errors.otherCollege ? 'border-red-500' : ''}`}
                          />
                        </div>
                        {errors.otherCollege && (
                          <p className="text-xs text-red-500 mt-1">{errors.otherCollege}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Third Row - Qualification and Domain */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="qualification" className="text-sm font-medium text-gray-700">
                      Select Qualification
                    </Label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
                      <Select
                        value={formData.qualification}
                        onValueChange={(value) => handleInputChange('qualification', value)}
                      >
                        <SelectTrigger className={`pl-10 ${errors.qualification ? 'border-red-500' : ''}`}>
                          <SelectValue placeholder="Select Qualification" />
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {qualifications.map((qualification) => (
                            <SelectItem 
                              key={qualification} 
                              value={qualification}
                              className={qualification === 'Other' ? 'font-semibold text-indigo-600 border-t border-gray-200 mt-1 pt-2' : ''}
                            >
                              {qualification}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {errors.qualification && (
                      <p className="text-xs text-red-500">{errors.qualification}</p>
                    )}
                  </div>
                  
                  <div className="space-y-1">
                    <Label htmlFor="domain" className="text-sm font-medium text-gray-700">
                      Select Domain
                    </Label>
                    <div className="relative">
                      <Code className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
                      <Select
                        value={formData.domain}
                        onValueChange={(value) => handleInputChange('domain', value)}
                      >
                        <SelectTrigger className={`pl-10 ${errors.domain ? 'border-red-500' : ''}`}>
                          <SelectValue placeholder="Select Domain" />
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {domains.map((domain) => (
                            <SelectItem 
                              key={domain} 
                              value={domain}
                              className={domain === 'Other' ? 'font-semibold text-indigo-600 border-t border-gray-200 mt-1 pt-2' : ''}
                            >
                              {domain}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {errors.domain && (
                      <p className="text-xs text-red-500">{errors.domain}</p>
                    )}
                  </div>
                </div>
                
                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50 text-sm"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send className="w-3 h-3" />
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
