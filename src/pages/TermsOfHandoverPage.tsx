import React from 'react';
import { Clock, CheckCircle2, ClipboardCheck, FileText } from 'lucide-react';

export const TermsOfHandoverPage: React.FC = () => {
  return (
    <div className="pt-24 pb-24 bg-[#faf8f5] text-[#111111]">
      <section className="py-16 text-center border-b border-[#e8e2d9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/30 text-[#8c6b38] text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-[#8c6b38]" />
            <span>Turnkey Delivery Standards</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
            Terms of Handover
          </h1>
          <p className="text-[#555555] text-sm sm:text-base max-w-2xl mx-auto">
            Transparent milestone schedules, quality inspection protocols, and final handover terms for JS GALLOR turnkey interior projects.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-sm text-[#333333] leading-relaxed">
        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <FileText className="w-4 h-4" />
            <span>1. Project Timeline Commencement</span>
          </div>
          <p>
            The agreed turnkey delivery timeline (40-day delivery for Affordable Essentials, or custom schedule for Eleganza Mid-Luxury and Bespoke Signature Spaces) begins once final 3D designs, material finishes, and site readiness are signed off along with the production milestone payment.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <ClipboardCheck className="w-4 h-4" />
            <span>2. Pre-Handover Quality Inspection</span>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <li>Every modular unit, hinge, drawer channel, lighting fixture, and surface finish undergoes a multi-point site inspection prior to handover.</li>
            <li>Any snag points identified during the joint walkthrough with the homeowner are logged and resolved before final handover sign-off.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <CheckCircle2 className="w-4 h-4" />
            <span>3. Final Handover &amp; Documentation</span>
          </div>
          <p>
            Upon completion of installation, deep cleaning of work areas, and settlement of the final project milestone, JS GALLOR issues the official Handover Certificate along with your 10-Year Material Warranty documentation and care guide.
          </p>
        </div>
      </section>
    </div>
  );
};
