import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Phone, Search, User, Menu, ChevronDown, ShoppingCart, Heart, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import UserMenu from "@/components/auth/UserMenu";
import { Link } from "react-router-dom";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [gallerySubmenuOpen, setGallerySubmenuOpen] = useState(false);
  const [gallerySubmenuPosition, setGallerySubmenuPosition] = useState({ top: 0, left: 0 });
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const [activePGProject, setActivePGProject] = useState<string | null>('Embedded');
  const [activeUGProject, setActiveUGProject] = useState<string | null>('IEEE Major Projects');
  const [activeUGSubProject, setActiveUGSubProject] = useState<string | null>('Embedded');
  const [ieeeDropdownOpen, setIeeeDropdownOpen] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, user, logout } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  // Calculate position for gallery submenu
  useEffect(() => {
    if (gallerySubmenuOpen && galleryRef.current) {
      const rect = galleryRef.current.getBoundingClientRect();
      setGallerySubmenuPosition({
        top: rect.top,
        left: rect.right + 8
      });
    }
  }, [gallerySubmenuOpen]);

  // Helper functions for hover management
  const handleGalleryMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setGallerySubmenuOpen(true);
  };

  const handleGalleryMouseLeave = () => {
    const timeout = setTimeout(() => {
      setGallerySubmenuOpen(false);
    }, 150); // Small delay to allow moving to submenu
    setHoverTimeout(timeout);
  };

  const handleSubmenuMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setGallerySubmenuOpen(true);
  };

  const handleSubmenuMouseLeave = () => {
    const timeout = setTimeout(() => {
      setGallerySubmenuOpen(false);
    }, 150);
    setHoverTimeout(timeout);
  };

  // PG Projects hover handlers
  const handlePGProjectMouseEnter = (projectType: string) => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setActivePGProject(projectType);
  };

  const handlePGProjectMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActivePGProject(null);
    }, 150);
    setHoverTimeout(timeout);
  };

  // UG Projects hover handlers
  const handleUGProjectMouseEnter = (projectType: string) => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setActiveUGProject(projectType);
    setActiveUGSubProject(null);
  };

  const handleUGSubProjectMouseEnter = (subProjectType: string) => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setActiveUGSubProject(subProjectType);
  };

  const handleUGProjectMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActiveUGProject(null);
      setActiveUGSubProject(null);
    }, 150);
    setHoverTimeout(timeout);
  };

  // IEEE Dropdown hover handlers
  const handleIeeeMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setIeeeDropdownOpen(true);
  };

  const handleIeeeMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIeeeDropdownOpen(false);
    }, 150);
    setHoverTimeout(timeout);
  };

  // PDF Download handler
  const handlePdfDownload = (category: string) => {
    const link = document.createElement('a');
    link.href = '/Trizen ProblemStatements 2025.pdf';
    link.download = `Trizen ProblemStatements 2025 - ${category}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // UG Projects data structure
  const ugProjectsData = {
    "IEEE Major Projects": {
      "Embedded": {
        "Domains": ["Robotics", "IOT", "Deep Learning", "Industrial Automation", "Biomedical", "Renewable", "Mechatronics", "Embedded with Matlab", "Artificial Intelligence", "OpenCV", "Machine Learning", "WSN", "Image Processing"],
        "Controllers": ["ARM7", "Raspberry pi", "NodeMCU", "Arduino", "PIC16F77A"],
        "Others": ["Android", "Embedded with Matlab"]
      },
      "Matlab": {
        "Artificial Intelligence": ["Artificial Neural Network", "Deep Learning"]
      },
      "Image Processing": ["Fusion and Saliency", "Image Segmentation", "Image Compression", "Image Detection", "Image Retrieval", "Security Applications", "Image Enhancement", "Image Denoising"],
      "Communications": ["Modulation Techniques", "5G networks", "MIMO Transmissions", "Multilevel Converters"],
      "Electrical Drives": ["AC Drives", "Electrical Vehicles", "DC Drives"],
      "Control Systems": [],
      "Hardware": [],
      "Python": {
        "Domains": ["Artificial Intelligence", "Networking", "Data Science", "Cloud Computing", "BlockChain", "Deep Learning"]
      },
      "Android": {
        "Domains": ["Artificial Intelligence", "Data Science"]
      },
      "Java": {
        "Domains": ["Cloud Computing", "Data Mining", "Big Data", "Artificial Intelligence", "Data Science"]
      }
    },
    "Application Major Projects": {
      "Embedded": {
        "Domains": ["OpenCV", "Biomedical", "Arduino+Python", "Android", "WSN", "Artificial Intelligence", "Deep Learning", "Machine Learning", "IOT", "Robotics", "Embedded applications", "Industrial Automation", "Image Processing", "Mechatronics", "Renewable", "Electrical"],
        "Controllers": ["Raspberry pi", "ARM7", "PIC16F77A", "NodeMCU", "8051", "Arduino"],
        "Others": ["Embedded with Matlab", "Android"]
      },
      "Matlab": {
        "Artificial Intelligence": ["Artificial Neural Network", "Deep Learning"]
      },
      "Image Processing": ["Graphical User Interface(GUI)"],
      "Interfacing": ["Android", "VLSI", "PHP", "Embedded"],
      "VLSI": {
        "Front End Domains": ["Arithmetic Core", "Communications", "DSP Core", "FPGA"],
        "Back End Domains": ["Core Memories", "Low Power VLSI", "Transistor Logic", "Nano Technology"],
        "Tools": ["Xilinx ISE", "FPGA", "Cadence EDA", "Xilinx Vivado"],
        "Others": ["Matlab Interfacing"]
      },
      "Electrical": {
        "Power Systems": ["Solar Power Generation"]
      },
      "Simulation": [],
      "Hardware": [],
      "Python": {
        "Domains": ["Web Applications", "Deep Learning", "Artificial Intelligence"]
      },
      "Android": {
        "Domains": ["Artificial Intelligence", "Data Science", "Android Application", "Kotlin XML"]
      },
      "Java": {
        "Domains": ["Web Applications"]
      },
      "PHP": {
        "Domains": ["Web Applications"]
      },
      "Gaming Projects": {
        "Domains": ["C++", "Python"]
      },
      "Full Stack Projects": {
        "Domains": ["Spring Boot + HTML", "Node.js + React", "Python + Angular", "Python + React", "Node.js + HTML", "Spring Boot + React", "Spring Boot + Angular", "ASP.NET + HTML", "Node.js + Angular"]
      }
    },
    "Minor Projects": {
      "Embedded": [],
      "Matlab": [],
      "VLSI": [],
      "Electrical": [],
      "Hardware": [],
      "Simulation": [],
      "Python": [],
      "Android": [],
      "Java": [],
      "PHP": []
    }
  };

  // Function to render UG Project content based on active types
  const renderUGProjectContent = () => {
    if (!activeUGProject) {
      return (
        <div className="p-6 text-center text-muted-foreground">
          <p>Select a project category to see details</p>
        </div>
      );
    }

    const projectData = ugProjectsData[activeUGProject as keyof typeof ugProjectsData];
    if (!projectData) return null;

    if (!activeUGSubProject) {
      return (
        <div className="p-6 text-center text-muted-foreground">
          <p>Hover over a sub-category to see details</p>
        </div>
      );
    }

    const subProjectData = projectData[activeUGSubProject as keyof typeof projectData];
    if (!subProjectData || typeof subProjectData !== 'object') return null;

    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(subProjectData).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">
                {category}
              </h4>
              <div className="space-y-2 text-sm">
                {Array.isArray(items) && items.length > 0 ? (
                  items.map((item, index) => (
                    <a key={index} href="#" className="block hover:text-primary transition-colors">
                      {item}
                    </a>
                  ))
                ) : (
                  <p className="text-muted-foreground text-xs">No items available</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout);
      }
    };
  }, [hoverTimeout]);

  // Function to render PG Project content based on active type
  const renderPGProjectContent = () => {
    if (!activePGProject) {
      return (
        <div className="p-6 text-center text-muted-foreground">
          <p>Hover over a project category to see details</p>
        </div>
      );
    }

    switch (activePGProject) {
      case 'Embedded':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Domains</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Embedded Applications</a>
                  <a href="#" className="block hover:text-primary transition-colors">Deep Learning</a>
                  <a href="#" className="block hover:text-primary transition-colors">OpenCV</a>
                  <a href="#" className="block hover:text-primary transition-colors">Industrial Automation</a>
                  <a href="#" className="block hover:text-primary transition-colors">Machine Learning</a>
                  <a href="#" className="block hover:text-primary transition-colors">Artificial Intelligence</a>
                  <a href="#" className="block hover:text-primary transition-colors">Mechatronics</a>
                  <a href="#" className="block hover:text-primary transition-colors">Renewable</a>
                  <a href="#" className="block hover:text-primary transition-colors">Electrical</a>
                  <a href="#" className="block hover:text-primary transition-colors">Robotics</a>
                  <a href="#" className="block hover:text-primary transition-colors">Biomedical</a>
                  <a href="#" className="block hover:text-primary transition-colors">Image Processing</a>
                  <a href="#" className="block hover:text-primary transition-colors">WSN</a>
                  <a href="#" className="block hover:text-primary transition-colors">IoT</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Controllers</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Raspberry Pi</a>
                  <a href="#" className="block hover:text-primary transition-colors">ARM7</a>
                  <a href="#" className="block hover:text-primary transition-colors">PIC16F77A</a>
                  <a href="#" className="block hover:text-primary transition-colors">Arduino</a>
                  <a href="#" className="block hover:text-primary transition-colors">8051</a>
                  <a href="#" className="block hover:text-primary transition-colors">Jetson Nano</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Others</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Embedded with Matlab</a>
                  <a href="#" className="block hover:text-primary transition-colors">Android</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Matlab':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Artificial Intelligence</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Deep Learning</a>
                  <a href="#" className="block hover:text-primary transition-colors">Artificial Neural Network</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Image Processing</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Image Segmentation</a>
                  <a href="#" className="block hover:text-primary transition-colors">Image Enhancement</a>
                  <a href="#" className="block hover:text-primary transition-colors">Image Denoising</a>
                  <a href="#" className="block hover:text-primary transition-colors">Steganography</a>
                  <a href="#" className="block hover:text-primary transition-colors">Fusion and Saliency</a>
                  <a href="#" className="block hover:text-primary transition-colors">Image Retrieval</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Communications</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Modulation Techniques</a>
                  <a href="#" className="block hover:text-primary transition-colors">5G Networks</a>
                  <a href="#" className="block hover:text-primary transition-colors">MIMO Transmissions</a>
                  <a href="#" className="block hover:text-primary transition-colors">Device-to-Device Communications</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Wireless Sensor Networks</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Protocols</a>
                  <a href="#" className="block hover:text-primary transition-colors">Routing Concepts</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Signal Processing</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Denoising</a>
                  <a href="#" className="block hover:text-primary transition-colors">Smoothing</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Antenna</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Patch Antenna</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'VLSI':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Front End Domains</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">DSP Core</a>
                  <a href="#" className="block hover:text-primary transition-colors">Communications and Crypto Core</a>
                  <a href="#" className="block hover:text-primary transition-colors">Design for Testability</a>
                  <a href="#" className="block hover:text-primary transition-colors">Arithmetic Core</a>
                  <a href="#" className="block hover:text-primary transition-colors">Nano Technology</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Back End Domains</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Nano Technology</a>
                  <a href="#" className="block hover:text-primary transition-colors">Core Memories</a>
                  <a href="#" className="block hover:text-primary transition-colors">Transistor Logic</a>
                  <a href="#" className="block hover:text-primary transition-colors">Low Power VLSI</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Tools</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Cadence EDA</a>
                  <a href="#" className="block hover:text-primary transition-colors">Xilinx Vivado</a>
                  <a href="#" className="block hover:text-primary transition-colors">Xilinx ISE</a>
                  <a href="#" className="block hover:text-primary transition-colors">Tanner EDA</a>
                  <a href="#" className="block hover:text-primary transition-colors">FPGA</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Others</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Matlab Interfacing</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Electrical':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Power Systems</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Solar Power Generation</a>
                  <a href="#" className="block hover:text-primary transition-colors">Wind Power Generation</a>
                  <a href="#" className="block hover:text-primary transition-colors">Power Quality</a>
                  <a href="#" className="block hover:text-primary transition-colors">Hybrid Systems</a>
                  <a href="#" className="block hover:text-primary transition-colors">Microgrids</a>
                  <a href="#" className="block hover:text-primary transition-colors">Distribution Systems</a>
                  <a href="#" className="block hover:text-primary transition-colors">HVDC</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Power Electronics</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">DC–AC Converters</a>
                  <a href="#" className="block hover:text-primary transition-colors">AC–DC Converters</a>
                  <a href="#" className="block hover:text-primary transition-colors">AC–AC Converters</a>
                  <a href="#" className="block hover:text-primary transition-colors">DC–DC Converters</a>
                  <a href="#" className="block hover:text-primary transition-colors">Multilevel Converters</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Electrical Drives</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">AC Drives</a>
                  <a href="#" className="block hover:text-primary transition-colors">Electric Vehicles</a>
                  <a href="#" className="block hover:text-primary transition-colors">DC Drives</a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Control Systems</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Control Systems</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Python':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Python Domains</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Deep Learning</a>
                  <a href="#" className="block hover:text-primary transition-colors">Data Mining</a>
                  <a href="#" className="block hover:text-primary transition-colors">Cloud Computing</a>
                  <a href="#" className="block hover:text-primary transition-colors">Data Science</a>
                  <a href="#" className="block hover:text-primary transition-colors">Artificial Intelligence</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Android':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Android Domains</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Mobile Computing</a>
                  <a href="#" className="block hover:text-primary transition-colors">Cloud Computing</a>
                  <a href="#" className="block hover:text-primary transition-colors">Data Mining</a>
                  <a href="#" className="block hover:text-primary transition-colors">Secure Computing</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Java':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Java Domains</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Cloud Computing</a>
                  <a href="#" className="block hover:text-primary transition-colors">Data Mining</a>
                  <a href="#" className="block hover:text-primary transition-colors">Cyber Security</a>
                  <a href="#" className="block hover:text-primary transition-colors">Blockchain</a>
                  <a href="#" className="block hover:text-primary transition-colors">Big Data</a>
                  <a href="#" className="block hover:text-primary transition-colors">Secure Computing</a>
                  <a href="#" className="block hover:text-primary transition-colors">Software Engineering</a>
                  <a href="#" className="block hover:text-primary transition-colors">Networking</a>
                  <a href="#" className="block hover:text-primary transition-colors">Intrusion Detection System</a>
                  <a href="#" className="block hover:text-primary transition-colors">Mobile Computing</a>
                  <a href="#" className="block hover:text-primary transition-colors">Parallel & Distributed System</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'NS2':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">NS2 Domains</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">MANET</a>
                  <a href="#" className="block hover:text-primary transition-colors">Networking</a>
                  <a href="#" className="block hover:text-primary transition-colors">Wireless Communication</a>
                  <a href="#" className="block hover:text-primary transition-colors">Mobile Computing</a>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Gaming Projects':
        return (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">Gaming Projects</h4>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block hover:text-primary transition-colors">Game Development</a>
                  <a href="#" className="block hover:text-primary transition-colors">Unity Projects</a>
                  <a href="#" className="block hover:text-primary transition-colors">VR/AR Games</a>
                  <a href="#" className="block hover:text-primary transition-colors">Mobile Games</a>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-6 text-center text-muted-foreground">
            <p>Select a project category to see details</p>
          </div>
        );
    }
  };

  const MobileProjectSection = ({ title, items }: { title: string; items: { category: string; links: string[] }[] }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <div className="border-b border-border/20 py-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left font-medium text-foreground hover:text-primary transition-colors"
        >
          <span>{title}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && (
          <div className="mt-4 space-y-4">
            {items.map((section, index) => (
              <div key={index}>
                <h4 className="font-semibold text-primary text-sm uppercase tracking-wide mb-2">
                  {section.category}
                </h4>
                <div className="space-y-2 ml-4">
                  {section.links.map((link, linkIndex) => (
                    <a 
                      key={linkIndex}
                      href="#" 
                      className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Nested mobile section component for hierarchical structure
  const MobileNestedSection = ({ 
    title, 
    children, 
    level = 0 
  }: { 
    title: string; 
    children: React.ReactNode; 
    level?: number;
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
      <div className={`${level > 0 ? 'ml-4 mt-2' : ''} border-b border-border/20 ${level === 0 ? 'py-4' : 'py-2'}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left font-medium text-foreground hover:text-primary transition-colors"
        >
          <span className={level === 0 ? 'text-base' : 'text-sm'}>{title}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && (
          <div className="mt-2 space-y-2">
            {children}
          </div>
        )}
      </div>
    );
  };

  // Function to render UG Projects mobile menu with hierarchical structure matching desktop
  const renderUGProjectsMobileMenu = () => {
    return (
      <div className="border-b border-border/20 py-4">
        <MobileNestedSection title="UG Projects" level={0}>
          {Object.entries(ugProjectsData).map(([projectType, projectData]) => (
            <MobileNestedSection key={projectType} title={projectType} level={1}>
              {Object.entries(projectData).map(([category, categoryData]) => {
                if (Array.isArray(categoryData)) {
                  // Direct array categories (Image Processing, Communications, etc.)
                  if (categoryData.length === 0) return null;
                  return (
                    <div key={category} className="ml-4 mt-2 mb-2">
                      <h4 className="font-semibold text-primary text-xs uppercase tracking-wide mb-2">
                        {category}
                      </h4>
                      <div className="space-y-1 ml-2">
                        {categoryData.map((item, index) => (
                          <a
                            key={index}
                            href="#"
                            className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                } else if (typeof categoryData === 'object' && categoryData !== null) {
                  // Object categories with sub-sections (Embedded, Matlab, etc.)
                  const hasSubSections = Object.values(categoryData).some(
                    subItems => Array.isArray(subItems) && subItems.length > 0
                  );
                  
                  if (!hasSubSections) return null;
                  
                  return (
                    <MobileNestedSection key={category} title={category} level={2}>
                      {Object.entries(categoryData).map(([subCategory, subItems]) => {
                        if (!Array.isArray(subItems) || subItems.length === 0) return null;
                        
                        // Format sub-category name to match mobile view style
                        let subCategoryName: string;
                        if (category === 'Embedded' && subCategory === 'Domains') {
                          subCategoryName = 'EMBEDDED DOMAINS';
                        } else if (subCategory === 'Domains' && category !== 'Embedded') {
                          subCategoryName = `${category.toUpperCase()} - ${subCategory.toUpperCase()}`;
                        } else {
                          subCategoryName = subCategory.toUpperCase();
                        }
                        
                        return (
                          <div key={subCategory} className="ml-4 mt-2 mb-2">
                            <h4 className="font-semibold text-primary text-xs uppercase tracking-wide mb-2">
                              {subCategoryName}
                            </h4>
                            <div className="space-y-1 ml-2">
                              {subItems.map((item, index) => (
                                <a
                                  key={index}
                                  href="#"
                                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {item}
                                </a>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </MobileNestedSection>
                  );
                }
                return null;
              })}
            </MobileNestedSection>
          ))}
        </MobileNestedSection>
      </div>
    );
  };

  return (
    <nav className="bg-background/95 backdrop-blur-md border-b border-border/20 shadow-sm sticky top-0 z-50">
      {/* First Navbar - Top Header */}
      <div className="bg-primary/10 backdrop-blur-sm hidden md:block">
        <div className="container mx-auto px-4 md:px-6 py-2">
          <div className="flex justify-between items-center text-sm">
            {/* Left Side - Logo and Services */}
            <div className="flex items-center gap-8">
              {/* Logo */}
              <Link to="/">
                <img 
                  src="/trizen-logo.png" 
                  alt="TRIZEN Logo" 
                  className="h-8 md:h-12 w-auto cursor-pointer hover:opacity-80 transition-opacity duration-200"
                />
              </Link>

              {/* Services - Hidden on mobile */}
              <div className="hidden lg:flex items-center gap-6">
                <a href="#" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                  PhD Services
                </a>
                <a href="https://community.trizenventures.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                  Workshops
                </a>
                <a href="https://courses.trizenventures.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                  Trainings
                </a>
                <a href="https://careers.trizenventures.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                  Internships
                </a>
              </div>

              {/* IEEE TITLES Button */}
              <div className="hidden lg:block relative">
                <button
                  className="bg-gradient-to-b from-cyan-400 to-cyan-600 hover:from-cyan-500 hover:to-cyan-700 text-white font-bold py-2 px-4 rounded-lg border-2 border-yellow-400 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
                  onMouseEnter={handleIeeeMouseEnter}
                  onMouseLeave={handleIeeeMouseLeave}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  2025-26 IEEE TITLES
                </button>

                {/* IEEE Dropdown */}
                {ieeeDropdownOpen && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-48 bg-gradient-to-b from-cyan-500 to-cyan-700 rounded-lg shadow-xl z-50"
                    onMouseEnter={handleIeeeMouseEnter}
                    onMouseLeave={handleIeeeMouseLeave}
                  >
                    <button
                      onClick={() => handlePdfDownload('Electronics')}
                      className="w-full text-left px-4 py-3 text-white font-medium hover:bg-cyan-600 transition-colors rounded-t-lg"
                    >
                      ELECTRONICS
                    </button>
                    <button
                      onClick={() => handlePdfDownload('Electrical')}
                      className="w-full text-left px-4 py-3 text-white font-medium hover:bg-cyan-600 transition-colors"
                    >
                      ELECTRICAL
                    </button>
                    <button
                      onClick={() => handlePdfDownload('Computer Science')}
                      className="w-full text-left px-4 py-3 text-white font-medium hover:bg-cyan-600 transition-colors rounded-b-lg"
                    >
                      COMPUTER SCIENCE
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Phone Number, Search and Auth */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Phone Number */}
              {/* <div className="hidden md:flex items-center gap-2 text-primary">
                <Phone className="h-4 w-4" />
                <span className="text-sm font-medium">+91 8247422730</span>
              </div> */}
              
              <Button variant="ghost" size="sm" className="text-foreground hover:bg-primary/10 hidden md:flex">
                <Search className="h-4 w-4 mr-2" />
                <span className="hidden lg:inline">Search</span>
              </Button>
              {isAuthenticated ? (
                <UserMenu />
              ) : (
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-foreground hover:bg-primary/10">
                    <User className="h-4 w-4 md:mr-2" />
                    <span className="hidden md:inline">Sign Up / Log In</span>
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Second Navbar - Main Navigation */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-4">
          {/* Left Side - Menu and Projects */}
          <div className="flex items-center gap-8">
            {/* Menu Button - Mobile Only */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="xl:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="ml-2">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[350px] sm:w-[400px] bg-background border-r border-border shadow-xl">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between py-4 border-b border-border">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                      <img 
                        src="/trizen-logo.png" 
                        alt="TRIZEN Logo" 
                        className="h-8 w-auto cursor-pointer hover:opacity-80 transition-opacity duration-200"
                      />
                    </Link>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex-1 overflow-y-auto py-6 space-y-4">
                    {/* Mobile Services */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-primary mb-3">Services</h3>
                      <a href="#" className="block text-foreground hover:text-primary transition-colors">PhD Services</a>
                      <a href="https://community.trizenventures.com" target="_blank" rel="noopener noreferrer" className="block text-foreground hover:text-primary transition-colors">Workshops</a>
                      <a href="https://courses.trizenventures.com" target="_blank" rel="noopener noreferrer" className="block text-foreground hover:text-primary transition-colors">Trainings</a>
                      <a href="https://careers.trizenventures.com" target="_blank" rel="noopener noreferrer" className="block text-foreground hover:text-primary transition-colors">Internships</a>
                    </div>

                    {/* Mobile Project Sections */}
                    <MobileProjectSection 
                      title="PG Projects"
                      items={[
                        {
                          category: "Embedded",
                          links: ["Embedded Applications", "Deep Learning", "OpenCV", "Industrial Automation", "Machine Learning", "Artificial Intelligence", "Mechatronics", "Renewable", "Electrical", "Robotics", "Biomedical", "Image Processing", "WSN", "IoT", "Raspberry Pi", "ARM7", "PIC16F77A", "Arduino", "8051", "Jetson Nano"]
                        },
                        {
                          category: "Matlab",
                          links: ["Deep Learning", "Artificial Neural Network", "Image Segmentation", "Image Enhancement", "Image Denoising", "Steganography", "Fusion and Saliency", "Image Retrieval", "Modulation Techniques", "5G Networks", "MIMO Transmissions", "Device-to-Device Communications"]
                        },
                        {
                          category: "VLSI",
                          links: ["DSP Core", "Communications and Crypto Core", "Design for Testability", "Arithmetic Core", "Nano Technology", "Core Memories", "Transistor Logic", "Low Power VLSI", "Cadence EDA", "Xilinx Vivado", "Xilinx ISE", "Tanner EDA", "FPGA"]
                        },
                        {
                          category: "Electrical",
                          links: ["Solar Power Generation", "Wind Power Generation", "Power Quality", "Hybrid Systems", "Microgrids", "Distribution Systems", "HVDC", "DC–AC Converters", "AC–DC Converters", "AC–AC Converters", "DC–DC Converters", "Multilevel Converters", "AC Drives", "Electric Vehicles", "DC Drives"]
                        },
                        {
                          category: "Python",
                          links: ["Deep Learning", "Data Mining", "Cloud Computing", "Data Science", "Artificial Intelligence"]
                        },
                        {
                          category: "Android",
                          links: ["Mobile Computing", "Cloud Computing", "Data Mining", "Secure Computing"]
                        },
                        {
                          category: "Java",
                          links: ["Cloud Computing", "Data Mining", "Cyber Security", "Blockchain", "Big Data", "Secure Computing", "Software Engineering", "Networking", "Intrusion Detection System", "Mobile Computing", "Parallel & Distributed System"]
                        },
                        {
                          category: "NS2",
                          links: ["MANET", "Networking", "Wireless Communication", "Mobile Computing"]
                        },
                        {
                          category: "Gaming Projects",
                          links: ["Game Development", "Unity Projects", "VR/AR Games", "Mobile Games"]
                        }
                      ]}
                    />

                    {renderUGProjectsMobileMenu()}

                    {/* Mobile Contact Info */}
                    <div className="pt-6 mt-6 border-t border-border bg-secondary/30 rounded-lg p-4">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-primary font-medium">
                          <Phone className="h-5 w-5" />
                          <span>+91 8639648822</span>
                        </div>
                        
                        {/* Mobile Cart & Wishlist */}
                        <div className="flex gap-2">
                          <Link to="/cart" className="flex-1">
                            <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium">
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Cart {totalItems > 0 && `(${totalItems})`}
                            </Button>
                          </Link>
                          <Link to="/wishlist" className="flex-1">
                            <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium">
                              <Heart className="h-4 w-4 mr-2" />
                              Wishlist {wishlistItems.length > 0 && `(${wishlistItems.length})`}
                            </Button>
                          </Link>
                        </div>

                        {/* Mobile Auth Section */}
                        {isAuthenticated ? (
                          <div className="space-y-2">
                            <div className="text-center">
                              <p className="text-sm font-medium">{user?.name}</p>
                              <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                            </div>
                            <Button 
                              variant="outline" 
                              className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium"
                              onClick={logout}
                            >
                              Logout
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <Link to="/login" className="block">
                              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium">
                                Sign In
                              </Button>
                            </Link>
                            <Link to="/register" className="block">
                              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium">
                                Sign Up
                              </Button>
                            </Link>
                          </div>
                        )}
                        
                        <Button 
                          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
                          onClick={() => window.open('https://wa.me/918639648822', '_blank')}
                        >
                          Start a Project
                        </Button>
                        <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium">
                          Paper Publishing
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Desktop Navigation - Hidden on mobile */}
            <div className="hidden xl:flex items-center">
              <NavigationMenu className="max-w-none">
                <NavigationMenuList className="gap-2">
                
                {/* Menu Item */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary hover:bg-accent data-[active]:bg-accent data-[state=open]:bg-accent bg-transparent px-4 py-2 text-sm font-medium transition-all duration-200">
                    Menu
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="relative w-64 bg-background/98 backdrop-blur-md border border-border/50 shadow-xl rounded-lg p-4 overflow-visible">
                      <div className="space-y-3">
                        <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">About us</a>
                        <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">History</a>
                        <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Project Process</a>
                        <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Career</a>
                        <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Blog</a>
                        
                        {/* Gallery with submenu */}
                        <div 
                          ref={galleryRef}
                          className="relative"
                          onMouseEnter={handleGalleryMouseEnter}
                          onMouseLeave={handleGalleryMouseLeave}
                        >
                          <a 
                            href="#" 
                            className="flex items-center justify-between text-foreground hover:text-primary transition-colors font-medium"
                            onClick={(e) => {
                              e.preventDefault();
                              setGallerySubmenuOpen(!gallerySubmenuOpen);
                            }}
                          >
                            <span>Gallery</span>
                            <ChevronRight className="h-4 w-4" />
                          </a>
                        </div>
                        
                        <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Contact Us</a>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                {/* PG Projects Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary hover:bg-accent data-[active]:bg-accent data-[state=open]:bg-accent bg-transparent px-4 py-2 text-sm font-medium transition-all duration-200">
                    PG Projects
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[min(1400px,95vw)] bg-background/98 backdrop-blur-md border border-border/50 shadow-xl rounded-lg">
                      {/* Level 2 Horizontal Navigation */}
                      <div className="bg-primary/10 px-6 py-4 border-b border-border/20">
                        <div className="flex flex-wrap gap-6">
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'Embedded' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('Embedded')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            Embedded
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'Matlab' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('Matlab')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            Matlab
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'VLSI' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('VLSI')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            VLSI
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'Electrical' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('Electrical')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            Electrical
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'Python' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('Python')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            Python
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'Android' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('Android')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            Android
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'Java' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('Java')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            Java
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'NS2' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('NS2')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            NS2
                          </a>
                          <a 
                            href="#" 
                            className={`px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                              activePGProject === 'Gaming Projects' 
                                ? 'text-primary bg-primary/20' 
                                : 'text-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                            onMouseEnter={() => handlePGProjectMouseEnter('Gaming Projects')}
                            onMouseLeave={handlePGProjectMouseLeave}
                          >
                            Gaming Projects
                          </a>
                        </div>
                      </div>
                      
                      {/* Dynamic Level 3 Content */}
                      <div onMouseEnter={() => setActivePGProject(activePGProject)} onMouseLeave={handlePGProjectMouseLeave}>
                        {renderPGProjectContent()}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* UG Projects Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary hover:bg-accent data-[active]:bg-accent data-[state=open]:bg-accent bg-transparent px-4 py-2 text-sm font-medium transition-all duration-200">
                    UG Projects
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[min(1400px,95vw)] bg-background/98 backdrop-blur-md border border-border/50 shadow-xl rounded-lg">
                      <div className="flex">
                        {/* Level 2 - Left Sidebar */}
                        <div className="w-64 bg-primary/10 p-6 border-r border-border/20 overflow-y-auto max-h-[500px]">
                          <h3 className="font-bold text-primary mb-4 text-lg">Undergraduate Projects</h3>
                          <div className="space-y-3">
                            {Object.keys(ugProjectsData).map((projectType) => (
                              <a 
                                key={projectType}
                                href="#" 
                                className={`block px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                                  activeUGProject === projectType 
                                    ? 'text-primary bg-primary/20' 
                                    : 'text-foreground hover:text-primary hover:bg-primary/10'
                                }`}
                                onMouseEnter={() => handleUGProjectMouseEnter(projectType)}
                                onMouseLeave={handleUGProjectMouseLeave}
                              >
                                {projectType}
                              </a>
                            ))}
                          </div>
                        </div>

                        {/* Level 3 - Middle Column */}
                        {activeUGProject && (
                          <div className="w-64 bg-primary/5 p-6 border-r border-border/20 overflow-y-auto max-h-[500px]">
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide">Categories</h4>
                            <div className="space-y-2">
                              {Object.keys(ugProjectsData[activeUGProject as keyof typeof ugProjectsData]).map((subProjectType) => (
                                <a 
                                  key={subProjectType}
                                  href="#" 
                                  className={`block px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                                    activeUGSubProject === subProjectType 
                                      ? 'text-primary bg-primary/20' 
                                      : 'text-foreground hover:text-primary hover:bg-primary/10'
                                  }`}
                                  onMouseEnter={() => handleUGSubProjectMouseEnter(subProjectType)}
                                  onMouseLeave={handleUGProjectMouseLeave}
                                >
                                  {subProjectType}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Level 4 - Right Content Area */}
                        <div className="flex-1 min-h-[400px] max-h-[500px] overflow-y-auto" onMouseEnter={() => {
                          setActiveUGProject(activeUGProject);
                          setActiveUGSubProject(activeUGSubProject);
                        }} onMouseLeave={handleUGProjectMouseLeave}>
                          {renderUGProjectContent()}
                        </div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>

          {/* Right Side - Contact and Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Mobile Number */}
            <div className="hidden md:flex items-center gap-2 text-primary">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+91 8639648822</span>
            </div>


            {/* Start a Project Button */}
            <Button 
              variant="default" 
              size="sm" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium hidden md:flex"
              onClick={() => window.open('https://wa.me/918639648822', '_blank')}
            >
              Start a Project
            </Button>

            {/* Paper Publishing Button */}
            <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground hidden lg:flex">
              Paper Publishing
            </Button>
          </div>
        </div>
      </div>
      
      {/* Gallery Submenu Portal */}
      {gallerySubmenuOpen && createPortal(
        <div 
          className="fixed w-56 bg-white border-2 border-primary/20 shadow-2xl rounded-xl p-4 z-[9999] animate-in fade-in-0 zoom-in-95 duration-200"
          style={{
            top: gallerySubmenuPosition.top,
            left: gallerySubmenuPosition.left
          }}
          onMouseEnter={handleSubmenuMouseEnter}
          onMouseLeave={handleSubmenuMouseLeave}
        >
          <div className="space-y-3">
            <div className="border-b border-gray-100 pb-2 mb-3">
              <h4 className="text-sm font-semibold text-primary">Gallery</h4>
            </div>
            <a 
              href="#" 
              className="block text-sm text-gray-700 hover:text-primary hover:bg-primary/5 transition-all duration-200 font-medium py-2 px-3 rounded-lg hover:shadow-sm"
            >
              MOU
            </a>
            <a 
              href="#" 
              className="block text-sm text-gray-700 hover:text-primary hover:bg-primary/5 transition-all duration-200 font-medium py-2 px-3 rounded-lg hover:shadow-sm"
            >
              Our Team
            </a>
            <a 
              href="#" 
              className="block text-sm text-gray-700 hover:text-primary hover:bg-primary/5 transition-all duration-200 font-medium py-2 px-3 rounded-lg hover:shadow-sm"
            >
              CSR Activity
            </a>
          </div>
        </div>,
        document.body
      )}
    </nav>
  );
};

export default Navigation;