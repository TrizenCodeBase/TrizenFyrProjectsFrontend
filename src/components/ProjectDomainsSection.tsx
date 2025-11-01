import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Brain, 
  Wifi, 
  Cloud, 
  Smartphone, 
  Shield, 
  BarChart3, 
  Network, 
  Cpu,
  ArrowRight,
  Lightbulb
} from "lucide-react";
import { analyticsService } from "@/services/analyticsService";
import { useAuth } from "@/contexts/AuthContext";
import CustomProblemStatementModal from "./CustomProblemStatementModal";
import { useState } from "react";

const ProjectDomainsSection = () => {
  const { user } = useAuth();
  const [customModalOpen, setCustomModalOpen] = useState(false);

  // Track domain clicks for analytics
  const handleDomainClick = async (domainTitle: string) => {
    await analyticsService.trackDomainClick(domainTitle, user?.id);
  };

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

  return (
    <section id="project-domains" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50/50">
      <div className="container mx-auto px-6">
        {/* Section Header - Enhanced */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Project Domains
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Explore cutting-edge technology domains and find the perfect project that aligns with your career goals
          </p>
        </div>

        {/* Domains Grid - Professional Layout */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {domains.map((domain, index) => {
            return (
              <Link 
                key={domain.title} 
                to={`/projects/domain/${encodeURIComponent(domain.title)}`}
                onClick={() => handleDomainClick(domain.title)}
                className="group"
              >
                <Card 
                  className="h-full cursor-pointer border-0 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white group"
                >
                  {/* Colored Header Section */}
                  <div className={`${domain.headerColor} p-6 flex items-center justify-center`}>
                    <domain.icon className="h-10 w-10 text-white" strokeWidth={2} />
                  </div>
                  
                  {/* White Body Section */}
                  <CardContent className="p-6 bg-white">
                    {/* Title */}
                    <CardTitle className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
                      {domain.title}
                    </CardTitle>
                    
                    {/* Description */}
                    <CardDescription className="text-gray-600 mb-6 leading-relaxed text-sm">
                      {domain.description}
                    </CardDescription>
                    
                    {/* CTA Button - Subtle and Clean */}
                    <Button 
                      variant="ghost" 
                      className="w-full text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 group/btn font-medium justify-start"
                    >
                      Explore Projects
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Custom Problem Statement CTA Banner */}
        <div className="mt-16 max-w-4xl mx-auto px-4 md:px-0">
          <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-2 border-primary/30 shadow-elegant overflow-hidden">
            <CardContent className="p-6 sm:p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg">
                    <Lightbulb className="h-7 w-7 md:h-8 md:w-8 text-primary-foreground" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left w-full">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 break-words">
                    Have Your Own Project Idea?
                  </h3>
                  <p className="text-gray-600 mb-5 text-sm sm:text-base leading-relaxed break-words hyphens-auto">
                    Don't see what you're looking for? Submit your custom problem statement and we'll help bring your unique project to life with expert guidance and implementation.
                  </p>
                  <div className="w-full">
                    <CustomProblemStatementModal 
                      open={customModalOpen}
                      onOpenChange={setCustomModalOpen}
                      trigger={
                        <Button 
                          size="lg" 
                          className="w-full sm:w-auto bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-lg hover:shadow-xl px-4 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold transition-all duration-300 group"
                        >
                          <Lightbulb className="mr-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:scale-110 flex-shrink-0" />
                          <span className="break-words">Submit Your Custom Problem Statement</span>
                          <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1 flex-shrink-0" />
                        </Button>
                      }
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action - Enhanced */}
        <div className="text-center mt-8 sm:mt-12 px-4 md:px-0">
          <p className="text-gray-600 mb-6 text-sm sm:text-base break-words px-2">
            Can't find your domain? Contact us to discuss your project requirements. Call us at +91 8639648822.
          </p>
          {/* <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl px-8 py-6 text-base font-semibold transition-all duration-300"
          >
            View All Domains
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button> */}
        </div>
      </div>
    </section>
  );
};

export default ProjectDomainsSection;