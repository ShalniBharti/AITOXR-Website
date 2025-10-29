"use client"

import React from 'react';
import Image from 'next/image';

type ContactSectionProps = {
  email?: string;
  phone?: string;
  text?: string;
};

const ContactSection: React.FC<ContactSectionProps> = ({
  email = "hr@aitoxr.com",
  phone = "+91 43553-24343 | +01 23640-22311",
  text = "For other job roles you can contact us on :",
}) => {
  return (
    <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-white text-center text-sm md:text-base lg:text-lg mb-4 md:mb-6 font-medium">
          {text}
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 lg:gap-12 text-white">
          {/* Email */}
          <div className="flex items-center gap-3">
            <Image 
              src="/email.svg" 
              alt="Email" 
              width={18} 
              height={18}
              className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0"
            />
            <span className="text-sm md:text-base">{email}</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <Image 
              src="/phone.svg" 
              alt="Phone" 
              width={18} 
              height={18}
              className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0"
            />
            <span className="text-sm md:text-base">{phone}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;