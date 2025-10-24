import { useState, useRef, useEffect } from "react";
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

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout);
      }
    };
  }, [hoverTimeout]);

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
                <a href="#" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                  Workshops
                </a>
                <a href="#" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                  Trainings
                </a>
                <a href="#" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                  Internships
                </a>
              </div>
            </div>

            {/* Right Side - Search and Auth */}
            <div className="flex items-center gap-2 md:gap-4">
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 font-medium hidden lg:flex">
                2025-26 IEEE TITLES
              </Button>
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
                      <a href="#" className="block text-foreground hover:text-primary transition-colors">Workshops</a>
                      <a href="#" className="block text-foreground hover:text-primary transition-colors">Trainings</a>
                      <a href="#" className="block text-foreground hover:text-primary transition-colors">Internships</a>
                    </div>

                    {/* Mobile Project Sections */}
                    <MobileProjectSection 
                      title="PG Projects"
                      items={[
                        {
                          category: "Embedded Domains",
                          links: ["Embedded applications", "Deep Learning", "OpenCV", "Industrial Automation", "Machine Learning", "Artificial Intelligence"]
                        },
                        {
                          category: "Controllers",
                          links: ["Raspberry pi", "ARM7", "PIC16F77A", "Arduino", "8051", "Jetson Nano"]
                        }
                      ]}
                    />

                    <MobileProjectSection 
                      title="UG Projects"
                      items={[
                        {
                          category: "Embedded Domains",
                          links: ["Robotics", "IOT", "Deep Learning", "Industrial Automation", "Biomedical", "Renewable"]
                        },
                        {
                          category: "Controllers",
                          links: ["ARM7", "Raspberry pi", "NodeMCU", "Arduino", "PIC16F77A"]
                        }
                      ]}
                    />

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
                    <div className="flex w-[min(1200px,95vw)] bg-background/98 backdrop-blur-md border border-border/50 shadow-xl rounded-lg">
                      {/* Left Sidebar */}
                      <div className="w-64 bg-primary/5 p-6 border-r border-border">
                        <h3 className="font-bold text-primary mb-4 text-lg">Post Graduate Projects</h3>
                        <div className="space-y-3">
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Embedded</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Matlab</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">VLSI</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Electrical</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Python</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Android</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Java</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">NS2</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Gaming Projects</a>
                        </div>
                      </div>
                      
                      {/* Right Content Grid */}
                      <div className="flex-1 p-6">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                          {/* Embedded Domains */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">EMBEDDED DOMAINS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">Embedded applications</a>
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
                              <a href="#" className="block hover:text-primary transition-colors">IOT</a>
                            </div>
                          </div>

                          {/* Controllers */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">CONTROLLERS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">Raspberry pi</a>
                              <a href="#" className="block hover:text-primary transition-colors">ARM7</a>
                              <a href="#" className="block hover:text-primary transition-colors">PIC16F77A</a>
                              <a href="#" className="block hover:text-primary transition-colors">Arduino</a>
                              <a href="#" className="block hover:text-primary transition-colors">8051</a>
                              <a href="#" className="block hover:text-primary transition-colors">Jetson Nano</a>
                            </div>
                          </div>

                          {/* Others */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">OTHERS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">Embedded with Matlab</a>
                              <a href="#" className="block hover:text-primary transition-colors">Android</a>
                            </div>
                          </div>

                          {/* Specializations */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">SPECIALIZATIONS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">Cloud Computing</a>
                              <a href="#" className="block hover:text-primary transition-colors">Data Mining</a>
                              <a href="#" className="block hover:text-primary transition-colors">CyberSecurity</a>
                              <a href="#" className="block hover:text-primary transition-colors">BlockChain</a>
                              <a href="#" className="block hover:text-primary transition-colors">Big Data</a>
                              <a href="#" className="block hover:text-primary transition-colors">Secure Computing</a>
                              <a href="#" className="block hover:text-primary transition-colors">Software Engineering</a>
                              <a href="#" className="block hover:text-primary transition-colors">Networking</a>
                              <a href="#" className="block hover:text-primary transition-colors">Intrusion Detection System</a>
                              <a href="#" className="block hover:text-primary transition-colors">Mobile Computing</a>
                              <a href="#" className="block hover:text-primary transition-colors">Parallel and Distributed System</a>
                            </div>
                          </div>
                        </div>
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
                    <div className="flex w-[min(1200px,95vw)] bg-background/98 backdrop-blur-md border border-border/50 shadow-xl rounded-lg">
                      {/* Left Sidebar */}
                      <div className="w-64 bg-primary/5 p-6 border-r border-border">
                        <h3 className="font-bold text-primary mb-4 text-lg">Undergraduate Projects</h3>
                        <div className="space-y-3">
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">IEEE Major Projects</a>
                          <a href="#" className="block text-foreground hover:text-primary transition-colors font-medium">Application Major Projects</a>
                        </div>
                      </div>
                      
                      {/* Right Content Grid */}
                      <div className="flex-1 p-6">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                          {/* Embedded Domains */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">EMBEDDED DOMAINS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">Robotics</a>
                              <a href="#" className="block hover:text-primary transition-colors">IOT</a>
                              <a href="#" className="block hover:text-primary transition-colors">Deep Learning</a>
                              <a href="#" className="block hover:text-primary transition-colors">Industrial Automation</a>
                              <a href="#" className="block hover:text-primary transition-colors">Biomedical</a>
                              <a href="#" className="block hover:text-primary transition-colors">Renewable</a>
                              <a href="#" className="block hover:text-primary transition-colors">Mechatronics</a>
                              <a href="#" className="block hover:text-primary transition-colors">Embedded with Matlab</a>
                              <a href="#" className="block hover:text-primary transition-colors">Artificial Intelligence</a>
                              <a href="#" className="block hover:text-primary transition-colors">OpenCV</a>
                              <a href="#" className="block hover:text-primary transition-colors">Machine Learning</a>
                              <a href="#" className="block hover:text-primary transition-colors">WSN</a>
                              <a href="#" className="block hover:text-primary transition-colors">Image Processing</a>
                            </div>
                          </div>

                          {/* Controllers */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">CONTROLLERS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">ARM7</a>
                              <a href="#" className="block hover:text-primary transition-colors">Raspberry pi</a>
                              <a href="#" className="block hover:text-primary transition-colors">NodeMCU</a>
                              <a href="#" className="block hover:text-primary transition-colors">Arduino</a>
                              <a href="#" className="block hover:text-primary transition-colors">PIC16F77A</a>
                            </div>
                          </div>

                          {/* Others */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">OTHERS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">Android</a>
                              <a href="#" className="block hover:text-primary transition-colors">Embedded with Matlab</a>
                            </div>
                          </div>

                          {/* Specializations */}
                          <div>
                            <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide border-b border-primary/20 pb-2">SPECIALIZATIONS</h4>
                            <div className="space-y-2 text-sm">
                              <a href="#" className="block hover:text-primary transition-colors">Cloud Computing</a>
                              <a href="#" className="block hover:text-primary transition-colors">Data Mining</a>
                              <a href="#" className="block hover:text-primary transition-colors">Big Data</a>
                              <a href="#" className="block hover:text-primary transition-colors">Artificial Intelligence</a>
                              <a href="#" className="block hover:text-primary transition-colors">Data Science</a>
                            </div>
                          </div>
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

            {/* Cart Button */}
            <Link to="/cart">
              <Button variant="outline" size="sm" className="relative">
                <ShoppingCart className="h-4 w-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {/* Wishlist Button */}
            <Link to="/wishlist">
              <Button variant="outline" size="sm" className="relative">
                <Heart className="h-4 w-4" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Button>
            </Link>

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