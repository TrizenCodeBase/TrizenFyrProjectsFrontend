import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, User, GraduationCap, Rocket, CheckCircle2, Clock, Shield, Zap, Lightbulb } from "lucide-react";
import { useState, useEffect } from "react";
import CustomProblemStatementModal from "./CustomProblemStatementModal";

const LeadCaptureSection = () => {
  const [socialProofs, setSocialProofs] = useState([
    { name: "Priya", action: "registered for AI & ML project" },
    { name: "Rahul", action: "started their IoT project" },
    { name: "Anjali", action: "got consultation for Data Science" },
    { name: "Karan", action: "requested Cloud Computing project" },
  ]);

  const [currentProof, setCurrentProof] = useState(0);
  const [customModalOpen, setCustomModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProof((prev) => (prev + 1) % socialProofs.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [socialProofs.length]);

  const domains = [
    "AI & Machine Learning",
    "IoT & Embedded Systems", 
    "Cloud Computing",
    "Web & Mobile Applications",
    "Cybersecurity & Blockchain",
    "Data Science & Analytics",
    "Networking & Communication",
    "Mechanical / ECE Projects",
    "Other / Custom Domain"
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Gradient Background Section - Using Theme Colors */}
      <div className="absolute inset-0 bg-gradient-primary opacity-95"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Marketing-Focused Header */}
        <div className="text-center mb-8 sm:mb-12 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-extrabold text-primary-foreground mb-4 sm:mb-6 leading-tight px-2">
            Need Help Selecting a Project Topic?
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-primary-foreground/90 mb-3 sm:mb-4 font-medium px-2 break-words">
            Don't wait until it's too late. Get expert guidance today!
          </p>
          <p className="text-sm sm:text-base lg:text-lg text-primary-foreground/80 max-w-2xl mx-auto px-2 break-words">
            Contact us now to learn how we can help you with your final year project and ensure your academic success.
          </p>
        </div>

        {/* Direct Phone CTA - Primary Conversion Path */}
        <div className="text-center mb-8 sm:mb-12 px-2">
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-primary-foreground/5 text-base sm:text-lg md:text-xl font-bold px-4 sm:px-8 md:px-12 py-5 sm:py-6 h-auto shadow-elegant hover:shadow-glow transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
            onClick={() => window.open('tel:+918639648822', '_self')}
          >
            <Phone className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
            <span className="break-words">CALL @ +91 8639648822</span>
          </Button>
          <p className="text-primary-foreground/90 mt-3 sm:mt-4 text-xs sm:text-sm font-medium px-2 break-words">
            Instant consultation • Free guidance • Available 24/7
          </p>
        </div>

        {/* Main Content Card */}
        <div className="max-w-5xl mx-auto px-2 sm:px-0">
          <Card className="bg-background/95 backdrop-blur-sm shadow-elegant border-0">
            <CardContent className="p-4 sm:p-6 md:p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
                {/* Left Side - Enhanced Form */}
                <div className="w-full min-w-0">
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                      <Rocket className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <CardTitle className="text-xl sm:text-2xl font-bold text-foreground mb-1 break-words">
                        Start Your Project
                      </CardTitle>
                      <p className="text-xs sm:text-sm text-muted-foreground break-words">
                        Fill the form below for personalized consultation
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-5">
                    <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-xs sm:text-sm font-semibold text-foreground">
                          Full Name *
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="name"
                            placeholder="Enter your full name"
                            className="pl-10 h-11 sm:h-12 border-2 focus:border-primary focus:ring-primary text-sm sm:text-base"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs sm:text-sm font-semibold text-foreground">
                          Email Address *
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="your.email@example.com"
                            className="pl-10 h-11 sm:h-12 border-2 focus:border-primary focus:ring-primary text-sm sm:text-base"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="mobile" className="text-xs sm:text-sm font-semibold text-foreground">
                          Mobile Number *
                        </Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="mobile"
                            type="tel"
                            placeholder="+91 8639648822"
                            className="pl-10 h-11 sm:h-12 border-2 focus:border-primary focus:ring-primary text-sm sm:text-base"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="college" className="text-xs sm:text-sm font-semibold text-foreground">
                          College / Branch *
                        </Label>
                        <div className="relative">
                          <GraduationCap className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="college"
                            placeholder="College Name, Branch"
                            className="pl-10 h-11 sm:h-12 border-2 focus:border-primary focus:ring-primary text-sm sm:text-base"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-semibold text-foreground">
                        Preferred Project Domain
                      </Label>
                      <Select>
                        <SelectTrigger className="h-11 sm:h-12 border-2 focus:border-primary focus:ring-primary text-sm sm:text-base">
                          <SelectValue placeholder="Select your preferred domain" />
                        </SelectTrigger>
                        <SelectContent>
                          {domains.map((domain, index) => (
                            <SelectItem key={index} value={domain.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}>
                              {domain}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Button 
                      className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 text-sm sm:text-base lg:text-lg py-5 sm:py-6 lg:py-7 font-bold shadow-elegant hover:shadow-glow transition-all duration-300 transform hover:scale-[1.02]"
                      size="lg"
                    >
                      <span className="break-words">Get Free Consultation</span>
                      <Zap className="ml-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                    </Button>

                    {/* Alternative: Custom Problem Statement */}
                    <div className="relative my-4 sm:my-5">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-border"></span>
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">Or</span>
                      </div>
                    </div>

                    <CustomProblemStatementModal 
                      open={customModalOpen}
                      onOpenChange={setCustomModalOpen}
                      trigger={
                        <Button 
                          variant="outline"
                          className="w-full border-2 border-primary text-primary hover:bg-primary/5 text-sm sm:text-base lg:text-lg py-5 sm:py-6 lg:py-7 font-bold transition-all duration-300"
                          size="lg"
                        >
                          <Lightbulb className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                          <span className="break-words">Have Your Own Problem Statement?</span>
                        </Button>
                      }
                    />

                    {/* Enhanced Trust Signals */}
                    {/* <div className="pt-4 border-t border-border">
                      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>Response within 2 hours</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-secondary" />
                          <span>100% Privacy Protected</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          <span>No spam, guaranteed</span>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>

                {/* Right Side - Value Proposition & Contact */}
                <div className="space-y-4 sm:space-y-6 mt-8 lg:mt-0">
                  {/* Social Proof Notification */}
                  {/* <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-4 animate-fade-in">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                        {socialProofs[currentProof].name[0]}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">
                          <span className="font-bold text-green-700">{socialProofs[currentProof].name}</span> just {socialProofs[currentProof].action}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">Just now</p>
                      </div>
                    </div>
                  </div> */}

                  {/* Immediate Help Card */}
                  <Card className="bg-gradient-primary text-primary-foreground border-0 shadow-elegant">
                    <CardContent className="p-4 sm:p-6">
                      <h4 className="font-bold text-lg sm:text-xl mb-1 flex items-center gap-2">
                        <Phone className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                        <span className="break-words">Need Immediate Help?</span>
                      </h4>
                      <p className="text-primary-foreground/90 text-xs sm:text-sm mb-4 break-words">
                        Call us now for instant project consultation
                      </p>
                      <div className="space-y-2 sm:space-y-3">
                        <a 
                          href="tel:+918639648822"
                          className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 group"
                        >
                          <Phone className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform flex-shrink-0" />
                          <span className="font-semibold text-sm sm:text-base lg:text-lg break-words">+91 86396 48822</span>
                        </a>
                        <a 
                          href="mailto:support@trizenventures.com"
                          className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 group"
                        >
                          <Mail className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform flex-shrink-0" />
                          <span className="text-xs sm:text-sm break-words">support@trizenventures.com</span>
                        </a>
                      </div>
                      <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-primary-foreground/20">
                        <p className="text-xs text-primary-foreground/80 break-words">
                          <Clock className="h-3 w-3 inline mr-1 flex-shrink-0" />
                          Available 24/7 for your convenience
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Value Points */}
                  <div className="bg-muted rounded-xl p-4 sm:p-6 border border-border">
                    <h5 className="font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                      <span className="break-words">Why Students Choose Us</span>
                    </h5>
                    <div className="space-y-2 sm:space-y-3">
                      {[
                        "Free project consultation & domain guidance",
                        "100% original, plagiarism-free projects",
                        "Complete source code with documentation",
                        "24/7 technical support throughout"
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-start gap-2 sm:gap-3">
                          <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-foreground break-words">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default LeadCaptureSection;