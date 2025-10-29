"use client";

import React from "react";

type JobCardProps = {
  title: string;
  experience: string;
  location: string;
  vacancies: string;
  onApply: () => void;
};

const JobCard: React.FC<JobCardProps> = ({
  title,
  experience,
  location,
  vacancies,
  onApply,
}) => {
  return (
    <div className="rounded-xl border border-orange-500 bg-black/90 text-white overflow-hidden max-w-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3">
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>

      {/* Body */}
      <div className="p-4 space-y-2 text-sm">
        <p>
          <span className="font-medium">Experience :</span>{" "}
          <span className="text-gray-200">{experience}</span>
        </p>
        <p>
          <span className="font-medium">Job Location :</span>{" "}
          <span className="text-gray-200">{location}</span>
        </p>

        {/* Vacancies + Button in one line */}
        <div className="flex items-center justify-between pt-2">
          <p>
            <span className="font-medium">Vacancies :</span>{" "}
            <span className="text-gray-200">{vacancies}</span>
          </p>

          <button
            onClick={onApply}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-medium px-4 py-1.5 rounded-md shadow-md transition-all duration-200"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
