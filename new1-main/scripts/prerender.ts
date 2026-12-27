import fs from 'fs';
import path from 'path';
import { ROUTES_SEO, RouteMetadata, buildBlogRouteWithFaqSchema, injectFaqSchemaIntoHtml } from '../src/lib/seoData';
import { BLOG_ARTICLES } from '../src/lib/blogArticlesData';
import { TENDER_KEYWORDS_DATA } from '../src/lib/tenderKeywordsData';
import { STATES_DATA, CITIES_DATA } from '../src/lib/locationData';
import { getAllSeoLandingPages } from '../src/lib/seoLandingPages';
import {
  generateSitemapIndexXml,
  formatUrlsetXml,
  buildAbsoluteUrl,
  getDefaultLastmod,
  crawlAllAppRoutes,
  isRouteIndexable,
  SitemapUrlEntry,
} from '../lib/sitemap';

const CANONICAL_BASE = 'https://www.bidtender4u.com';

// Build complete routes dictionary including blog articles and locations
const ALL_ROUTES: Record<string, RouteMetadata> = { ...ROUTES_SEO };

for (const article of BLOG_ARTICLES) {
  const articlePath = `/blog/${article.slug}`;
  ALL_ROUTES[articlePath] = buildBlogRouteWithFaqSchema(article);
}

if (ALL_ROUTES['/blog/fssai-licence-mandate-food-canteen-tenders']) {
  ALL_ROUTES['/blog/fssai-license-government-food-tenders-guide'] = {
    ...ALL_ROUTES['/blog/fssai-licence-mandate-food-canteen-tenders'],
    canonical: `${CANONICAL_BASE}/blog/fssai-licence-mandate-food-canteen-tenders`
  };
}

// Add state location hubs
for (const s of STATES_DATA) {
  if (!s || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.id) || !s.name) {
    throw new Error(`[prerender] Invalid state directory entry; correct src/lib/locationData.ts before building: ${JSON.stringify(s)}`);
  }
  const locPath = `/locations/${s.id}`;
  ALL_ROUTES[locPath] = {
    path: locPath,
    title: `${s.name} Government Tenders & GeM Consultancy | Bid Tender 4 U`,
    description: `Complete e-procurement bidding consultancy for ${s.name} state tenders (${s.portalName}). EMD exemption, Class-3 DSC, and GeM onboarding for ${s.keyCities.join(', ')}.`,
    keywords: `${s.name.toLowerCase()} tenders, ${s.portalName.toLowerCase()}, gem consultant ${s.name.toLowerCase()}`,
    canonical: `${CANONICAL_BASE}${locPath}`,
    breadcrumbTitle: s.name,
    h1: `${s.name} Government Tender Bidding & GeM Services`,
    lead: s.overview,
    keyPoints: [
      `Official State Portal: ${s.portalName}.`,
      `Annual Tender Volume: ${s.tenderVolume}.`,
      `Key Coverage: ${s.keyCities.join(', ')}.`,
      s.emdExemptionNote,
    ],
    relatedLinks: [
      { label: 'All India Locations Hub', path: '/locations', desc: 'Browse all 28 states and 50+ cities.' },
      { label: 'Tender Bidding Consultancy', path: '/tender-bidding-consultancy', desc: 'Expert bid packaging.' },
      { label: 'GeM Registration', path: '/gem-registration', desc: 'Statutory vendor onboarding.' },
      { label: 'Contact Us', path: '/contact-us', desc: 'Direct intake desk.' }
    ],
    pageType: 'service'
  };
}

