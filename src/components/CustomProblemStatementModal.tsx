import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lightbulb, X, Mail, Phone, FileText, Code, Calendar, DollarSign, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface CustomProblemStatementModalProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const CustomProblemStatementModal = ({ trigger, open, onOpenChange }: CustomProblemStatementModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    projectTitle: "",
    description: "",
    domain: "",
    technologies: "",
    requirements: "",
    timeline: "",
    budgetRange: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Your custom problem statement has been submitted successfully! We'll contact you within 2 hours.");
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        college: "",
        projectTitle: "",
        description: "",
        domain: "",
        technologies: "",
        requirements: "",
        timeline: "",
        budgetRange: "",
      });

      if (onOpenChange) {
        onOpenChange(false);
      }
    }, 1500);
  };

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
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-foreground">
                Submit Your Custom Problem Statement
              </DialogTitle>
              <DialogDescription className="text-base mt-2">
                Have a unique project idea? Share it with us and we'll help bring it to life!
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              Your Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Enter your full name"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="your.email@example.com"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-semibold">
                  Mobile Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="+91 8639648822"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="college" className="text-sm font-semibold">
                  College / Branch *
                </Label>
                <Input
                  id="college"
                  required
                  value={formData.college}
                  onChange={(e) => handleChange("college", e.target.value)}
                  placeholder="College Name, Branch"
                  className="h-11"
                />
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Project Details
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="projectTitle" className="text-sm font-semibold">
                  Project Title / Problem Statement *
                </Label>
                <Input
                  id="projectTitle"
                  required
                  value={formData.projectTitle}
                  onChange={(e) => handleChange("projectTitle", e.target.value)}
                  placeholder="e.g., AI-Based Fraud Detection System for Banking"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-semibold">
                  Detailed Description *
                </Label>
                <Textarea
                  id="description"
                  required
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Describe your project idea, objectives, and what you want to achieve..."
                  rows={5}
                  className="resize-none"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="domain" className="text-sm font-semibold">
                    Preferred Domain *
                  </Label>
                  <Select value={formData.domain} onValueChange={(value) => handleChange("domain", value)} required>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select domain" />
                    </SelectTrigger>
                    <SelectContent>
                      {domains.map((domain) => (
                        <SelectItem key={domain} value={domain}>
                          {domain}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="technologies" className="text-sm font-semibold">
                    Technologies / Tools Preferred
                  </Label>
                  <Input
                    id="technologies"
                    value={formData.technologies}
                    onChange={(e) => handleChange("technologies", e.target.value)}
                    placeholder="e.g., Python, TensorFlow, React, MongoDB"
                    className="h-11"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Requirements & Timeline */}
          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Code className="h-5 w-5 text-primary" />
              Additional Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timeline" className="text-sm font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  Expected Timeline
                </Label>
                <Select value={formData.timeline} onValueChange={(value) => handleChange("timeline", value)}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (Within 1 week)</SelectItem>
                    <SelectItem value="1-2-weeks">1-2 weeks</SelectItem>
                    <SelectItem value="2-4-weeks">2-4 weeks</SelectItem>
                    <SelectItem value="1-2-months">1-2 months</SelectItem>
                    <SelectItem value="2-3-months">2-3 months</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetRange" className="text-sm font-semibold flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  Budget Range
                </Label>
                <Select value={formData.budgetRange} onValueChange={(value) => handleChange("budgetRange", value)}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-10k">Under ₹10,000</SelectItem>
                    <SelectItem value="10k-20k">₹10,000 - ₹20,000</SelectItem>
                    <SelectItem value="20k-30k">₹20,000 - ₹30,000</SelectItem>
                    <SelectItem value="30k-50k">₹30,000 - ₹50,000</SelectItem>
                    <SelectItem value="50k-plus">₹50,000+</SelectItem>
                    <SelectItem value="discuss">Prefer to discuss</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="requirements" className="text-sm font-semibold">
                Specific Requirements or Constraints
              </Label>
              <Textarea
                id="requirements"
                value={formData.requirements}
                onChange={(e) => handleChange("requirements", e.target.value)}
                placeholder="Any specific requirements, constraints, or features you want..."
                rows={3}
                className="resize-none"
              />
            </div>
          </div>

          {/* Benefits Section */}
          <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
            <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              What You'll Get
            </h4>
            <div className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Expert consultation & feasibility analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Custom solution designed for your needs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Complete source code & documentation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>24/7 support throughout development</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-primary text-primary-foreground hover:opacity-90 h-12 text-base font-semibold shadow-elegant"
            >
              {isSubmitting ? (
                <>Submitting...</>
              ) : (
                <>
                  <Mail className="mr-2 h-5 w-5" />
                  Submit Your Custom Project Idea
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange?.(false)}
              className="h-12"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          </div>

          {/* Trust Signal */}
          <p className="text-xs text-center text-muted-foreground">
            We'll review your proposal and contact you within 2 hours • Free consultation • 100% Privacy Protected
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CustomProblemStatementModal;

