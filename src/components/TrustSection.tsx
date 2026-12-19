import { Lightbulb, FileText, HeadphonesIcon, Clock, Shield, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TrustSection = () => {
  const trustPoints = [
    {
      icon: Lightbulb,
      title: "Innovative Project Ideas",
      description: "We have a team of experienced mentors who can provide guidance and support to students throughout the project.",
      bgColor: "bg-blue-500",
      iconColor: "text-blue-500"
    },
    {
      icon: Shield,
      title: "Guaranteed Satisfaction",
      description: "We offer a satisfaction guarantee, so students can be sure that they are getting the best possible service.",
      bgColor: "bg-emerald-500",
      iconColor: "text-emerald-500"
    },
    {
      icon: HeadphonesIcon,
      title: "On Demand Support",
      description: "TRIZEN is available 24/7 to provide students with support throughout their project journey.",
      bgColor: "bg-purple-500",
      iconColor: "text-purple-500"
    },
    {
      icon: Zap,
      title: "Customized Projects",
      description: "We provide custom tailored projects to fit your requirements and academic standards.",
      bgColor: "bg-orange-500",
      iconColor: "text-orange-500"
    },
    {
      icon: Clock,
      title: "On Time Delivery",
      description: "Thereby you can be assured of your submission with timely project completion.",
      bgColor: "bg-cyan-500",
      iconColor: "text-cyan-500"
    },
    {
      icon: FileText,
      title: "Complete Documentation",
      description: "Detailed reports, presentations, and comprehensive documentation for your project.",
      bgColor: "bg-indigo-500",
      iconColor: "text-indigo-500"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 tracking-tight">
            <span className="text-foreground">Why Choose </span>
            <span className="text-primary font-extrabold">TRIZEN</span>
            <span className="text-foreground"> for Your Academic Projects?</span>
          </h2>
          
          {/* Comprehensive Value Proposition - Like Competitor */}
          <div className="max-w-5xl mx-auto">
            <p className="text-base md:text-lg text-gray-700 leading-relaxed text-left md:text-justify mb-4">
              TRIZEN is the academic projects and technical education division of{" "}
              <a
                href="https://trizenventures.com?utm_source=chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Trizen Ventures
              </a>
              , focused on providing academic project guidance, research support,
              technical training, workshops, and internships for B.Tech, M.Tech,
              and PhD students.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed text-left md:text-justify">
              TRIZEN is your trusted partner for academic project support. Our team of engineering project consultants is dedicated to offering comprehensive guidance and practical recommendations tailored to your college projects. Beyond education, our services are designed to enhance your career growth by helping you apply knowledge effectively. At TRIZEN, we prioritize personalized interaction, ensuring our experts guide you in confidently putting theoretical concepts into practice. We are committed to meeting project deadlines and delivering solutions that align with students' unique requirements. Choosing TRIZEN as your academic partner ensures the success and impact of your assignments.
            </p>
          </div>
        </div>

        {/* Light, Clean Feature Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trustPoints.map((point, index) => (
              <Card 
                key={index}
                className="group relative bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                {/* Light Icon Section - Subtle Background */}
                <CardContent className="p-6">
                  {/* Small, Light Icon with Subtle Background */}
                  <div className={`mb-5 w-12 h-12 ${point.bgColor}/5 rounded-lg flex items-center justify-center`}>
                    <point.icon className={`h-6 w-6 ${point.iconColor}`} strokeWidth={2} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="font-bold text-foreground mb-3 text-lg group-hover:text-primary transition-colors">
                    {point.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {point.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;