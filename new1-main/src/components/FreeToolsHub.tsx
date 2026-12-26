import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, FileCheck2, Percent, ReceiptText, Wallet } from 'lucide-react';

type ToolCardProps = { title: string; description: string; icon: React.ReactNode; children: React.ReactNode };
const ToolCard: React.FC<ToolCardProps> = ({ title, description, icon, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm">
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F6F1E7] text-[#8B672F]">{icon}</div>
      <div><h2 className="text-lg font-bold text-[#172B45]">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></div>
    </div>
    <div className="mt-6 space-y-4">{children}</div>
  </section>
);
const Field: React.FC<{label:string; value:string; onChange:(v:string)=>void; placeholder?:string; suffix?:string}> = ({label,value,onChange,placeholder,suffix}) => (
  <label className="block text-sm font-semibold text-slate-700">{label}
    <span className="mt-1.5 flex overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:border-[#A47C3D]">
      <input inputMode="decimal" type="number" min="0" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder || '0'} className="min-w-0 flex-1 px-3 py-3 text-base font-medium outline-none" />
      {suffix && <span className="flex items-center border-l border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">{suffix}</span>}
    </span>
  </label>
);
const money = (n:number) => Number.isFinite(n) ? new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n) : '—';
const num = (s:string) => Math.max(0, Number(s) || 0);

