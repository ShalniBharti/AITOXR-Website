"use client";

import React from "react";
import Image from "next/image";

type BenefitProps = {
  title: string;
  highlight: string;
  items?: {
    imageSrc: string;
    imageAlt: string;
  }[];
};

const Benefit: React.FC<BenefitProps> = ({ title, highlight, items = [] }) => {
  const defaultImages = [
    { imageSrc: "/data-science-card.jpg", imageAlt: "Company 1" },
    { imageSrc: "/retail.jpg", imageAlt: "Company 2" },
    { imageSrc: "/web.jpg", imageAlt: "Company 3" },
  ];

  const displayItems = items.length > 0 ? items : defaultImages;

  return (
    <section className="w-full mx-auto py-16 min-h-[300px] bg-[#F3F3F3]">
      {/* Title */}
      <h2 className="text-center text-[#1E1E1E] text-4xl font-bold mb-10">
        {title.split(highlight)[0]}
        <span className="text-[#E45D25]">{highlight}</span>
        {title.split(highlight)[1]}
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 m-auto w-[82%]">
        {displayItems.map((item, index) => (
          <div
            key={index}
            className="relative border-[1px] border-[#E45D25] rounded-lg overflow-hidden h-[320px] w-[320px] mx-auto"
          >
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefit;
