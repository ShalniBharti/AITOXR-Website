import React from "react";
import Image from "next/image";

const HowWeWork: React.FC = () => {
  return (
    <section className="py-8 bg-[rgba(243,243,243,1)] w-[100%]">
      <h2 className="text-center text-[#1E1E1E] font-bold text-3xl sm:text-3xl md:text-4xl lg:text-5xl mb-8 sm:mb-10 md:mb-12 lg:mb-16">
        How we <span className="text-[rgba(228,93,37,1)]">Work?</span>
      </h2>

      {/* Responsive Images */}
      <div className="flex justify-center mb-8 w-[100%] m-auto">
        <div className="hidden md:block">
          <Image
            src="/flow.svg"
            alt="Work Flow"
            width={800}
            height={600}
            className="w-full h-auto max-w-[82%] m-auto"
          />
        </div>

        <div className="block md:hidden m-auto">
          <Image
            src="/flow_1.svg"
            alt="Work Flow (Small)"
            width={800}
            height={600}
            className="w-full h-auto max-w-[82%] m-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
