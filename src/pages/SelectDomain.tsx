import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Brain, 
  Wifi, 
  Cloud, 
  Smartphone, 
  Shield, 
  BarChart3, 
  Network, 
  Cpu, 
  ArrowRight 
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const SelectDomain = () => {
  const navigate = useNavigate();

  const domains = [
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Intelligent systems, predictive analytics, computer vision, NLP projects",
      headerColor: "bg-blue-600"
    },
    {
      icon: Wifi,
      title: "IoT & Embedded Systems", 
      description: "Smart devices, sensor networks, automation, real-time monitoring",
      headerColor: "bg-emerald-600"
    },
    {
      icon: Cloud,
      title: "Cloud Computing",
      description: "AWS, Azure, distributed systems, microservices architecture",
      headerColor: "bg-cyan-600"
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "React, Flutter, full-stack development, responsive designs",
      headerColor: "bg-purple-600"
    },
    {
      icon: Shield,
      title: "Cybersecurity & Blockchain",
      description: "Security protocols, encryption, smart contracts, decentralized apps",
      headerColor: "bg-orange-600"
    },
    {
      icon: BarChart3,
      title: "Data Science & Analytics",
      description: "Big data processing, visualization, statistical analysis, insights",
      headerColor: "bg-indigo-600"
    },
    {
      icon: Network,
      title: "Networking & Communication",
      description: "Network protocols, wireless systems, communication frameworks",
      headerColor: "bg-teal-600"
    },
    {
      icon: Cpu,
      title: "Mechanical / ECE Projects",
      description: "Hardware integration, control systems, signal processing",
      headerColor: "bg-rose-600"
    }
  ];

  const handleDomainSelect = (domainTitle: string) => {
    navigate(`/projects/domain/${encodeURIComponent(domainTitle)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Select Your Project Domain
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the domain that interests you most. Fill out the form to get your FREE PDF with 20+ project ideas! 🚀
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {domains.map((domain) => (
            <Card 
              key={domain.title}
              className="h-full cursor-pointer border-0 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white group"
              onClick={() => handleDomainSelect(domain.title)}
            >
              <div className={`${domain.headerColor} p-6 flex items-center justify-center`}>
                <domain.icon className="h-10 w-10 text-white" strokeWidth={2} />
              </div>
              
              <CardContent className="p-6 bg-white">
                <CardTitle className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {domain.title}
                </CardTitle>
                
                <CardDescription className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {domain.description}
                </CardDescription>
                
                <Button 
                  variant="ghost" 
                  className="w-full text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 group/btn font-medium justify-start"
                >
                  Get FREE PDF
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default SelectDomain;

