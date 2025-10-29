"use client";

import React from "react";
import Image from "next/image";
import JobCard from "./jobCard";
import ContactSection from "./contact";

type Job = {
  id: number;
  title: string;
  experience: string;
  location: string;
  vacancies: string;
};

type CareerHeroSectionProps = {
  backgroundImage?: string;
  title?: string;
  subtitle?: string;
  jobs?: Job[];
  onApply?: (jobTitle: string) => void;
};

const CareerHeroSection: React.FC<CareerHeroSectionProps> = ({
  backgroundImage = "/career.png",
  title = "CAREERS",
  subtitle = "WE ARE ALWAYS LOOKING FOR GOOD TALENTS",
  jobs = [],
  onApply = () => {},
}) => {
  return (
    <section className="relative w-full min-h-screen flex flex-col -mt-[75px]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={backgroundImage}
          alt="Career Background"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black bg-opacity-90"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Hero Title Section - Compact */}
        <div className="flex-shrink-0 text-center px-6 pt-24 md:pt-32 pb-8 md:pb-12">
          <h1 className="text-orange-500 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 tracking-wide">
            {title}
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm md:text-base uppercase tracking-widest">
            {subtitle}
          </p>
        </div>

        {/* Jobs Section - Tighter Spacing */}
        <div className="flex-1 flex flex-col items-center px-4 md:px-6 pb-8">
          <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-8 md:mb-10">
            We are hiring for roles :
          </h2>

          {/* Job Cards Grid - Reduced Gap */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-7xl w-full mb-8">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                title={job.title}
                experience={job.experience}
                location={job.location}
                vacancies={job.vacancies}
                onApply={() => onApply(job.title)}
              />
            ))}
          </div>
        </div>

        {/* Contact Section at Bottom */}
        <div className="flex-shrink-0 mt-auto">
          <ContactSection
            text="For other job roles you can contact us on :"
            email="hr@aitoxr.com"
            phone="+91 43553-24343 | +01 23640-22311"
          />
        </div>
      </div>
    </section>
  );
};

export default CareerHeroSection;