export const FreeToolsHub: React.FC<{onOpenInquiry:()=>void}> = ({onOpenInquiry}) => {
  const [tenderValue,setTenderValue]=useState('1000000');
  const [emdRate,setEmdRate]=useState('2');
  const [baseAmount,setBaseAmount]=useState('100000');
  const [gstRate,setGstRate]=useState('18');
  const [gstMode,setGstMode]=useState<'add'|'remove'>('add');
  const [turnover1,setTurnover1]=useState('');
  const [turnover2,setTurnover2]=useState('');
  const [turnover3,setTurnover3]=useState('');
  const [projectValue,setProjectValue]=useState('10000000');
  const [experienceRate,setExperienceRate]=useState('40');

  const emd = useMemo(()=>num(tenderValue)*num(emdRate)/100,[tenderValue,emdRate]);
  const gst = useMemo(()=>{
    const amount=num(baseAmount), rate=num(gstRate);
    return gstMode==='add'
      ? {tax:amount*rate/100,total:amount*(1+rate/100),base:amount}
      : {tax:amount-(amount/(1+rate/100)),total:amount,base:amount/(1+rate/100)};
  },[baseAmount,gstRate,gstMode]);
  const turnoverValues=[turnover1,turnover2,turnover3].filter(v=>v.trim()!=='').map(num);
  const average=turnoverValues.length ? turnoverValues.reduce((a,b)=>a+b,0)/turnoverValues.length : 0;
  const experience=num(projectValue)*num(experienceRate)/100;

  return <div className="min-h-screen bg-[#F7F8FA]">
    <section className="border-b border-slate-200 bg-[#102A46] px-5 py-14 text-white sm:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#E5C27C]">BidTender4U · Free resources</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">Free Tender & Business Tools</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">Simple calculators to help contractors, manufacturers, MSMEs and government tender bidders plan their numbers before submission.</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/90"><span className="rounded-full border border-white/20 px-3 py-1.5">No sign-up required</span><span className="rounded-full border border-white/20 px-3 py-1.5">Instant calculations</span><span className="rounded-full border border-white/20 px-3 py-1.5">Free to use</span></div>
      </div>
    </section>
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="grid gap-6 lg:grid-cols-2">
        <ToolCard title="EMD Amount Calculator" description="Estimate the EMD amount using the tender value and EMD percentage stated in the tender." icon={<Wallet size={21}/>}>
          <Field label="Tender value" value={tenderValue} onChange={setTenderValue} suffix="₹"/>
          <Field label="EMD percentage" value={emdRate} onChange={setEmdRate} suffix="%"/>
          <div className="rounded-xl bg-[#F7F5F0] p-4"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Indicative EMD amount</p><p className="mt-1 text-2xl font-extrabold text-[#172B45]">{money(emd)}</p></div>
        </ToolCard>

        <ToolCard title="GST Calculator" description="Calculate GST added to a base amount or extract the GST component from a GST-inclusive amount." icon={<ReceiptText size={21}/>}>
          <div className="grid grid-cols-2 gap-2"><button onClick={()=>setGstMode('add')} className={`rounded-lg border px-3 py-2.5 text-sm font-bold ${gstMode==='add'?'border-[#172B45] bg-[#172B45] text-white':'border-slate-300 bg-white text-slate-700'}`}>Add GST</button><button onClick={()=>setGstMode('remove')} className={`rounded-lg border px-3 py-2.5 text-sm font-bold ${gstMode==='remove'?'border-[#172B45] bg-[#172B45] text-white':'border-slate-300 bg-white text-slate-700'}`}>Remove GST</button></div>
          <Field label={gstMode==='add'?'Amount before GST':'Amount including GST'} value={baseAmount} onChange={setBaseAmount} suffix="₹"/>
          <label className="block text-sm font-semibold text-slate-700">GST rate
            <select value={gstRate} onChange={e=>setGstRate(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base outline-none focus:border-[#A47C3D]">{['0','5','12','18','28'].map(v=><option key={v} value={v}>{v}%</option>)}</select>
          </label>
          <div className="rounded-xl bg-[#F7F5F0] p-4 grid grid-cols-2 gap-3"><div><p className="text-xs text-slate-500">GST component</p><p className="mt-1 font-bold text-[#172B45]">{money(gst.tax)}</p></div><div><p className="text-xs text-slate-500">{gstMode==='add'?'Total including GST':'Base amount'}</p><p className="mt-1 font-bold text-[#172B45]">{money(gstMode==='add'?gst.total:gst.base)}</p></div></div>
        </ToolCard>

        <ToolCard title="Average Annual Turnover Calculator" description="Enter available financial-year turnover figures to calculate the average of the years provided." icon={<Calculator size={21}/>}>
          <Field label="Financial year 1 turnover" value={turnover1} onChange={setTurnover1} suffix="₹"/>
          <Field label="Financial year 2 turnover" value={turnover2} onChange={setTurnover2} suffix="₹"/>
          <Field label="Financial year 3 turnover (optional)" value={turnover3} onChange={setTurnover3} suffix="₹"/>
          <div className="rounded-xl bg-[#F7F5F0] p-4"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Average of {turnoverValues.length} year(s) entered</p><p className="mt-1 text-2xl font-extrabold text-[#172B45]">{turnoverValues.length?money(average):'Enter turnover figures'}</p></div>
        </ToolCard>

        <ToolCard title="Past Experience Value Calculator" description="Estimate a reference project-value threshold using the percentage mentioned in a tender's experience clause." icon={<Percent size={21}/>}>
          <Field label="Estimated tender / project value" value={projectValue} onChange={setProjectValue} suffix="₹"/>
          <Field label="Experience percentage stated in tender" value={experienceRate} onChange={setExperienceRate} suffix="%"/>
          <div className="rounded-xl bg-[#F7F5F0] p-4"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Calculated reference value</p><p className="mt-1 text-2xl font-extrabold text-[#172B45]">{money(experience)}</p></div>
        </ToolCard>
      </div>

      <section className="mt-8 rounded-2xl border border-amber-200 bg-[#FFFCF6] p-5 sm:p-7">
        <div className="flex items-start gap-3"><FileCheck2 className="mt-1 shrink-0 text-[#9B743A]" size={21}/><div><h2 className="font-bold text-[#172B45]">Important tender-specific note</h2><p className="mt-2 text-sm leading-6 text-slate-700">These tools provide arithmetic estimates only. They do not determine bid eligibility, EMD exemption, tax treatment or compliance. Always verify the exact tender clauses, applicable notifications and official portal instructions. For example, EMD may be a fixed amount, capped, exempted or calculated on a different base.</p></div></div>
      </section>
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#102A46] p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div><h2 className="text-xl font-bold text-white">Need help reviewing an actual tender?</h2><p className="mt-2 text-sm text-slate-200">Our team can help review tender conditions, eligibility and submission documents.</p></div>
        <button onClick={onOpenInquiry} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#D6AE68] px-5 py-3 font-bold text-[#102A46] hover:bg-[#E7C98E]">Request a review <ArrowRight size={17}/></button>
      </div>
    </div>
  </div>;
};
