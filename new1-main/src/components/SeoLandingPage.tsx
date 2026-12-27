import React from 'react';
import { SeoLandingPage as SeoLandingPageData } from '../lib/seoLandingPages';

interface SeoLandingPageProps {
  page: SeoLandingPageData;
  onEnquire: (service: string) => void;
}

export const SeoLandingPage: React.FC<SeoLandingPageProps> = ({ page, onEnquire }) => (
  <article className="bg-[#FAFAF8] text-slate-800">
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
        <ol className="flex flex-wrap gap-2">
          {page.breadcrumbItems.map((item, index) => (
            <li key={`${item.path}-${index}`} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === page.breadcrumbItems.length - 1 ? (
                <span aria-current="page" className="font-medium text-slate-700">{item.name}</span>
              ) : (
                <a className="hover:text-amber-800" href={item.path}>{item.name}</a>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800">BidTender4U · Consultancy</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#172B45] sm:text-4xl">{page.h1}</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">{page.lead}</p>
        <button
          type="button"
          onClick={() => onEnquire(page.serviceName)}
          className="mt-7 rounded-md bg-[#172B45] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263F5E]"
        >
          Discuss this consultancy requirement
        </button>
      </header>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8" aria-labelledby="scope-heading">
        <h2 id="scope-heading" className="text-xl font-semibold text-[#172B45]">How the consultancy can help</h2>
        <p className="mt-3 leading-7 text-slate-600">
          Consultancy is based on your organisation’s information and the requirements in the applicable tender, portal, registration process or standard. The relevant authority makes all eligibility, approval and award decisions.
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-slate-700">
          {page.keyPoints.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </section>

      {page.faqItems && page.faqItems.length > 0 && (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-xl font-semibold text-[#172B45]">Frequently asked questions</h2>
          <div className="mt-5 space-y-6">
            {page.faqItems.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-slate-800">{faq.question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {page.relatedLinks.length > 0 && (
        <nav className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8" aria-label="Related consultancy topics">
          <h2 className="text-xl font-semibold text-[#172B45]">Related topics and services</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {page.relatedLinks.map((link) => (
              <li key={link.path}>
                <a href={link.path} className="block rounded-xl border border-slate-200 p-4 hover:border-amber-500">
                  <span className="font-semibold text-[#172B45]">{link.label}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{link.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  </article>
);

export default SeoLandingPage;