// Add city location hubs
for (const c of CITIES_DATA) {
  if (!c || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.id) || !c.name || !c.state) {
    throw new Error(`[prerender] Invalid city directory entry; correct src/lib/locationData.ts before building: ${JSON.stringify(c)}`);
  }
  const locPath = `/locations/${c.id}`;
  ALL_ROUTES[locPath] = {
    path: locPath,
    title: `${c.name} Government Tender Bidding Consultancy | Bid Tender 4 U`,
    description: `Professional tender bidding consultancy and GeM portal assistance in ${c.name}, ${c.state}. Support for municipal tenders, railways, PSUs, and defense contracts.`,
    keywords: `${c.name.toLowerCase()} tender consultant, gem registration ${c.name.toLowerCase()}, ${(c.localSeoKeywords || []).join(', ').toLowerCase()}`,
    canonical: `${CANONICAL_BASE}${locPath}`,
    breadcrumbTitle: c.name,
    h1: `${c.name} Tender Bidding Consultancy & GeM Services`,
    lead: `Comprehensive tender bidding advisory, document compliance, and GeM onboarding for government vendors in ${c.name}, ${c.state}.`,
    keyPoints: [
      `Location: ${c.name}, ${c.district ? c.district + ', ' : ''}${c.state} (${c.region} Region).`,
      ...(c.mainPincode ? [`Main PIN code (user-supplied): ${c.mainPincode}.`] : []),
      ...(c.directoryCategory ? [`Directory category (user-supplied): ${c.directoryCategory}.`] : []),
      `Primary Procurement Portal: ${c.portal}.`,
      `Active Tenders Estimate: ${c.activeTendersEstimate}.`,
      `Key Authorities: ${c.keyAuthorities.join(', ')}.`,
      `Top Sectors: ${c.topSectors.join(', ')}.`,
    ],
    relatedLinks: [
      { label: 'All India Locations Hub', path: '/locations', desc: 'Browse all 28 states and 50+ cities.' },
      { label: 'Tender Bidding Consultancy', path: '/tender-bidding-consultancy', desc: 'Expert bid packaging.' },
      { label: 'GeM Registration', path: '/gem-registration', desc: 'Statutory vendor onboarding.' },
      { label: 'Contact Us', path: '/contact-us', desc: 'Direct intake desk.' }
    ],
    pageType: 'service'
  };
}

const SEO_LANDING_PAGES = getAllSeoLandingPages();
for (const page of SEO_LANDING_PAGES) {
  if (ALL_ROUTES[page.path]) {
    throw new Error(`[prerender] Duplicate route path generated: ${page.path}`);
  }
  if (!isRouteIndexable(page.path)) {
    throw new Error(`[prerender] Non-indexable SEO landing route generated: ${page.path}`);
  }
  ALL_ROUTES[page.path] = page;
}

// Dedicated GeM and ISO service landing pages. These are real app routes handled by ServiceDetail.
const EXPANDED_SERVICE_SLUGS = [
  'gem-code','gem-oem-code','gem-seller-registration','gem-service-provider','gem-product-catalogue',
  'iso-9001','iso-14001','iso-45001','iso-27001','iso-22000','iso-13485','iso-50001','iso-37001','iso-22301','iso-21001','iso-20000-1','iso-42001'
];
for (const slug of EXPANDED_SERVICE_SLUGS) {
  const pathName = `/services/${slug}`;
  const readable = slug.replace(/^iso-/, 'ISO ').replace(/^gem-/, 'GeM ').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  ALL_ROUTES[pathName] = {
    path: pathName,
    title: `${readable} Consultancy & Support | BidTender4U`,
    description: `BidTender4U provides guidance and documentation coordination for ${readable}. Service scope and requirements are confirmed against the applicable portal or standard.`,
    keywords: `${readable.toLowerCase()}, ${readable.toLowerCase()} consultancy, India`,
    canonical: `${CANONICAL_BASE}${pathName}`,
    breadcrumbTitle: readable,
    h1: `${readable} Consultancy & Support`,
    lead: `Practical consultancy and process guidance for businesses across India.`,
    keyPoints: ['Requirement and applicability review','Document preparation guidance','Portal or implementation process support','Final requirements depend on the relevant authority, portal and applicable standard.'],
    relatedLinks: [{label:'All Services',path:'/services',desc:'Browse BidTender4U consultancy services.'},{label:'Contact Us',path:'/contact-us',desc:'Discuss your requirement.'}],
    pageType: 'service'
  };
}


