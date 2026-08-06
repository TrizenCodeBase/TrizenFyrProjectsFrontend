import { useAuth } from '@/contexts/AuthContext';
import { resolveApiBaseUrl } from '@/lib/apiBaseUrl';

interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
  userId?: string;
  timestamp: Date;
  page: string;
  userAgent: string;
}

class AnalyticsService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = resolveApiBaseUrl(import.meta.env.VITE_API_URL);
  }

  // Track user actions
  async trackEvent(event: Omit<AnalyticsEvent, 'timestamp' | 'userAgent' | 'page'>) {
    try {
      const analyticsEvent: AnalyticsEvent = {
        ...event,
        timestamp: new Date(),
        userAgent: navigator.userAgent,
        page: window.location.pathname,
      };

      // Send to backend for storage
      await fetch(`${this.baseUrl}/analytics/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(analyticsEvent),
      });

      // Also log to console in development
      if (import.meta.env.DEV) {
        console.log('📊 Analytics Event:', analyticsEvent);
      }
    } catch (error) {
      console.warn('Failed to track analytics event:', error);
    }
  }

  // Track page views
  async trackPageView(page: string, userId?: string) {
    await this.trackEvent({
      action: 'page_view',
      category: 'navigation',
      label: page,
      userId,
    });
  }

  // Track domain clicks
  async trackDomainClick(domain: string, userId?: string) {
    await this.trackEvent({
      action: 'domain_click',
      category: 'engagement',
      label: domain,
      userId,
    });
  }

  // Track project interactions
  async trackProjectView(projectId: string, projectTitle: string, userId?: string) {
    await this.trackEvent({
      action: 'project_view',
      category: 'engagement',
      label: projectTitle,
      userId,
    });
  }

  // Track signup events
  async trackSignup(source: string, userId?: string) {
    await this.trackEvent({
      action: 'signup',
      category: 'conversion',
      label: source,
      userId,
    });
  }

  // Track login events
  async trackLogin(method: string, userId?: string) {
    await this.trackEvent({
      action: 'login',
      category: 'authentication',
      label: method,
      userId,
    });
  }

  // Track cart actions
  async trackCartAction(action: 'add' | 'remove', projectId: string, userId?: string) {
    await this.trackEvent({
      action: `cart_${action}`,
      category: 'ecommerce',
      label: projectId,
      userId,
    });
  }

  // Track wishlist actions
  async trackWishlistAction(action: 'add' | 'remove', projectId: string, userId?: string) {
    await this.trackEvent({
      action: `wishlist_${action}`,
      category: 'engagement',
      label: projectId,
      userId,
    });
  }
}

export const analyticsService = new AnalyticsService();
export default analyticsService;
