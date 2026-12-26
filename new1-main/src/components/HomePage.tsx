import React, { useState } from 'react';
import { ArrowRight, MessageCircle, MapPin, Star, ShieldCheck, FileCheck2, ClipboardCheck } from 'lucide-react';
import { getWhatsAppUrl } from '../lib/constants';
import { TenderInquirySection } from './TenderInquirySection';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onOpenInquiryModal: (category?: string, service?: string) => void;
  onOpenChecklistModal: () => void;
  onOpenFreeSummaryModal?: () => void;
  onOpenRadarModal?: (initialQuery?: string) => void;
  onOpenPaymentModal?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenInquiryModal, onOpenChecklistModal, onOpenFreeSummaryModal, onOpenPaymentModal }) => {
  const [reviewName, setReviewName] = useState('');
  const [reviewCompany, setReviewCompany] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const submitReview = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      'Hello BidTender4U, I would like to share my review.',
      `Name: ${reviewName}`,
      reviewCompany ? `Company: ${reviewCompany}` : '',
      `Rating: ${reviewRating}/5`,
      `Review: ${reviewText}`,
    ].filter(Boolean).join('\n');
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="b4-home">
      <section className="b4-home-hero relative isolate min-h-[620px] sm:min-h-[680px] flex items-center overflow-hidden bg-[#0A2340]">
        <div className="absolute inset-0 -z-20">
          <img src="/homepage-government-tender.webp" alt="BidTender4U government tender consultancy, business handshake and Indian public infrastructure" className="h-full w-full object-cover object-center" fetchPriority="high" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06182D]/[.98] via-[#082746]/[.91] to-[#082746]/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06182D]/55 via-transparent to-[#06182D]/10" />

        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#D8B36A]" /> ALL INDIA TENDER BIDDING & CONSULTANCY
            </div>
            <h1 className="b4-home-hero-title mt-7 max-w-[850px] text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.06] tracking-tight !text-white">
              Government Tender Bidding, <span className="text-[#E5C27C]">Made Simpler.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-xl leading-8 text-slate-100">
              Expert support for GeM and Government e-Procurement tenders — from tender analysis and eligibility checks to documentation and bid submission.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <button onClick={() => onOpenInquiryModal()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D6AE68] px-6 py-4 text-sm font-bold text-[#102A46] shadow-lg transition hover:bg-[#E7C98E]">
                Submit Your Requirement <ArrowRight size={17} />
              </button>
              <a href={getWhatsAppUrl('Hello BidTender4U, I would like to talk to a tender consultant. Please guide me.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/55 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20">
                <MessageCircle size={18} /> Talk to Consultant
              </a>
              <button onClick={onOpenFreeSummaryModal} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#0B3154]/70 px-6 py-4 text-sm font-bold text-white transition hover:bg-[#17456E]">
                <FileCheck2 size={17} /> Free Tender Summary
              </button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-white/90">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-[#E5C27C]" /> GeM & Non-GeM Support</span>
              <span className="inline-flex items-center gap-2"><ClipboardCheck size={17} className="text-[#E5C27C]" /> Eligibility & Document Review</span>
              <span className="inline-flex items-center gap-2"><MapPin size={17} className="text-[#E5C27C]" /> Ahmedabad HQ · Pan-India Remote Service</span>
            </div>
            <button onClick={onOpenChecklistModal} className="mt-7 text-sm font-semibold text-[#F0D59F] underline underline-offset-4 hover:text-white">View tender document checklist</button>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold tracking-[.2em] uppercase text-[#A47C3D]">How we support your bids</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#172B45]">Tender support, step by step</h2>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Tender Analysis', 'Understand scope, terms, deadlines and submission requirements.'],
              ['02', 'Eligibility Check', 'Review qualification criteria and identify documentation gaps.'],
              ['03', 'Document Preparation', 'Organise forms, declarations and technical bid documents.'],
              ['04', 'Bid Submission Support', 'Assist with portal settings, DSC mapping and submission steps.'],
            ].map(([number, title, body]) => (
              <div key={number} className="rounded-xl border border-slate-200 bg-[#FAFBFC] p-6">
                <span className="text-sm font-black tracking-widest text-[#B18A4A]">{number}</span>
                <h3 className="mt-3 text-lg font-bold text-[#172B45]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-14 sm:py-16" id="share-review">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[.2em] uppercase text-[#A47C3D]">Your feedback matters</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#172B45]">Share your experience</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Have you worked with BidTender4U? Share your feedback with our team. Your review will open in WhatsApp so you can check the message before sending it.</p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#172B45]"><MessageCircle size={17} className="text-emerald-600" /> Reviews are submitted directly through WhatsApp.</p>
          </div>
          <form onSubmit={submitReview} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <label className="block text-sm font-semibold text-slate-700">Your name</label>
            <input required value={reviewName} onChange={(e) => setReviewName(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#A47C3D]" placeholder="Enter your name" />
            <label className="mt-4 block text-sm font-semibold text-slate-700">Company (optional)</label>
            <input value={reviewCompany} onChange={(e) => setReviewCompany(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#A47C3D]" placeholder="Company name" />
            <label className="mt-4 block text-sm font-semibold text-slate-700">Your rating</label>
            <div className="mt-2 flex items-center gap-2" role="radiogroup" aria-label="Rating out of five">
              {[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" onClick={() => setReviewRating(value)} aria-label={`${value} stars`} aria-pressed={reviewRating === value} className="rounded p-1 focus:outline-none focus:ring-2 focus:ring-amber-400"><Star size={25} className={value <= reviewRating ? 'fill-[#D6AE68] text-[#B18A4A]' : 'text-slate-300'} /></button>)}
              <span className="ml-2 text-sm text-slate-500">{reviewRating}/5</span>
            </div>
            <label className="mt-4 block text-sm font-semibold text-slate-700">Your feedback</label>
            <textarea required minLength={8} value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows={4} className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#A47C3D]" placeholder="Tell us about your experience..." />
            <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B45] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#263F5E]"><MessageCircle size={17} /> Submit Review on WhatsApp</button>
          </form>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16" id="submit-inquiry">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[.2em] uppercase text-[#A47C3D]">Get started</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#172B45]">Submit your tender requirement</h2>
            <p className="mt-3 text-slate-600">Share your details and our team will review your inquiry.</p>
          </div>
          <TenderInquirySection onOpenPaymentModal={onOpenPaymentModal} />
        </div>
      </section>
      <section className="bg-[#F7F8FA] py-14 sm:py-16 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#A47C3D]">Free resources for bidders</p>
              <h2 className="mt-2 text-2xl font-bold text-[#172B45] sm:text-3xl">Use our free tender calculators</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Estimate EMD, calculate GST, work out average annual turnover and check experience-value calculations — all without signing up.</p>
            </div>
            <button onClick={() => onNavigate('free-tools')} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#172B45] px-5 py-3 font-bold text-white transition hover:bg-[#243D5D]">Explore free tools <ArrowRight size={17}/></button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
