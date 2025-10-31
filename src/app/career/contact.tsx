"use client";

import React from "react";
import Image from "next/image";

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
    <section className="relative w-full bg-black">
      <div className="relative mx-[10%] bg-gradient-to-r from-orange-500 to-orange-600 rounded-tl-2xl rounded-tr-2xl py-3 px-6 flex flex-wrap md:flex-nowrap items-center justify-center gap-3 text-white shadow-lg z-10">
        <p className="text-sm md:text-base font-semibold text-center md:text-left whitespace-nowrap">
          {text}
        </p>

        <div className="flex items-center gap-2">
          <Image
            src="/email.svg"
            alt="Email"
            width={18}
            height={18}
            className="w-4 h-4"
          />
          <span className="text-sm md:text-base">{email}</span>
        </div>

        <div className="flex items-center gap-2">
          <Image
            src="/phone.svg"
            alt="Phone"
            width={18}
            height={18}
            className="w-4 h-4"
          />
          <span className="text-sm md:text-base">{phone}</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-orange-600"></div>
    </section>
  );
};

export default ContactSection;
