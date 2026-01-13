import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle, Users } from 'lucide-react';
import { API_BASE_URL } from '@/config/api';
import { useTodayLeadCount } from '@/hooks/useTodayLeadCount';

interface ProjectFunnelFormProps {
  domain: string;
  onSubmit: (data: any) => void;
}

const ProjectFunnelForm = ({ domain, onSubmit }: ProjectFunnelFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    college: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('https://wa.me/918247422730');
  const { todayCount, weekCount, loading } = useTodayLeadCount();

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required');
      return false;
    }
    if (!formData.phone.trim()) {
      setError('Phone number is required');
      return false;
    }
    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      setError('Please enter a valid 10-digit mobile number');
      return false;
    }
    if (!formData.college.trim()) {
      setError('College name is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('\n=== 📝 FRONTEND: Form Submission Started ===');
    console.log('Timestamp:', new Date().toISOString());
    console.log('Form Data:', {
      name: formData.name,
      phone: formData.phone,
      college: formData.college,
      domain: domain
    });
    
    if (!validateForm()) {
      console.log('❌ Form validation failed');
      return;
    }
    
    console.log('✅ Form validation passed');
    setIsSubmitting(true);
    setError('');
    
    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        college: formData.college,
        domain: domain,
        source: 'bulk_email_funnel'
      };
      
      console.log('\n[1/3] Sending request to backend...');
      console.log('API URL:', `${API_BASE_URL}/leads/project-funnel`);
      console.log('Payload:', JSON.stringify(payload, null, 2));
      
      const startTime = Date.now();
      const response = await fetch(`${API_BASE_URL}/leads/project-funnel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const duration = Date.now() - startTime;
      console.log(`[2/3] Response received (${duration}ms)`);
      console.log('Status:', response.status, response.statusText);
      
      const data = await response.json();
      console.log('Response data:', JSON.stringify(data, null, 2));
      
      if (!response.ok) {
        console.log('❌ Request failed:', data.error || 'Unknown error');
        throw new Error(data.error || 'Failed to submit form');
      }
      
      console.log('[3/3] Request successful!');
      console.log('✅ Lead created:', data.lead?.id);
      console.log('✅ WhatsApp link:', data.whatsappLink);
      console.log('=== ✅ FRONTEND: Form Submission Success ===\n');
      
      setSuccess(true);
      // Store WhatsApp link for display (use from response or fallback)
      const link = data.whatsappLink || 'https://wa.me/918247422730';
      setWhatsappLink(link);
      setTimeout(() => {
        onSubmit({ ...data, whatsappLink: link });
      }, 1500);
    } catch (err: any) {
      console.error('\n=== ❌ FRONTEND: Form Submission Error ===');
      console.error('Error:', err.message);
      console.error('Stack:', err.stack);
      console.error('==========================================\n');
      setError(err.message || 'Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // if (success) {
  //   return (
  //     <Card className="border-green-200 bg-green-50">
  //       <CardContent className="p-6 text-center">
  //         <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
  //         <h3 className="text-xl font-bold text-green-800 mb-2">Form Submitted Successfully! 🎉</h3>
  //         <p className="text-gray-700 mb-2">
  //           Your details have been saved! Click below to contact us on WhatsApp and get your FREE PDF! 📱
  //         </p>
          
  //         {/* Social Proof with Real Count */}
  //         <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-4">
  //           <div className="flex items-center justify-center gap-2 text-blue-700 text-xs">
  //             <Users className="h-3 w-3" />
  //             {loading ? (
  //               <span>Loading...</span>
  //             ) : (
  //               <>
  //                 <span className="font-bold">{todayCount || 0} students</span>
  //                 <span>claimed their PDF today!</span>
  //               </>
  //             )}
  //           </div>
  //           {!loading && weekCount && (
  //             <div className="text-xs text-blue-600 mt-1">
  //               {weekCount} students this week! 🎉
  //             </div>
  //           )}
  //         </div>
          
  //         <Button 
  //           asChild
  //           className="bg-green-500 hover:bg-green-600 text-white w-full mb-4"
  //           size="lg"
  //         >
  //           <a 
  //             href={whatsappLink} 
  //             target="_blank" 
  //             rel="noopener noreferrer"
  //             className="flex items-center justify-center gap-2"
  //           >
  //             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
  //               <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.13-.133.297-.297.446-.446.149-.148.198-.248.298-.413.099-.165.05-.31-.025-.446-.075-.136-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  //             </svg>
  //             Contact Us on WhatsApp
  //           </a>
  //         </Button>
  //         <p className="text-sm text-gray-600">
  //           Click to start a chat with us on WhatsApp! 💬
  //         </p>
  //       </CardContent>
  //     </Card>
  //   );
  // }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Get Your FREE {domain} Projects PDF</CardTitle>
        
        {/* Social Proof with Real Count */}
        <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
          <Users className="h-4 w-4 text-blue-500" />
          {loading ? (
            <span>Loading...</span>
          ) : (
            <>
              <span><strong className="text-blue-600">{todayCount || 0} students</strong> got their PDF today!</span>
            </>
          )}
        </div>
        {!loading && weekCount && (
          <div className="text-xs text-gray-500 mt-1">
            {weekCount} students this week! 🎉
          </div>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="9876543210"
              maxLength={10}
              required
            />
          </div>
          
          <div>
            <Label htmlFor="college">College Name *</Label>
            <Input
              id="college"
              value={formData.college}
              onChange={(e) => handleChange('college', e.target.value)}
              placeholder="Enter your college name"
              required
            />
          </div>
          
          {error && (
            <div className="text-red-600 text-sm">{error}</div>
          )}
          
          <Button 
            type="submit" 
            className="w-full" 
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              'Get PDF via WhatsApp'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProjectFunnelForm;

