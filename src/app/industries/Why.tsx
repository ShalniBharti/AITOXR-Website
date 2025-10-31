"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

type WhyChooseUsItem = {
  imageSrc: string;
  label: string;
};

type WhyChooseUsProps = {
  items: WhyChooseUsItem[];
};

const Why: React.FC<WhyChooseUsProps> = ({ items }) => {
  const [imageSize, setImageSize] = useState({ width: 116, height: 116 });

  const updateImageSize = () => {
    const screenWidth = window.innerWidth;
    if (screenWidth < 1024) {
      setImageSize({ width: 64, height: 64 });
    } else {
      setImageSize({ width: 116, height: 116 });
    }
  };

  useEffect(() => {
    updateImageSize();
    window.addEventListener("resize", updateImageSize);

    return () => window.removeEventListener("resize", updateImageSize);
  }, []);

  return (
    <section className="py-8 lg:py-20 bg-[#F3F3F3] w-full">
      <div className="flex flex-wrap lg:flex-nowrap justify-center gap-y-8 gap-[5%] w-[90%] lg:w-[82%] m-auto">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="flex items-center justify-center bg-gradient-to-b from-[#E45D25] to-[#F58E1E] rounded-full p-4">
              <Image
                src={item.imageSrc}
                alt={item.label}
                width={imageSize.width}
                height={imageSize.height}
              />
            </div>
            <h3 className="text-center text-[#1E1E1E] text-[14px] sm:text-[1rem] md:text-[1.15rem] lg:text-[1.25rem] font-medium mt-4">
              {item.label}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

Why.displayName = "Why";
export default Why;
