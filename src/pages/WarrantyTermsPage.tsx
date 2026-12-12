import React from 'react';
import { ShieldCheck, Award, Wrench, AlertCircle } from 'lucide-react';

export const WarrantyTermsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-24 bg-[#faf8f5] text-[#111111]">
      <section className="py-16 text-center border-b border-[#e8e2d9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/30 text-[#8c6b38] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8c6b38]" />
            <span>10-Year Material Assurance</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
            Warranty Terms
          </h1>
          <p className="text-[#555555] text-sm sm:text-base max-w-2xl mx-auto">
            Coverage details for modular woodwork, hardware, and workmanship across JS GALLOR turnkey interior installations.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-sm text-[#333333] leading-relaxed">
        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <Award className="w-4 h-4" />
            <span>1. 10-Year Structural &amp; Material Warranty</span>
          </div>
          <p>
            JS GALLOR provides up to a 10-year warranty on factory-manufactured modular kitchens, wardrobes, and storage units against manufacturing defects, delamination, and core board failure under normal residential use.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <Wrench className="w-4 h-4" />
            <span>2. Hardware &amp; Accessories</span>
          </div>
          <p>
            Branded hinges, soft-close channels, and fittings carry their respective manufacturer warranties, serviced seamlessly through JS GALLOR support.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <AlertCircle className="w-4 h-4" />
            <span>3. Exclusions</span>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <li>Damage caused by prolonged water leakage, external seepage, fire, pests, or structural dampness in walls/floors.</li>
            <li>Normal wear and tear, accidental impact, misuse, or unauthorized third-party modifications after handover.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
