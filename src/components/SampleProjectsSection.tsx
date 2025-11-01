import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { Clock, Code, FileText, Video, MessageCircle, ArrowRight, Star, Eye, ShoppingCart, Heart } from "lucide-react";
import { problemService, ProblemStatement } from "@/services/problemService";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const SampleProjectsSection = () => {
  const { addToCart, isInCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Fetch featured projects from API
  const { data: featuredProjects, isLoading: isLoadingFeatured, error: featuredError } = useQuery({
    queryKey: ['featured-projects'],
    queryFn: async () => {
      try {
        const result = await problemService.getFeaturedProblems(4);
        // Debug logging in development
        if (import.meta.env.DEV) {
          console.log('Featured Projects API Response:', result);
        }
        return result;
      } catch (error) {
        console.error('Error fetching featured projects:', error);
        return [];
      }
    },
    retry: 2,
    retryDelay: 1000,
  });

  // Fallback 1: Fetch popular projects if no featured projects available
  const { data: popularProjects, isLoading: isLoadingPopular } = useQuery({
    queryKey: ['popular-projects-fallback'],
    queryFn: () => problemService.getPopularProblems(4),
    enabled: !isLoadingFeatured && (!featuredProjects || featuredProjects.length === 0),
    retry: 1,
  });

  // Fallback 2: Fetch recent projects if no featured or popular projects
  const { data: recentProjectsData, isLoading: isLoadingRecent } = useQuery({
    queryKey: ['recent-projects-fallback'],
    queryFn: () => problemService.getProblems({ limit: 4, status: 'Active' }),
    enabled: !isLoadingFeatured && !isLoadingPopular && 
             (!featuredProjects || featuredProjects.length === 0) && 
             (!popularProjects || popularProjects.length === 0),
    retry: 1,
  });

  // Use featured projects if available, otherwise use popular, then recent
  const displayProjects = (featuredProjects && featuredProjects.length > 0) 
    ? featuredProjects 
    : ((popularProjects && popularProjects.length > 0) 
      ? popularProjects 
      : (recentProjectsData?.data || []));
  
  const isLoading = isLoadingFeatured || isLoadingPopular || isLoadingRecent;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Cart and Wishlist handlers
  const handleAddToCart = (project: ProblemStatement) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    const projectData = {
      id: project.id,
      title: project.title,
      description: project.abstract,
      price: 15000, // Default price
      image: undefined,
      category: project.category,
      technology: project.technologies,
      domain: project.domain,
      code: project.id,
      features: project.deliverables || [],
      deliverables: project.deliverables || []
    };
    
    addToCart(projectData);
  };

  const handleAddToWishlist = (project: ProblemStatement) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    const projectData = {
      id: project.id,
      title: project.title,
      description: project.abstract,
      price: 15000, // Default price
      image: undefined,
      category: project.category,
      technology: project.technologies,
      domain: project.domain,
      code: project.id,
      features: project.deliverables || [],
      deliverables: project.deliverables || []
    };
    
    addToWishlist(projectData);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Sample Project Showcase
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our curated collection of innovative projects that have helped students excel in their academic journey from B.Tech to PhD level
          </p>
        </div>

        {/* Projects Carousel */}
        <div className="relative">
          {isLoading ? (
            // Loading skeletons - show in grid for loading state
            <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
              {Array.from({ length: 4 }).map((_, index) => (
                <Card key={index} className="border-2 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-3">
                      <Skeleton className="h-6 w-24" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Skeleton className="h-4 w-32 mb-3" />
                      <div className="flex flex-wrap gap-2">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <Skeleton key={i} className="h-5 w-16" />
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : displayProjects && displayProjects.length > 0 ? (
            <Carousel
              opts={{
                align: "start",
                loop: false,
                slidesToScroll: 1,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4 max-w-7xl mx-auto">
                {displayProjects.map((project, index) => (
                  <CarouselItem key={project._id} className="pl-2 md:pl-4 basis-full md:basis-1/2">
                    <Card 
                      className={`card-hover border-2 h-full ${project.featured ? 'border-primary/30 bg-gradient-to-br from-primary/5 to-primary-light/5' : 'border-border'}`}
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between mb-3">
                          <Badge variant="secondary" className="mb-2">
                            {project.domain}
                          </Badge>
                          <div className="flex items-center gap-2">
                            {project.featured && (
                              <Badge className="bg-gradient-primary text-primary-foreground border-0">
                                <Star className="h-3 w-3 mr-1" />
                                Featured
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="font-mono text-xs">
                            {project.id}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl font-bold text-foreground leading-tight">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground leading-relaxed line-clamp-3">
                          {project.abstract}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-6">
                        {/* Technologies */}
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3">Technologies Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 5).map((tech, techIndex) => (
                              <Badge key={techIndex} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                            {project.technologies.length > 5 && (
                              <Badge variant="outline" className="text-xs">
                                +{project.technologies.length - 5}
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Deliverables */}
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3">What You Get:</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {project.deliverables.slice(0, 4).map((item, deliverableIndex) => (
                              <div key={deliverableIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span className="line-clamp-1">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <Button asChild variant="outline" className="flex-1">
                              <Link to={`/projects/${project.id}`}>
                                View Details
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                            <Button 
                              className="flex-1 bg-primary hover:bg-primary-dark shadow-elegant group"
                              onClick={() => window.open('https://wa.me/918639648822', '_blank')}
                            >
                              Contact Us
                              <MessageCircle className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="flex -left-4 md:-left-12 lg:-left-16 h-10 w-10 md:h-12 md:w-12 bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-primary shadow-lg z-10" />
              <CarouselNext className="flex -right-4 md:-right-12 lg:-right-16 h-10 w-10 md:h-12 md:w-12 bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-primary shadow-lg z-10" />
            </Carousel>
          ) : (
            // Fallback when no projects available
            <div className="text-center py-16">
              <Code className="h-16 w-16 text-muted-foreground mx-auto mb-6 opacity-50" />
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {featuredError ? 'Unable to Load Projects' : 'No Projects Available'}
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                {featuredError 
                  ? 'We encountered an issue loading projects. Please try refreshing the page or contact support.'
                  : 'Check back soon for our latest projects!'}
              </p>
              {featuredError && (
                <Button 
                  onClick={() => window.location.reload()}
                  variant="outline"
                  className="mb-4"
                >
                  Refresh Page
                </Button>
              )}
            </div>
          )}
        </div>

        {/* View More CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            This is just a small sample. We have many more projects across all domains.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 group"
              asChild
            >
              <Link to="/projects/domain/AI%20%26%20Machine%20Learning">
                Browse AI Projects
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary-dark shadow-elegant px-8 group"
              onClick={() => window.open('https://wa.me/918639648822', '_blank')}
            >
              Contact Us
              <MessageCircle className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SampleProjectsSection;