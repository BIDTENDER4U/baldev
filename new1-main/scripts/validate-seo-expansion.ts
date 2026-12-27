import fs from 'node:fs';
import path from 'node:path';
import { CITIES_DATA } from '../src/lib/locationData';
import {
  CITY_SERVICES,
  getAllSeoLandingPages,
  getCityServiceLandingPages,
  getNationalKeywordLandingPages,
} from '../src/lib/seoLandingPages';

const projectDir = process.cwd();
const distDir = path.resolve(projectDir, 'dist');
const validationErrors: string[] = [];
const generatedPages = getAllSeoLandingPages();
const cityServicePages = getCityServiceLandingPages();
const nationalKeywordPages = getNationalKeywordLandingPages();
const validCities = CITIES_DATA.filter((city) => Boolean(city && city.id && city.name && city.state));
const invalidCities = CITIES_DATA.filter((city) => !city || !city.id || !city.name || !city.state);
const cityIds = validCities.map((city) => city.id);

function assert(condition: boolean, message: string): void {
  if (!condition) validationErrors.push(message);
}

function extractXmlLocations(xml: string, tag: 'loc'): string[] {
  return [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/g)]
    .map((match) => match[1].trim());
}

function resolveHtmlForUrl(url: string): string | undefined {
  const pathname = decodeURIComponent(new URL(url).pathname).replace(/\/+$/, '');
  const relativePath = pathname.replace(/^\/+/, '');
  const directPath = path.resolve(distDir, relativePath);
  if (relativePath && fs.existsSync(directPath) && fs.statSync(directPath).isFile()) {
    return fs.readFileSync(directPath, 'utf8');
  }
  const candidates = pathname
    ? [`${path.resolve(distDir, relativePath)}.html`, path.resolve(distDir, relativePath, 'index.html')]
    : [path.resolve(distDir, 'index.html')];
  const htmlPath = candidates.find((candidate) => fs.existsSync(candidate));
  return htmlPath ? fs.readFileSync(htmlPath, 'utf8') : undefined;
}

