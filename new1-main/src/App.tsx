import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ServiceDetail } from './components/ServiceDetail';
import { CategoriesShowcase } from './components/CategoriesShowcase';
import { TenderEnablersSection } from './components/TenderEnablersSection';
import { GeMDocumentsSection } from './components/GeMDocumentsSection';
import { GeMProductListing } from './components/GeMProductListing';
import { OEMServices } from './components/OEMServices';
import { AboutUs } from './components/AboutUs';
import { ServicesBento } from './components/ServicesBento';
import { BiddingJourneyStepper } from './components/BiddingJourneyStepper';
import { PortalsMatrix } from './components/PortalsMatrix';
import { TenderInquirySection } from './components/TenderInquirySection';
import { TenderInquiryModal } from './components/TenderInquiryModal';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { DocumentChecklistModal } from './components/DocumentChecklistModal';
import { ExpertTenderInsights } from './components/ExpertTenderInsights';
import { LocationLandingHub } from './components/LocationLandingHub';
import { SitemapDirectory } from './components/SitemapDirectory';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { FreeTenderSummaryModal } from './components/FreeTenderSummaryModal';
import { FreeToolsHub } from './components/FreeToolsHub';
import { ProcurementBlog } from './components/ProcurementBlog';
import { TendersByKeywords } from './components/TendersByKeywords';
import { StatutoryLettersModal } from './components/StatutoryLettersModal';
import { LiveTenderRadarModal } from './components/LiveTenderRadarModal';
import { GoogleMapsLocatorModal } from './components/GoogleMapsLocatorModal';
import { PaymentDetailsModal } from './components/PaymentDetailsModal';
import { SeoHead } from './components/SeoHead';
import { SeoLandingPage } from './components/SeoLandingPage';
import { usePageSeo, applySeoToDocument, resolvePageMetadata } from './lib/seoManager';
import { ArrowLeft, ArrowRight, ShieldCheck, Phone, MessageCircle, FileText, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from './lib/constants';
import { ROUTES_SEO } from './lib/seoData';
import { getSeoLandingPage } from './lib/seoLandingPages';
import { useTheme } from './context/ThemeContext';

export type PageId = 
  | 'home' 
  | 'service-detail'
  | 'tender-bidding-consultancy'
  | 'gem-registration'
  | 'gem-product-listing'
  | 'oem-services'
  | 'about-us'
  | 'contact-us'
  | 'services'
  | 'gem-documents'
  | 'contact'
  | 'locations' 
  | 'insights' 
  | 'stories' 
  | 'certifications' 
  | 'categories' 
  | 'portals' 
  | 'faqs' 
  | 'sitemap' 
  | 'blog'
  | 'free-tender-summary'
  | 'free-tools'
  | 'payment-details'
  | 'gem-tender-consultancy'
  | 'msme-startup-tenders'
  | 'iso-dsc-certifications'
  | 'tenders-by-keywords'
  | 'seo-landing';

function getInitialRouteState(): {
  page: PageId;
  blogSlug?: string;
  keywordSlug?: string;
  seoLandingPath?: string;
  locationId: string;
  isFreeSummary: boolean;
  isPayment: boolean;
} {
  if (typeof window === 'undefined') {
    return { page: 'home', blogSlug: undefined, keywordSlug: undefined, locationId: 'all-india', isFreeSummary: false, isPayment: false };
  }
  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();

  const normalizedSeoPath = `/${pathname}`;
  if (
    normalizedSeoPath === '/keywords' ||
    normalizedSeoPath.startsWith('/keywords/') ||
    /^\/locations\/[^/]+\/[^/]+\/[^/]+$/.test(normalizedSeoPath)
  ) {
    return {
      page: 'seo-landing',
      blogSlug: undefined,
      keywordSlug: undefined,
      seoLandingPath: normalizedSeoPath,
      locationId: 'all-india',
      isFreeSummary: false,
      isPayment: false,
    };
  }

  const isFreeSummary =
    pathname === 'free-tender-summary' ||
    pathname === 'tender-summary' ||
    hash === 'tender-summary' ||
    hash === 'free-summary' ||
    hash === 'summary';

  const isPayment =
    pathname === 'payment' ||
    pathname === 'payment-details' ||
    pathname === 'pay' ||
    hash === 'payment' ||
    hash === 'payment-details' ||
    hash === 'pay';

  if (pathname.startsWith('services/')) {
    return { page: 'service-detail', blogSlug: undefined, keywordSlug: undefined, locationId: 'all-india', isFreeSummary, isPayment, serviceSlug: pathname.replace('services/', '') } as any;
  }

  if (pathname.startsWith('blog/')) {
    const slug = pathname.replace('blog/', '');
    return { page: 'blog', blogSlug: slug, locationId: 'all-india', isFreeSummary, isPayment };
  }
  if (hash.startsWith('blog-')) {
    const slug = hash.replace('blog-', '');
    return { page: 'blog', blogSlug: slug, locationId: 'all-india', isFreeSummary, isPayment };
  }

  if (pathname.startsWith('locations/') || hash.startsWith('locations-')) {
    const locId = pathname.startsWith('locations/')
      ? pathname.replace('locations/', '')
      : hash.replace('locations-', '');
    return { page: 'locations', blogSlug: undefined, keywordSlug: undefined, locationId: locId, isFreeSummary, isPayment };
  }

  if (pathname.startsWith('tenders-by-keywords/') || hash.startsWith('tenders-by-keywords-')) {
    const kwSlug = pathname.startsWith('tenders-by-keywords/')
      ? pathname.replace('tenders-by-keywords/', '')
      : hash.replace('tenders-by-keywords-', '');
    return { page: 'tenders-by-keywords', keywordSlug: kwSlug, blogSlug: undefined, locationId: 'all-india', isFreeSummary, isPayment };
  }

  if (pathname === 'tenders-by-keywords' || hash === 'tenders-by-keywords') {
    return { page: 'tenders-by-keywords', keywordSlug: undefined, blogSlug: undefined, locationId: 'all-india', isFreeSummary, isPayment };
  }

  const rawRoute = pathname || hash;
  if (!rawRoute || rawRoute === 'home') {
    return { page: 'home', blogSlug: undefined, keywordSlug: undefined, locationId: 'all-india', isFreeSummary, isPayment };
  }

  const normalizedRoute: PageId =
    rawRoute === 'contact' ? 'contact-us' :
    rawRoute === 'about' ? 'about-us' :
    (rawRoute as PageId);

  return { page: normalizedRoute, blogSlug: undefined, keywordSlug: undefined, locationId: 'all-india', isFreeSummary, isPayment };
}

export default function App() {
  const { theme } = useTheme();
  const initialRoute = useMemo(() => getInitialRouteState(), []);
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  useEffect(() => { if ((initialRoute as any).serviceSlug) setSelectedServiceSlug((initialRoute as any).serviceSlug); }, []);
  const [blogArticleSlug, setBlogArticleSlug] = useState<string | undefined>(initialRoute.blogSlug);
  const [selectedKeywordSlug, setSelectedKeywordSlug] = useState<string | undefined>(initialRoute.keywordSlug);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [isFreeSummaryOpen, setIsFreeSummaryOpen] = useState(initialRoute.isFreeSummary);
  const [isLettersModalOpen, setIsLettersModalOpen] = useState(false);
  const [defaultLetterType, setDefaultLetterType] = useState<'oem' | 'representation' | 'acceptance'>('oem');
  const [isRadarModalOpen, setIsRadarModalOpen] = useState(false);
  const [radarInitialQuery, setRadarInitialQuery] = useState('');
  const [isMapsModalOpen, setIsMapsModalOpen] = useState(false);
  const [mapsInitialQuery, setMapsInitialQuery] = useState('');
  const [isLeadsModalOpen, setIsLeadsModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(initialRoute.isPayment);
  const [selectedService, setSelectedService] = useState<string>('Tender Bidding Consultancy');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>('tender-bidding-consultancy');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [selectedLocationId, setSelectedLocationId] = useState<string>(initialRoute.locationId);
  const [seoLandingPath, setSeoLandingPath] = useState<string | undefined>(initialRoute.seoLandingPath);

  // React Hook: Dynamically synchronize canonical, Open Graph, Twitter cards, and Schema.org JSON-LD
  usePageSeo({
    page:
      currentPage === 'locations' && selectedLocationId && selectedLocationId !== 'all-india'
        ? `locations/${selectedLocationId}`
        : currentPage === 'seo-landing' && seoLandingPath
        ? seoLandingPath
        : currentPage === 'blog' && blogArticleSlug
        ? `blog/${blogArticleSlug}`
        : currentPage === 'service-detail'
        ? `services/${selectedServiceSlug}`
        : currentPage,
    articleSlug: blogArticleSlug,
  });

  // Imperative helper for immediate document head synchronization on route change
  const updateDocumentHead = (page: string, slug?: string) => {
    const meta = resolvePageMetadata(page, slug);
    applySeoToDocument(meta);
  };

  // Synchronize with URL pathname and hash on load, popstate, and hashchange
  useEffect(() => {
    const parseLocation = () => {
      const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const normalizedSeoPath = `/${pathname}`;
      if (
        normalizedSeoPath === '/keywords' ||
        normalizedSeoPath.startsWith('/keywords/') ||
        /^\/locations\/[^/]+\/[^/]+\/[^/]+$/.test(normalizedSeoPath)
      ) {
        setSeoLandingPath(normalizedSeoPath);
        setCurrentPage('seo-landing');
        updateDocumentHead(normalizedSeoPath);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (
        pathname === 'free-tender-summary' ||
        pathname === 'tender-summary' ||
        hash === 'tender-summary' ||
        hash === 'free-summary' ||
        hash === 'summary'
      ) {
        setIsFreeSummaryOpen(true);
      }
      if (
        pathname === 'payment' ||
        pathname === 'payment-details' ||
        pathname === 'pay' ||
        hash === 'payment' ||
        hash === 'payment-details' ||
        hash === 'pay'
      ) {
        setIsPaymentModalOpen(true);
      }

      // Dedicated consultancy service pages: /services/service-slug
      if (pathname.startsWith('services/')) {
        const slug = pathname.replace('services/', '');
        setSelectedServiceSlug(slug);
        setCurrentPage('service-detail');
        updateDocumentHead('services');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Handle blog article paths: /blog/slug or #blog-slug
      if (pathname.startsWith('blog/')) {
        const slug = pathname.replace('blog/', '');
        setBlogArticleSlug(slug);
        setCurrentPage('blog');
        updateDocumentHead('blog', slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (hash.startsWith('blog-')) {
        const slug = hash.replace('blog-', '');
        setBlogArticleSlug(slug);
        setCurrentPage('blog');
        updateDocumentHead('blog', slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Handle locations paths: /locations/slug or #locations-slug
      if (pathname.startsWith('locations/') || hash.startsWith('locations-')) {
        const locId = pathname.startsWith('locations/')
          ? pathname.replace('locations/', '')
          : hash.replace('locations-', '');
        setSelectedLocationId(locId);
        setCurrentPage('locations');
        setBlogArticleSlug(undefined);
        setSelectedKeywordSlug(undefined);
        updateDocumentHead('locations', locId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Handle tenders-by-keywords paths: /tenders-by-keywords or /tenders-by-keywords/slug
      if (pathname.startsWith('tenders-by-keywords/') || hash.startsWith('tenders-by-keywords-')) {
        const kwSlug = pathname.startsWith('tenders-by-keywords/')
          ? pathname.replace('tenders-by-keywords/', '')
          : hash.replace('tenders-by-keywords-', '');
        setSelectedKeywordSlug(kwSlug);
        setCurrentPage('tenders-by-keywords');
        setBlogArticleSlug(undefined);
        updateDocumentHead(`tenders-by-keywords/${kwSlug}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (pathname === 'tenders-by-keywords' || hash === 'tenders-by-keywords') {
        setSelectedKeywordSlug(undefined);
        setCurrentPage('tenders-by-keywords');
        setBlogArticleSlug(undefined);
        updateDocumentHead('tenders-by-keywords');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Check clean pathname first, fallback to hash
      const rawRoute = pathname || hash;
      if (!rawRoute || rawRoute === 'home') {
        setCurrentPage('home');
        setBlogArticleSlug(undefined);
        setSelectedKeywordSlug(undefined);
        updateDocumentHead('home');
        return;
      }

      // Normalize aliases
      const normalizedRoute: PageId =
        rawRoute === 'contact' ? 'contact-us' :
        rawRoute === 'about' ? 'about-us' :
        (rawRoute as PageId);

      const validPages: PageId[] = [
        'home', 'tender-bidding-consultancy', 'gem-registration', 'gem-product-listing',
        'oem-services', 'about-us', 'contact-us', 'locations', 'insights', 'stories',
        'services', 'gem-documents', 'contact', 'free-tools',
        'certifications', 'categories', 'portals', 'faqs', 'sitemap', 'blog',
        'free-tender-summary', 'payment-details', 'gem-tender-consultancy',
        'msme-startup-tenders', 'iso-dsc-certifications', 'tenders-by-keywords'
      ];

      if (validPages.includes(normalizedRoute)) {
        if (normalizedRoute !== 'blog') {
          setBlogArticleSlug(undefined);
        }
        setCurrentPage(normalizedRoute);
        updateDocumentHead(normalizedRoute);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentPage('home');
        updateDocumentHead('home');
      }
    };

    parseLocation();

    window.addEventListener('popstate', parseLocation);
    window.addEventListener('hashchange', parseLocation);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
        setIsLeadsModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('popstate', parseLocation);
      window.removeEventListener('hashchange', parseLocation);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navigateTo = (page: string, articleSlug?: string) => {
    let targetPath = '/';
    let targetPage: PageId = 'home';

    const cleanSeoPath = `/${page.toLowerCase().replace(/^\/+|\/+$/g, '')}`;
    if (
      (cleanSeoPath === '/keywords' ||
        cleanSeoPath.startsWith('/keywords/') ||
        /^\/locations\/[^/]+\/[^/]+\/[^/]+$/.test(cleanSeoPath)) &&
      getSeoLandingPage(cleanSeoPath)
    ) {
      setSeoLandingPath(cleanSeoPath);
      setCurrentPage('seo-landing');
      window.history.pushState({}, '', cleanSeoPath);
      updateDocumentHead(cleanSeoPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page.toLowerCase().startsWith('/services/') || page.toLowerCase().startsWith('services/')) {
      const slug = page.toLowerCase().replace(/^\/+/, '').replace('services/', '');
      setSelectedServiceSlug(slug);
      setCurrentPage('service-detail');
      window.history.pushState({}, '', `/services/${slug}`);
      updateDocumentHead('services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'blog' && articleSlug) {
      targetPath = `/blog/${articleSlug}`;
      setBlogArticleSlug(articleSlug);
      setCurrentPage('blog');
      window.history.pushState({}, '', targetPath);
      updateDocumentHead('blog', articleSlug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'tenders-by-keywords') {
      if (articleSlug) {
        targetPath = `/tenders-by-keywords/${articleSlug}`;
        setSelectedKeywordSlug(articleSlug);
      } else {
        targetPath = '/tenders-by-keywords';
        setSelectedKeywordSlug(undefined);
      }
      setBlogArticleSlug(undefined);
      setCurrentPage('tenders-by-keywords');
      window.history.pushState({}, '', targetPath);
      updateDocumentHead(articleSlug ? `tenders-by-keywords/${articleSlug}` : 'tenders-by-keywords');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const clean = page.toLowerCase().replace(/^\/+|\/+$/g, '');
    if (clean === 'payment' || clean === 'payment-details' || clean === 'pay') {
      setIsPaymentModalOpen(true);
      targetPage = 'payment-details';
      targetPath = '/payment-details';
    } else if (clean === 'free-tender-summary' || clean === 'tender-summary' || clean === 'free-summary' || clean === 'summary') {
      setIsFreeSummaryOpen(true);
      targetPage = 'free-tender-summary';
      targetPath = '/free-tender-summary';
    } else if (clean === 'gem-registration') {
      targetPage = 'gem-registration';
      targetPath = '/gem-registration';
    } else if (clean === 'gem-documents') {
      targetPage = 'gem-documents';
      targetPath = '/gem-documents';
    } else if (clean === 'gem-product-listing') {
      targetPage = 'gem-product-listing';
      targetPath = '/gem-product-listing';
    } else if (clean === 'oem-services') {
      targetPage = 'oem-services';
      targetPath = '/oem-services';
    } else if (clean === 'services') {
      targetPage = 'services';
      targetPath = '/services';
    } else if (clean === 'tender-bidding-consultancy') {
      targetPage = 'tender-bidding-consultancy';
      targetPath = '/tender-bidding-consultancy';
    } else if (clean === 'gem-tender-consultancy') {
      targetPage = 'gem-tender-consultancy';
      targetPath = '/gem-tender-consultancy';
    } else if (clean === 'about-us' || clean === 'about') {
      targetPage = 'about-us';
      targetPath = '/about-us';
    } else if (clean === 'contact-us' || clean === 'contact') {
      targetPage = 'contact-us';
      targetPath = '/contact-us';
    } else if (clean === 'home' || !clean) {
      targetPage = 'home';
      targetPath = '/';
    } else {
      targetPage = clean as PageId;
      targetPath = `/${clean}`;
    }

    setBlogArticleSlug(undefined);
    setCurrentPage(targetPage);
    window.history.pushState({}, '', targetPath);
    updateDocumentHead(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiryForm = (category?: string, service?: string, city?: string) => {
    if (category) setSelectedCategory(category);
    if (service) setSelectedService(service);
    if (city) setSelectedCity(city);
    setIsInquiryModalOpen(true);
  };

  const handleSelectServiceFromBento = (serviceTitle: string) => {
    handleOpenInquiryForm(undefined, serviceTitle);
  };

  const handleSelectCategory = (categoryName: string) => {
    handleOpenInquiryForm(categoryName, undefined);
  };

  const handleSelectLocationFromSitemap = (locId: string) => {
    setSelectedLocationId(locId);
    navigateTo('locations');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950 transition-colors duration-200 app-root">
      {/* 3-Zone Header with Decongested Hamburger Navigation */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenChecklistModal={() => setIsChecklistOpen(true)}
        onScrollToForm={() => handleOpenInquiryForm()}
        onOpenFreeSummaryModal={() => setIsFreeSummaryOpen(true)}
        onOpenLettersModal={() => {
          setDefaultLetterType('oem');
          setIsLettersModalOpen(true);
        }}
        onOpenRadarModal={(q) => {
          setRadarInitialQuery(q || '');
          setIsRadarModalOpen(true);
        }}
        onOpenMapsModal={(q) => {
          setMapsInitialQuery(q || '');
          setIsMapsModalOpen(true);
        }}
        onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
      />

      {/* Main Multi-Page View Container */}
      <main className="flex-1 pb-16 sm:pb-0">
        {currentPage === 'seo-landing' && seoLandingPath && (() => {
          const page = getSeoLandingPage(seoLandingPath);
          return page ? (
            <SeoLandingPage
              page={page}
              onEnquire={(service) => handleOpenInquiryForm(undefined, service)}
            />
          ) : null;
        })()}

        {currentPage === 'service-detail' && (
          <ServiceDetail slug={selectedServiceSlug} onBack={() => navigateTo('services')} onEnquire={(service) => handleOpenInquiryForm(undefined, service)} />
        )}

        {/* PAGE 1: HOME (Front page is clean, fast, and simple) */}
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenInquiryModal={handleOpenInquiryForm}
            onOpenChecklistModal={() => setIsChecklistOpen(true)}
            onOpenFreeSummaryModal={() => setIsFreeSummaryOpen(true)}
            onOpenRadarModal={(q) => {
              setRadarInitialQuery(q || '');
              setIsRadarModalOpen(true);
            }}
            onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
          />
        )}

        {/* PAGE: FREE TENDER & BUSINESS TOOLS */}
        {currentPage === 'free-tools' && (
          <FreeToolsHub onOpenInquiry={() => handleOpenInquiryForm()} />
        )}

        {/* PAGE: EXPERT TENDER INSIGHTS & GFR GUIDES */}
        {currentPage === 'insights' && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Expert Tender Insights & GFR Guides
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  Practical tender documentation guides, eligibility checklists and procurement-process explainers. Always verify current tender clauses and official procurement rules.
                </p>
              </div>
            </div>

            <ExpertTenderInsights onOpenInquiry={handleOpenInquiryForm} />
          </div>
        )}

        {/* PAGE: SUCCESS STORIES & CASE STUDIES */}
        {currentPage === 'stories' && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Client Case Studies
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  Client-approved and verifiable case studies will be published here when supporting records and permission are available.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* PAGE: GEM REGISTRATION DOCUMENTS (Full Statutory Checklist) */}
        {(currentPage === 'gem-documents' || currentPage === 'gem-registration') && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Document Requirements for GeM Registration
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  Statutory documents for Primary Sellers, OEMs, and Resellers on Government e-Marketplace (GeM 4.0).
                </p>
              </div>
            </div>

            <GeMDocumentsSection onOpenInquiry={handleOpenInquiryForm} />
          </div>
        )}

        {/* PAGE: GEM PRODUCT LISTING & CATALOG MANAGEMENT */}
        {currentPage === 'gem-product-listing' && (
          <div className="animate-in fade-in duration-200">
            <GeMProductListing
              onNavigate={navigateTo}
              onOpenInquiry={handleOpenInquiryForm}
            />
          </div>
        )}

        {/* PAGE: OEM SERVICES & BRAND APPROVAL */}
        {currentPage === 'oem-services' && (
          <div className="animate-in fade-in duration-200">
            <OEMServices
              onNavigate={navigateTo}
              onOpenInquiry={handleOpenInquiryForm}
              onOpenLettersModal={(type) => {
                setDefaultLetterType(type || 'oem');
                setIsLettersModalOpen(true);
              }}
            />
          </div>
        )}

        {/* PAGE: ABOUT US (Company Track Record, Ahmedabad HQ) */}
        {currentPage === 'about-us' && (
          <div className="animate-in fade-in duration-200">
            <AboutUs
              onNavigate={navigateTo}
              onOpenInquiry={handleOpenInquiryForm}
              onOpenMapsModal={(q) => {
                setMapsInitialQuery(q || '');
                setIsMapsModalOpen(true);
              }}
            />
          </div>
        )}

        {/* SERVICE DIRECTORY: individual service briefs are available from each link */}
        {(currentPage === 'services' || currentPage === 'tender-bidding-consultancy') && (
          <section className="bg-[#FAFAF8] min-h-[70vh]">
            <div className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
              <button onClick={() => navigateTo('home')} className="text-sm font-semibold text-slate-500 hover:text-[#A47C3D]">← Back to Home</button>
              <p className="mt-8 text-[11px] uppercase tracking-[.2em] font-bold text-[#A47C3D]">What we do</p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-[#172B45]">Our Consultancy Services</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">Select a service to understand the scope of assistance, working process and how to contact our team.</p>
              <div className="mt-10 grid sm:grid-cols-2 gap-3">
                {[
                  ['Tender Bidding Consultancy','tender-bidding-consultancy','Tender participation support from document review to bid submission.'],
                  ['GeM Tender Consultancy','gem-tender-consultancy','Guidance for GeM seller processes and tender participation.'],
                  ['Non-GeM / eProcurement Bidding','non-gem-tender-consultancy','Support for central, state and PSU e-procurement bids.'],
                  ['Tender Document Review','tender-document-review','Review of tender conditions, eligibility and submission requirements.'],
                  ['Eligibility & Compliance Assessment','eligibility-compliance','Credential review against tender qualification conditions.'],
                  ['Bid Documentation & Preparation','bid-documentation','Assistance with technical documents, forms and annexures.'],
                  ['Online Bid Submission Support','online-bid-submission','Portal, DSC and online submission guidance.'],
                  ['ISO Certification Consultancy','iso-certification','Guidance and coordination for applicable ISO certifications.'],
                  ['MSME / Udyam Registration Assistance','msme-udyam','Assistance with registration process and documentation.'],
                  ['OEM Authorization & OEM Code Support','oem-authorization','Guidance for OEM-related requirements and authorisation.'],
                  ['GeM Seller Registration & Product Listing','gem-registration','Seller onboarding and catalogue listing assistance.'],
                  ['DSC & Digital Signature Support','dsc-support','Digital signature and portal mapping guidance.'],
                ].map(([title,slug,desc]) => (
                  <button key={slug} onClick={() => navigateTo(`/services/${slug}`)} className="group rounded-lg border border-slate-200 bg-white p-5 text-left hover:border-[#B38A45] hover:shadow-sm transition-all">
                    <span className="block text-base font-semibold text-[#172B45] group-hover:text-[#8D682F]">{title}</span>
                    <span className="block mt-2 text-sm leading-6 text-slate-500">{desc}</span>
                    <span className="inline-flex items-center gap-2 mt-4 text-xs font-bold text-[#9A7536]">View service <ArrowRight className="w-3.5 h-3.5"/></span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PAGE 3: CERTIFICATIONS & DSC (All Types ISO, DSC Token & GeM Codes) */}
        {currentPage === 'certifications' && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  ISO Certification, Class-3 DSC & GeM Authorization
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  Instant eligibility boosters: All types of ISO certifications (9001, 14001, 45001, 27001), Class-3 DSC tokens, and official GeM OEM authorization codes.
                </p>
              </div>
            </div>

            <TenderEnablersSection
              onSelectEnabler={(enablerTitle) => handleOpenInquiryForm(undefined, enablerTitle)}
            />
          </div>
        )}

        {/* PAGE 4: CATEGORIES (12+ Major Industry Verticals) */}
        {currentPage === 'categories' && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Tender Industry & Product Categories
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  We assist contractors and vendors in bidding across 12+ government procurement categories on GeM, CPPP, and State Portals.
                </p>
              </div>
            </div>

            <CategoriesShowcase onSelectCategory={handleSelectCategory} />
          </div>
        )}

        {/* PAGE 5: PORTALS (GeM, nProcure, SPPP, CPPP, IREPS, Defense) */}
        {currentPage === 'portals' && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  E-Procurement Portals Covered
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  Pan-India coverage: Central ministries, state departments, railways, defense, and public sector undertakings.
                </p>
              </div>
            </div>

            <PortalsMatrix />
          </div>
        )}

        {/* PAGE 6: FAQS (Searchable Tender Knowledge Hub) */}
        {currentPage === 'faqs' && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Tender FAQs & Regulatory Guidelines
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  Key answers regarding EMD exemption (GFR Rule 170), Class-3 DSC rules, GeM cautions, and technical qualification criteria.
                </p>
              </div>
            </div>

            <FAQSection />
          </div>
        )}

        {/* PAGE 7: CONTACT / INQUIRE (Dedicated Document Submission Desk) */}
        {(currentPage === 'contact' || currentPage === 'contact-us') && (
          <div className="animate-in fade-in duration-200">
            {/* Page Header Banner */}
            <div className="bg-white border-b border-slate-200 py-12 px-4 text-center shadow-xs">
              <div className="max-w-4xl mx-auto">
                <button
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-extrabold mb-3 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Contact & Submit Tender Document
                </h1>
                <p className="mt-3 text-slate-600 font-medium text-sm sm:text-base max-w-2xl mx-auto">
                  Submit your tender document (NIT/RFP) for a preliminary eligibility review or visit our registered office in Ahmedabad, Gujarat.
                </p>
              </div>
            </div>

            <TenderInquirySection
              preselectedService={selectedService}
              preselectedCategory={selectedCategory}
              onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
            />
          </div>
        )}

        {/* PAGE: DYNAMIC SITEMAP & DEEP CRAWL DIRECTORY */}
        {currentPage === 'sitemap' && (
          <div className="animate-in fade-in duration-200">
            <SitemapDirectory
              onNavigate={navigateTo}
              onSelectLocation={handleSelectLocationFromSitemap}
              onOpenInquiry={handleOpenInquiryForm}
            />
          </div>
        )}

        {/* PAGE: ALL INDIA, 28 STATES & 50+ CITIES GEOGRAPHIC SEO HUB */}
        {currentPage === 'locations' && (
          <div className="animate-in fade-in duration-200">
            <LocationLandingHub
              onOpenInquiry={handleOpenInquiryForm}
              onOpenMapsModal={(q) => {
                setMapsInitialQuery(q || '');
                setIsMapsModalOpen(true);
              }}
              initialLocationId={selectedLocationId}
              onLocationChange={(locId) => {
                setSelectedLocationId(locId);
                updateDocumentHead(`locations/${locId}`);
              }}
            />
          </div>
        )}

        {/* PAGE: GOVERNMENT PROCUREMENT BLOG (Long-form regulatory analysis & tender trends) */}
        {currentPage === 'blog' && (
          <div className="animate-in fade-in duration-200">
            <ProcurementBlog
              onNavigate={navigateTo}
              onOpenInquiry={handleOpenInquiryForm}
              onOpenFreeSummaryModal={() => setIsFreeSummaryOpen(true)}
              initialArticleSlug={blogArticleSlug}
              onArticleChange={(slug) => {
                setBlogArticleSlug(slug || undefined);
                if (slug) {
                  updateDocumentHead('blog', slug);
                } else {
                  updateDocumentHead('blog');
                }
              }}
            />
          </div>
        )}

        {/* PAGE: TENDERS BY KEYWORDS & TRADE SECTOR DIRECTORY */}
        {currentPage === 'tenders-by-keywords' && (
          <div className="animate-in fade-in duration-200">
            <TendersByKeywords
              onOpenInquiry={handleOpenInquiryForm}
              onNavigate={navigateTo}
              initialKeywordSlug={selectedKeywordSlug}
            />
          </div>
        )}
      </main>

      {/* Authoritative Footer with Full Site Navigation */}
      <Footer
        onOpenChecklistModal={() => setIsChecklistOpen(true)}
        onScrollToForm={() => handleOpenInquiryForm()}
        onNavigate={navigateTo}
        onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
      />

      {/* Free Tender Summary Diagnostic Modal */}
      <FreeTenderSummaryModal
        isOpen={isFreeSummaryOpen}
        onClose={() => setIsFreeSummaryOpen(false)}
        onOpenInquiry={handleOpenInquiryForm}
        onOpenRadarModal={(q) => {
          setRadarInitialQuery(q || '');
          setIsRadarModalOpen(true);
        }}
        onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
      />

      {/* Instant Tender Inquiry Popup Modal (Opens from any button) */}
      <TenderInquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        initialCategory={selectedCategory}
        initialService={selectedService}
        initialCity={selectedCity}
        onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
      />


      {/* Interactive Compliance Audit Modal */}
      <DocumentChecklistModal
        isOpen={isChecklistOpen}
        onClose={() => setIsChecklistOpen(false)}
        onOpenLettersModal={() => setIsLettersModalOpen(true)}
      />

      {/* Official Tender Letters & Statutory Proforma Formats Modal */}
      <StatutoryLettersModal
        isOpen={isLettersModalOpen}
        onClose={() => setIsLettersModalOpen(false)}
        defaultLetter={defaultLetterType}
        onOpenInquiry={handleOpenInquiryForm}
      />

      {/* Live Tender & Regulatory Radar (Google Search Grounding) Modal */}
      <LiveTenderRadarModal
        isOpen={isRadarModalOpen}
        onClose={() => setIsRadarModalOpen(false)}
        initialQuery={radarInitialQuery}
        onOpenInquiry={handleOpenInquiryForm}
      />

      {/* Google Maps Grounded Procurement & Office Locator Modal */}
      <GoogleMapsLocatorModal
        isOpen={isMapsModalOpen}
        onClose={() => setIsMapsModalOpen(false)}
        initialQuery={mapsInitialQuery}
        onOpenInquiry={handleOpenInquiryForm}
      />

      {/* Official UPI Payment Details Modal */}
      <PaymentDetailsModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        serviceName={selectedService}
      />

      {/* Simple contact navigation is provided in the header and footer. */}
    </div>
  );
}
