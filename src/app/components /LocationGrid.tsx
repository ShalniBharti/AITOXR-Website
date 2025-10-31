import React from "react";
import Image from "next/image";

const locations = [
  {
    src: "/india.svg",
    title: "INDIA",
    address:
      "624 New Dahsmesh Nagar Tehsil Road, Zirakpur, SAS Nagar, Mohali, Punjab",
  },
  {
    src: "/us.svg",
    title: "USA",
    address: "26 Matthews Gate, Mississauga ON L5B 3C4, USA",
  },
  {
    src: "/canada.svg",
    title: "CANADA",
    address: "26 Matthews Gate, Mississauga ON L5B 3C4, Canada",
  },
];

const FooterLocations: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-8 text-white py-8 w-full">
      {/* First Row: INDIA */}
      <div className="flex items-end">
        <Image
          src={locations[0].src}
          alt={locations[0].title}
          width={180}
          height={120}
        />
        <div className="flex-col text-left ml-10">
          <h3 className="text-[#E45D25] text-2xl font-bold mb-2">
            {locations[0].title}
          </h3>
          <p className="text-[14px] font-normal">{locations[0].address}</p>
        </div>
      </div>

      {/* Second Row: USA & CANADA (Always side by side on all screen sizes below 768px) */}
      <div className="grid grid-cols-2 md:grid-cols-2 gap-8 justify-items-center">
        {locations.slice(1).map((location, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <Image
              src={location.src}
              alt={location.title}
              width={150}
              height={100}
              className="mb-4"
            />
            <h3 className="text-[#E45D25] text-2xl font-bold mb-2">
              {location.title}
            </h3>
            <p className="text-[14px] font-normal">{location.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterLocations;
