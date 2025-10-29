"use client";

import React from "react";
import CareerHeroSection from "./hero-section";

const Career = () => {
  const jobs = [
    {
      id: 1,
      title: "Video Editor Intern",
      experience: "Fresher",
      location: "Remote",
      vacancies: "02",
    },
    {
      id: 2,
      title: "Data Science Engineer",
      experience: "2+ years",
      location: "Remote",
      vacancies: "01",
    },
    {
      id: 3,
      title: "ML Engineer",
      experience: "Fresher",
      location: "Remote",
      vacancies: "02",
    },
  ];

  const handleApply = (jobTitle: string) => {
    alert(`Applying for ${jobTitle}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <CareerHeroSection
        backgroundImage="/career.png"
        title="CAREERS"
        subtitle="WE ARE ALWAYS LOOKING FOR GOOD TALENTS"
        jobs={jobs}
        onApply={handleApply}
      />
    </div>
  );
};

export default Career;
