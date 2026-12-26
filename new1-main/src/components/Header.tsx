import React, { useState } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight, Phone, MessageCircle, Home, BriefcaseBusiness, Building2, Award, FileCheck2, ClipboardList, Info, Mail } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../lib/constants';

interface HeaderProps {
  currentPage?: string;
  onNavigate?: (page: string, articleSlug?: string) => void;
  onOpenChecklistModal: () => void;
  onScrollToForm: () => void;
  onOpenFreeSummaryModal?: () => void;
  onOpenLettersModal?: () => void;
  onOpenRadarModal?: (initialQuery?: string) => void;
  onOpenMapsModal?: (initialQuery?: string) => void;
  onOpenPaymentModal?: () => void;
  isMenuOpen?: boolean;
  onToggleMenu?: () => void;
}

const serviceLinks = [
  ['Tender Bidding Consultancy', 'tender-bidding-consultancy', 'End-to-end support for GeM and non-GeM tender participation.'],
  ['GeM Tender Consultancy', 'gem-tender-consultancy', 'Assistance with GeM bidding, seller processes and bid submission.'],
  ['Non-GeM / eProcurement Bidding', 'non-gem-tender-consultancy', 'Support for central, state, PSU and other e-procurement bids.'],
  ['Tender Document Review', 'tender-document-review', 'Review of tender conditions, eligibility and submission requirements.'],
  ['Eligibility & Compliance Assessment', 'eligibility-compliance', 'Review of client credentials against tender eligibility conditions.'],
  ['Bid Documentation & Preparation', 'bid-documentation', 'Preparation and organisation of technical and commercial bid documents.'],
  ['Online Bid Submission Support', 'online-bid-submission', 'Guidance through portal settings, DSC mapping and submission steps.'],
  ['ISO Certification Consultancy', 'iso-certification', 'Assistance with applicable ISO certification processes.'],
  ['MSME / Udyam Registration Assistance', 'msme-udyam', 'Guidance for MSME/Udyam registration and related documentation.'],
  ['OEM Authorization & OEM Code Support', 'oem-authorization', 'Assistance with OEM-related registration and authorization processes.'],
  ['GeM Seller Registration & Product Listing', 'gem-registration', 'Seller onboarding and product/catalogue listing assistance.'],
  ['DSC & Digital Signature Support', 'dsc-support', 'Class 3 DSC and digital signature mapping assistance.'],
];