// Pre-render each keyword detail URL so every keyword sitemap entry resolves to a crawlable page.
for (const keyword of TENDER_KEYWORDS_DATA) {
  const pathName = `/tenders-by-keywords/${keyword.id}`;
  ALL_ROUTES[pathName] = {
    path: pathName,
    title: `${keyword.name} Tender Consultancy & Bid Support | BidTender4U`,
    description: keyword.description,
    keywords: keyword.keywords.join(', '),
    canonical: `${CANONICAL_BASE}${pathName}`,
    breadcrumbTitle: keyword.name,
    h1: `${keyword.name} – Tender Consultancy & Bid Support`,
    lead: keyword.description,
    keyPoints: ['Tender document and scope review','Eligibility and supporting document checklist guidance','Technical bid preparation and online submission assistance','Final requirements depend on the specific tender and issuing authority.'],
    relatedLinks: [{label:'Tender Bidding Consultancy',path:'/services/tender-bidding-consultancy',desc:'Tender preparation and submission support.'},{label:'Contact Us',path:'/contact-us',desc:'Discuss your tender requirement.'}],
    pageType: 'service'
  };
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderSeoLandingBody(routeData: RouteMetadata): string {
  if (!routeData.breadcrumbItems) return '';
  const breadcrumbs = routeData.breadcrumbItems.map((item, index) => {
    const name = escapeHtml(item.name);
    return `<li>${index ? '<span aria-hidden="true"> / </span>' : ''}${index === routeData.breadcrumbItems!.length - 1 ? `<span aria-current="page">${name}</span>` : `<a href="${escapeHtml(item.path)}">${name}</a>`}</li>`;
  }).join('');
  const keyPoints = routeData.keyPoints.map((point) => `<li>${escapeHtml(point)}</li>`).join('');
  const relatedLinks = routeData.relatedLinks.map((link) =>
    `<li><a href="${escapeHtml(link.path)}"><strong>${escapeHtml(link.label)}</strong><span>${escapeHtml(link.desc)}</span></a></li>`
  ).join('');
  const faqs = (routeData.faqItems || []).map((faq) =>
    `<section><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></section>`
  ).join('');

  return `<main id="seo-landing-content"><nav aria-label="Breadcrumb"><ol>${breadcrumbs}</ol></nav><header><p>BidTender4U · Consultancy</p><h1>${escapeHtml(routeData.h1)}</h1><p>${escapeHtml(routeData.lead)}</p><a href="/contact-us">Discuss this consultancy requirement</a></header><section><h2>How the consultancy can help</h2><p>Consultancy is based on your organisation’s information and the requirements in the applicable tender, portal, registration process or standard. The relevant authority makes all eligibility, approval and award decisions.</p><ul>${keyPoints}</ul></section>${faqs ? `<section><h2>Frequently asked questions</h2>${faqs}</section>` : ''}<nav aria-label="Related consultancy topics"><h2>Related topics and services</h2><ul>${relatedLinks}</ul></nav></main>`;
}

function renderSeoStructuredData(routeData: RouteMetadata): string {
  if (!routeData.breadcrumbItems) return '';
  const serviceSchema = {
    '@type': 'Service',
    name: routeData.h1,
    description: routeData.description,
    url: routeData.canonical,
    provider: { '@type': 'Organization', name: 'BidTender4U', url: CANONICAL_BASE },
    areaServed: { '@type': 'Country', name: 'India' },
  };
  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: routeData.breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [serviceSchema, breadcrumbSchema] })}</script>`;
}

function renderHtml(template: string, routeData: RouteMetadata): string {
  let html = template;

  // Replace title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(routeData.title)}</title>`);

  // Replace meta description
  if (html.includes('<meta name="description"')) {
    html = html.replace(
      /<meta name="description" content=".*?"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(routeData.description)}" />`
    );
  }

  // Replace meta keywords
  if (routeData.keywords && html.includes('<meta name="keywords"')) {
    html = html.replace(
      /<meta name="keywords" content=".*?"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtml(routeData.keywords)}" />`
    );
  }

  // Replace or inject canonical URL
  const canonicalTag = `<link rel="canonical" href="${escapeHtml(routeData.canonical)}" />`;
  if (html.includes('<!-- CANONICAL_URL_PLACEHOLDER -->')) {
    html = html.replace('<!-- CANONICAL_URL_PLACEHOLDER -->', canonicalTag);
  } else if (html.includes('<link rel="canonical"')) {
    html = html.replace(
      /<link rel="canonical" href=".*?"\s*\/?>/i,
      canonicalTag
    );
  } else {
    html = html.replace('</head>', `    ${canonicalTag}\n  </head>`);
  }

  // Replace og:title
  if (html.includes('<meta property="og:title"')) {
    html = html.replace(
      /<meta property="og:title" content=".*?"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(routeData.ogTitle || routeData.title)}" />`
    );
  }

  // Replace og:description
  if (html.includes('<meta property="og:description"')) {
    html = html.replace(
      /<meta property="og:description" content=".*?"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(routeData.ogDescription || routeData.description)}" />`
    );
  }

  // Replace or inject og:url
  const ogUrlTag = `<meta property="og:url" content="${escapeHtml(routeData.canonical)}" />`;
  if (html.includes('<!-- OG_URL_PLACEHOLDER -->')) {
    html = html.replace('<!-- OG_URL_PLACEHOLDER -->', ogUrlTag);
  } else if (html.includes('<meta property="og:url"')) {
    html = html.replace(
      /<meta property="og:url" content=".*?"\s*\/?>/i,
      ogUrlTag
    );
  } else {
    html = html.replace('</head>', `    ${ogUrlTag}\n  </head>`);
  }

  // Replace twitter:title
  if (html.includes('<meta name="twitter:title"')) {
    html = html.replace(
      /<meta name="twitter:title" content=".*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(routeData.ogTitle || routeData.title)}" />`
    );
  }

  // Set or replace twitter:url
  const twitterUrlTag =   `<meta name="twitter:url" content="${escapeHtml(routeData.canonical)}" />`;
  if (html.includes('<meta name="twitter:url"')) {
    html = html.replace(
      /<meta name="twitter:url" content=".*?"\s*\/?>/i,
      twitterUrlTag
    );
  } else {
    html = html.replace('</head>', `    ${twitterUrlTag}\n  </head>`);
  }

  // Replace twitter:description
  if (html.includes('<meta name="twitter:description"')) {
    html = html.replace(
      /<meta name="twitter:description" content=".*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(routeData.ogDescription || routeData.description)}" />`
    );
  }

  // Inject structured FAQPage Schema for articles that have FAQs
  if (routeData.faqSchemaJson) {
    html = injectFaqSchemaIntoHtml(html, routeData.faqSchemaJson);
  }
  if (routeData.breadcrumbItems) {
    html = html.replace('</head>', `${renderSeoStructuredData(routeData)}\n  </head>`);
    html = html.replace('<div id="root"></div>', `<div id="root">${renderSeoLandingBody(routeData)}</div>`);
  } else if (routeData.path === '/locations') {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"><main class="py-10 text-center"><h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">${escapeHtml(routeData.h1)}</h1></main></div>`
    );
  }

  return html;
}

async function prerender() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const indexHtmlPath = path.resolve(distDir, 'index.html');

  if (!fs.existsSync(indexHtmlPath)) {
    console.error('[Prerender] Error: dist/index.html not found! Run vite build first.');
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf-8');
  let generatedCount = 0;

  // 1. Explicitly render and overwrite root homepage: dist/index.html
  const homeHtml = renderHtml(baseTemplate, ALL_ROUTES['/']);
  fs.writeFileSync(indexHtmlPath, homeHtml, 'utf-8');
  generatedCount++;

  for (const [routePath, routeData] of Object.entries(ALL_ROUTES)) {
    if (routePath === '/') continue; // root already rendered above

    const cleanRoute = routePath.replace(/^\/+/, '');
    const pageHtml = renderHtml(baseTemplate, routeData);

    // 1. Write clean URL file: dist/cleanRoute.html
    const filePath = path.resolve(distDir, `${cleanRoute}.html`);
    const fileDir = path.dirname(filePath);
    if (!fs.existsSync(fileDir)) {
      fs.mkdirSync(fileDir, { recursive: true });
    }
    fs.writeFileSync(filePath, pageHtml, 'utf-8');

    // 2. Write directory index file: dist/cleanRoute/index.html
    const dirPath = path.resolve(distDir, cleanRoute);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(path.resolve(dirPath, 'index.html'), pageHtml, 'utf-8');

    generatedCount++;
  }

  const sitemapEntries = crawlAllAppRoutes({
    baseUrl: CANONICAL_BASE,
    includeLocations: true,
    includeKeywords: true,
    includeServices: true,
  });
  const knownSitemapUrls = new Set(sitemapEntries.map((entry) => entry.loc));
  for (const page of SEO_LANDING_PAGES) {
    if (knownSitemapUrls.has(page.canonical)) {
      throw new Error(`[prerender] Duplicate sitemap canonical URL: ${page.canonical}`);
    }
    knownSitemapUrls.add(page.canonical);
    sitemapEntries.push({
      loc: page.canonical,
      lastmod: getDefaultLastmod(),
      changefreq: 'monthly',
      priority: page.kind === 'city-service' ? 0.75 : 0.70,
    });
  }
  if (knownSitemapUrls.size !== sitemapEntries.length) {
    throw new Error(`[prerender] Sitemap route sources contain ${sitemapEntries.length - knownSitemapUrls.size} duplicate canonical URL(s).`);
  }
  for (const [routePath, routeData] of Object.entries(ALL_ROUTES)) {
    if (isRouteIndexable(routePath) && routeData.canonical && !knownSitemapUrls.has(routeData.canonical)) {
      throw new Error(`[prerender] Indexable route is missing from the sitemap: ${routePath} (${routeData.canonical})`);
    }
  }

  const maxUrlsPerSitemap = 50000;
  const sitemapChunks: SitemapUrlEntry[][] = [];
  for (let index = 0; index < sitemapEntries.length; index += maxUrlsPerSitemap) {
    sitemapChunks.push(sitemapEntries.slice(index, index + maxUrlsPerSitemap));
  }
  if (sitemapChunks.length === 0) sitemapChunks.push([]);
  const sitemapPaths = sitemapChunks.map((_, index) => index === 0 ? '/sitemap.xml' : `/sitemap-${index + 1}.xml`);
  const dynamicSitemaps: Record<string, string> = {};
  sitemapChunks.forEach((entries, index) => {
    dynamicSitemaps[sitemapPaths[index].slice(1)] = formatUrlsetXml(entries);
  });
  dynamicSitemaps['sitemap-index.xml'] = generateSitemapIndexXml(CANONICAL_BASE, getDefaultLastmod(), sitemapPaths);

  const publicDir = path.resolve(process.cwd(), 'public');
  const generatedSitemapFiles = new Set(Object.keys(dynamicSitemaps));
  for (const directory of [publicDir, distDir]) {
    for (const filename of fs.readdirSync(directory)) {
      if (!/^sitemap(?:-[a-z0-9-]+)?\.xml$/i.test(filename) || generatedSitemapFiles.has(filename)) {
        continue;
      }
      const staleFilePath = path.resolve(directory, filename);
      if (fs.statSync(staleFilePath).isFile()) {
        fs.unlinkSync(staleFilePath);
      }
    }
  }

  for (const [filename, content] of Object.entries(dynamicSitemaps)) {
    fs.writeFileSync(path.resolve(publicDir, filename), content, 'utf-8');
    fs.writeFileSync(path.resolve(distDir, filename), content, 'utf-8');
  }

  // Ensure robots.txt is present in dist
  const robotsSrc = path.resolve(publicDir, 'robots.txt');
  if (fs.existsSync(robotsSrc)) {
    fs.copyFileSync(robotsSrc, path.resolve(distDir, 'robots.txt'));
  }

  const cityServiceCount = SEO_LANDING_PAGES.filter((page) => page.kind === 'city-service').length;
  const nationalKeywordCount = SEO_LANDING_PAGES.filter((page) => page.kind === 'national-keyword').length;
  const otherSeoCount = SEO_LANDING_PAGES.length - cityServiceCount - nationalKeywordCount;
  console.log(`[SEO] Existing valid cities: ${CITIES_DATA.length}; city-service URLs: ${cityServiceCount}; national keyword URLs: ${nationalKeywordCount}; directory/support URLs: ${otherSeoCount}.`);
  console.log(`[Sitemap] Wrote ${sitemapChunks.length} sitemap file(s): ${sitemapPaths.map((sitemapPath, index) => `${sitemapPath} (${sitemapChunks[index].length} URLs)`).join(', ')}; sitemap index: /sitemap-index.xml.`);
  console.log(`[Prerender] Successfully pre-rendered ${generatedCount} static pages into dist/ for static hosting.`);
}

prerender().catch((err) => {
  console.error('[Prerender Error]', err);
  process.exit(1);
});