function decodeHtml(value: string): string {
  return value.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function extractAttribute(html: string, expression: RegExp): string | undefined {
  const match = html.match(expression);
  return match?.[1] ? decodeHtml(match[1]) : undefined;
}

assert(fs.existsSync(distDir), 'Production output is missing; run npm run build first.');
assert(validCities.length >= 610, `Expected at least 610 existing city records; found ${validCities.length} valid records (${invalidCities.length} invalid entries). Do not invent replacement cities.`);
assert(invalidCities.length === 0, `Found ${invalidCities.length} invalid or empty city records: ${invalidCities.map((city, index) => `${index}:${JSON.stringify(city)}`).join(', ')}`);
assert(new Set(cityIds).size === validCities.length, 'Existing city IDs contain duplicates.');
assert(cityServicePages.length === validCities.length * CITY_SERVICES.length, 'Not every valid city/service combination has a generated page.');
assert(validCities.every((city) => CITY_SERVICES.every((service) =>
  cityServicePages.some((page) => page.path.endsWith(`/${city.id}/${service.slug}`))
)), 'At least one valid city or service slug is missing from the generated page set.');
assert(nationalKeywordPages.length >= 400, `Expected at least 400 national keyword pages; found ${nationalKeywordPages.length}.`);

const generatedPaths = generatedPages.map((page) => page.path);
const generatedTitles = generatedPages.map((page) => page.title);
const generatedDescriptions = generatedPages.map((page) => page.description);
const generatedCanonicals = generatedPages.map((page) => page.canonical);
assert(new Set(generatedPaths).size === generatedPaths.length, 'Generated SEO landing pages contain duplicate paths.');
assert(new Set(generatedTitles).size === generatedTitles.length, 'Generated SEO landing pages contain duplicate titles.');
assert(new Set(generatedDescriptions).size === generatedDescriptions.length, 'Generated SEO landing pages contain duplicate descriptions.');
assert(new Set(generatedCanonicals).size === generatedCanonicals.length, 'Generated SEO landing pages contain duplicate canonical URLs.');

const sitemapIndexPath = path.resolve(distDir, 'sitemap-index.xml');
assert(fs.existsSync(sitemapIndexPath), 'Sitemap index is missing from production output.');
const sitemapIndexXml = fs.existsSync(sitemapIndexPath) ? fs.readFileSync(sitemapIndexPath, 'utf8') : '';
const sitemapUrls = extractXmlLocations(sitemapIndexXml, 'loc');
assert(sitemapUrls.length > 0, 'Sitemap index contains no sitemap entries.');

const sitemapEntries: string[] = [];
for (const sitemapUrl of sitemapUrls) {
  const sitemapXml = resolveHtmlForUrl(sitemapUrl);
  if (!sitemapXml) {
    validationErrors.push(`Sitemap index URL does not map to a file: ${sitemapUrl}`);
    continue;
  }
  sitemapEntries.push(...extractXmlLocations(sitemapXml, 'loc'));
}
assert(sitemapEntries.length > 5000, `Expected more than 5,000 unique URLs in indexed sitemaps; found ${sitemapEntries.length}.`);
assert(new Set(sitemapEntries).size === sitemapEntries.length, 'Indexed sitemap files contain duplicate URLs.');

let missingSitemapPages = 0;
for (const page of generatedPages) {
  if (!sitemapEntries.includes(page.canonical)) {
    missingSitemapPages++;
    validationErrors.push(`Generated page is missing from the sitemap: ${page.path}`);
  }
}

let brokenInternalLinks = 0;
let invalidMetadataPages = 0;
const actualTitles = new Set<string>();
const actualDescriptions = new Set<string>();
const actualCanonicals = new Set<string>();
for (const page of generatedPages) {
  const html = resolveHtmlForUrl(page.canonical);
  if (!html) {
    invalidMetadataPages++;
    validationErrors.push(`Generated URL does not map to a prerendered HTML page: ${page.canonical}`);
    continue;
  }
  const title = extractAttribute(html, /<title>([\s\S]*?)<\/title>/i);
  const description = extractAttribute(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = extractAttribute(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const ogTitle = extractAttribute(html, /<meta\s+property="og:title"\s+content="([^"]*)"/i);
  const ogDescription = extractAttribute(html, /<meta\s+property="og:description"\s+content="([^"]*)"/i);
  const ogUrl = extractAttribute(html, /<meta\s+property="og:url"\s+content="([^"]*)"/i);
  const robots = extractAttribute(html, /<meta\s+name="robots"\s+content="([^"]*)"/i);
  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;
  if (!title || !description || !canonical || !ogTitle || !ogDescription || ogUrl !== page.canonical ||
      !robots || /noindex/i.test(robots) || h1Count !== 1 || canonical !== page.canonical) {
    invalidMetadataPages++;
    validationErrors.push(`Missing/invalid title, description, Open Graph, robots, canonical or H1 for ${page.path}`);
  }
  if (title) actualTitles.add(title);
  if (description) actualDescriptions.add(description);
  if (canonical) actualCanonicals.add(canonical);
  if (page.faqItems?.length && !html.includes('FAQPage')) {
    validationErrors.push(`FAQ schema is missing although visible FAQs exist: ${page.path}`);
  }
  if (page.faqItems?.some((faq) => !decodeHtml(html).includes(faq.question))) {
    validationErrors.push(`A declared FAQ is not visible on the page: ${page.path}`);
  }
  if (!page.faqItems?.length && html.includes('"@type":"FAQPage"')) {
    validationErrors.push(`FAQ schema exists without visible FAQs: ${page.path}`);
  }
  if (page.breadcrumbItems.length > 0 && !html.includes('BreadcrumbList')) {
    validationErrors.push(`Breadcrumb structured data is missing: ${page.path}`);
  }

  const seoContent = html.match(/<main id="seo-landing-content">([\s\S]*?)<\/main>/i)?.[1] || '';
  for (const match of seoContent.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
    const href = decodeHtml(match[1]);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const linkedUrl = new URL(href, page.canonical).toString();
    if (!resolveHtmlForUrl(linkedUrl)) {
      brokenInternalLinks++;
      validationErrors.push(`Broken internal link from ${page.path}: ${href}`);
    }
  }
}
assert(actualTitles.size === generatedPages.length, 'Prerendered SEO pages do not have unique HTML titles.');
assert(actualDescriptions.size === generatedPages.length, 'Prerendered SEO pages do not have unique HTML descriptions.');
assert(actualCanonicals.size === generatedPages.length, 'Prerendered SEO pages do not have unique HTML canonicals.');
assert(brokenInternalLinks === 0, `Found ${brokenInternalLinks} broken internal links among generated SEO pages.`);
assert(invalidMetadataPages === 0, `Found ${invalidMetadataPages} prerendered pages with missing or invalid SEO metadata.`);

const sitemapFileCounts = sitemapUrls.map((url) => {
  const xml = resolveHtmlForUrl(url) || '';
  return { file: new URL(url).pathname, urls: extractXmlLocations(xml, 'loc').length };
});
const summary = {
  existingCityRecords: validCities.length,
  invalidCityRecords: invalidCities.length,
  cityServiceUrls: cityServicePages.length,
  nationalKeywordUrls: nationalKeywordPages.length,
  otherDirectoryAndSupportUrls: generatedPages.length - cityServicePages.length - nationalKeywordPages.length,
  generatedLandingUrls: generatedPages.length,
  indexedUniqueUrls: new Set(sitemapEntries).size,
  indexedDuplicateUrls: sitemapEntries.length - new Set(sitemapEntries).size,
  sitemapFiles: sitemapFileCounts,
  missingGeneratedPagesFromSitemap: missingSitemapPages,
  pagesWithInvalidMetadata: invalidMetadataPages,
  brokenInternalLinks,
};
console.log(JSON.stringify(summary, null, 2));
if (validationErrors.length > 0) {
  console.error(`[SEO validation] Failed ${validationErrors.length} check(s):`);
  for (const error of validationErrors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('[SEO validation] All checks passed.');
}