export const Header: React.FC<HeaderProps> = ({ currentPage='home', onNavigate=()=>{}, onScrollToForm, isMenuOpen: externalOpen, onToggleMenu }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(true);
  const open = externalOpen ?? internalOpen;
  const toggle = onToggleMenu ?? (() => setInternalOpen(v => !v));
  const close = () => { if (onToggleMenu && open) onToggleMenu(); else setInternalOpen(false); };
  const go = (path: string) => { onNavigate(path); close(); };
  const whatsapp = getWhatsAppUrl('Hello BidTender4U, I would like to discuss your tender consultancy services.');

  return <>
    <div className="bg-[#172B45] text-white text-[11px] sm:text-xs">
      <div className="max-w-7xl mx-auto px-5 py-2 flex justify-between items-center gap-3">
        <span className="tracking-wide">TENDER BIDDING & CONSULTANCY</span>
        <div className="flex items-center gap-4"><a href={`tel:${BUSINESS_INFO.phone}`} className="inline-flex items-center gap-1.5 hover:text-amber-200"><Phone size={12}/>{BUSINESS_INFO.displayPhone}</a><span className="hidden sm:inline text-white/50">Ahmedabad, Gujarat · Serving India remotely</span></div>
      </div>
    </div>
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 h-[76px] flex items-center justify-between gap-4">
        <button onClick={() => go('home')} className="flex items-center gap-3 text-left">
          <img src="/bid-tender-mark.svg" alt="BidTender4U" className="w-11 h-11 object-contain"/>
          <span className="block"><span className="block text-[21px] leading-6 font-extrabold tracking-tight text-[#172B45]">BIDTENDER <span className="text-[#A47C3D]">4U</span></span><span className="block text-[9px] tracking-[.19em] font-bold text-slate-500">TENDER CONSULTANCY</span></span>
        </button>
        <div className="flex items-center gap-3">
          <a href={whatsapp} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-700"><MessageCircle size={17}/> WhatsApp</a>
          <button onClick={onScrollToForm} className="hidden sm:inline-flex items-center gap-2 bg-[#172B45] hover:bg-[#243D5D] text-white rounded-md px-4 py-2.5 text-sm font-semibold">Enquire <ArrowUpRight size={15}/></button>
          <button onClick={toggle} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="inline-flex items-center gap-2 border border-slate-300 rounded-md px-4 py-2.5 text-sm font-bold text-[#172B45] hover:border-[#A47C3D]">{open ? <X size={17}/> : <Menu size={17}/>}<span>{open ? 'CLOSE' : 'MENU'}</span></button>
        </div>
      </div>
    </header>
    {open && <div className="fixed inset-0 z-50 bg-[#101D2D]/45" onClick={close}>
      <aside onClick={e=>e.stopPropagation()} className="absolute right-0 top-0 h-full w-full max-w-[520px] bg-white shadow-2xl overflow-y-auto">
        <div className="px-7 py-6 border-b border-slate-200 flex items-center justify-between"><div><div className="text-[10px] font-bold tracking-[.2em] text-[#A47C3D]">BIDTENDER4U</div><h2 className="text-2xl font-semibold text-[#172B45] mt-1">Explore our website</h2></div><button onClick={close} className="p-2 rounded-md hover:bg-slate-100" aria-label="Close menu"><X/></button></div>
        <nav className="px-7 py-5">
          <button onClick={()=>go('home')} className="w-full py-3.5 border-b border-slate-100 flex items-center gap-3 text-left text-[#172B45] font-semibold"><Home size={17} className="text-[#A47C3D]"/> Home</button>
          <div className="border-b border-slate-100">
            <button onClick={()=>setServicesExpanded(v=>!v)} className="w-full py-4 flex items-center justify-between text-left text-[#172B45] font-bold"><span className="flex items-center gap-3"><BriefcaseBusiness size={18} className="text-[#A47C3D]"/> Services</span><ChevronDown size={18} className={servicesExpanded?'rotate-180 transition-transform':'transition-transform'}/></button>
            {servicesExpanded && <div className="pb-3 space-y-1">{serviceLinks.map(([label,slug,desc])=><button key={slug} onClick={()=>go(`/services/${slug}`)} className="w-full text-left rounded-md px-4 py-3 hover:bg-[#F7F5F0] group"><span className="block text-sm font-semibold text-[#233A57] group-hover:text-[#8C672F]">{label}</span><span className="block mt-1 text-xs leading-5 text-slate-500">{desc}</span></button>)}</div>}
          </div>
          <button onClick={()=>go('free-tools')} className="w-full py-4 border-b border-slate-100 flex items-center gap-3 text-left text-[#172B45] font-semibold"><FileCheck2 size={17} className="text-[#A47C3D]"/> Free Tender Tools</button>
          <button onClick={()=>go('about-us')} className="w-full py-4 border-b border-slate-100 flex items-center gap-3 text-left text-[#172B45] font-semibold"><Building2 size={17} className="text-[#A47C3D]"/> About Us</button>
          <button onClick={()=>go('certifications')} className="w-full py-4 border-b border-slate-100 flex items-center gap-3 text-left text-[#172B45] font-semibold"><Award size={17} className="text-[#A47C3D]"/> Certifications & Business Support</button>
          <button onClick={()=>go('faqs')} className="w-full py-4 border-b border-slate-100 flex items-center gap-3 text-left text-[#172B45] font-semibold"><FileCheck2 size={17} className="text-[#A47C3D]"/> FAQs</button>
          <button onClick={()=>go('contact-us')} className="w-full py-4 flex items-center gap-3 text-left text-[#172B45] font-semibold"><Mail size={17} className="text-[#A47C3D]"/> Contact Us</button>
        </nav>
        <div className="mx-7 mt-2 mb-8 p-5 rounded-lg bg-[#F6F4EF] border border-[#E7DFD0]"><div className="text-xs font-bold tracking-widest text-[#96703A]">NEED CONSULTANCY?</div><p className="mt-2 text-sm text-slate-600">Discuss your tender bidding or documentation requirement with our team.</p><button onClick={()=>{close();onScrollToForm();}} className="mt-4 w-full rounded-md bg-[#172B45] text-white py-3 text-sm font-semibold">Send an Enquiry <ArrowUpRight size={15} className="inline ml-1"/></button></div>
      </aside>
    </div>}
  </>;
};
export default Header;
