"use client";
import React from "react";
import InsightsList from "./InsightsList";
import Image from "next/image";
import SearchBar from "../components /SearchBar";
import InsightsMenu from "../components /InsightsMenu";

const menuItems = [
  { id: 1, title: "All" },
  { id: 2, title: "Data Science" },
  { id: 3, title: "AI/ML" },
  { id: 4, title: "Web Development" },
  { id: 5, title: "Digital Marketing" },
  { id: 6, title: "AR/VR" },
  { id: 7, title: "E-Commerce" },
  { id: 8, title: "New Technology" },
];

const InsightsPage = () => {
  const handleMenuClick = (id: number) => {
    console.log("Menu item clicked:", id);
  };

  return (
    <div className="min-h-screen">
      <div className="relative h-[60vh] lg:h-[70vh] overflow-hidden -mt-[75px]">
        <Image
          src="/insights-hero.jpg"
          alt="Background Image"
          fill
          className="object-cover"
          priority
        />
        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          {/* Main Heading */}
          <h1 className="text-white text-6xl sm:text-7xl lg:text-8xl font-bold uppercase mb-4">
            INSIGHTS
          </h1>

          {/* Subtext */}
          <p className="text-white text-xl sm:text-2xl italic font-light mb-8">
            Which updates your tech knowledge
          </p>

          {/* Search Bar positioned in hero section */}
          <div className="w-full max-w-2xl mt-4">
            <SearchBar placeholder="Search Insights..." />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 lg:px-8">
        <h2 className="text-[#1E1E1E] text-3xl lg:text-4xl mt-8 lg:mt-12 text-center font-bold">
          LATEST <span className="text-[#E45D25]">INSIGHTS</span>
        </h2>

        <h3 className="text-left text-[#1E1E1E] text-xl lg:text-2xl font-bold mb-6 mt-8">
          Discover Insights:
        </h3>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Insights Menu */}
          <div className="lg:w-1/4">
            <InsightsMenu
              items={menuItems}
              defaultSelectedId={1}
              onClick={handleMenuClick}
            />
          </div>

          {/* Insights List */}
          <div className="lg:w-3/4">
            <InsightsList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPage;
