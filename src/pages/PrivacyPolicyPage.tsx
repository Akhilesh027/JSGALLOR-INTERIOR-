import React from 'react';
import { Shield, Lock, Eye, Mail, Phone } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-24 pb-24 bg-[#faf8f5] text-[#111111]">
      <section className="py-16 text-center border-b border-[#e8e2d9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/30 text-[#8c6b38] text-xs font-bold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5 text-[#8c6b38]" />
            <span>Legal &amp; Data Protection</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
            Privacy Policy
          </h1>
          <p className="text-[#555555] text-sm sm:text-base max-w-2xl mx-auto">
            How JS GALLOR (Jaghsora Luxore Private Limited) collects, uses, and protects your personal and project information.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-sm text-[#333333] leading-relaxed">
        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <Eye className="w-4 h-4" />
            <span>1. Information We Collect</span>
          </div>
          <p>
            When you book a 3D design session, request an interior estimate, or contact our team, we may collect your name, phone number, email address, property city/location, floor plan details, and budget preferences.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#8c6b38] font-bold uppercase tracking-wider text-xs">
            <Lock className="w-4 h-4" />
            <span>2. How We Use Your Information</span>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <li>To schedule consultations, prepare customized 3D interior proposals, and generate turnkey project estimates.</li>
            <li>To coordinate site measurements, factory production, delivery, and installation milestones.</li>
            <li>To share project updates, warranty documentation, and customer support communications via phone, email, or WhatsApp.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-[#111111]">3. Data Security &amp; Third-Party Sharing</h2>
          <p>
            We do not sell or rent your personal data to third parties. Information is shared only with authorized internal design, manufacturing, and logistics teams strictly required to execute your project.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-[#111111]">4. Contact for Privacy Requests</h2>
          <p>
            To update or delete your personal information, reach out to our team directly:
          </p>
          <div className="flex flex-wrap gap-6 pt-2 text-xs text-gray-700">
            <a href="mailto:info@jsgallor.com" className="flex items-center gap-2 hover:text-[#8c6b38]">
              <Mail className="w-4 h-4 text-[#8c6b38]" />
              <span>info@jsgallor.com</span>
            </a>
            <a href="tel:+917075848516" className="flex items-center gap-2 hover:text-[#8c6b38]">
              <Phone className="w-4 h-4 text-[#8c6b38]" />
              <span>+91 70758 48516</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
