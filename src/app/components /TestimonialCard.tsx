import type React from "react";
import Image from "next/image";

type TestimonialCardProps = {
  personName: string;
  designation: string;
  location: string;
  rating: number;
  testimonial: string;
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  personName,
  designation,
  location,
  rating,
  testimonial,
}) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < rating; i++) {
      stars.push(
        <Image key={i} src="/star1.svg" alt="star" width={20} height={20} />,
      );
    }
    return stars;
  };

  return (
    <div className="relative bg-white shadow-lg rounded-3xl md:rounded-[40px] p-6 md:p-8 w-full max-w-4xl">
      <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-8">
        {/* Left Section - User Info */}
        <div className="flex-1">
          <div>
            <h3 className="text-[#000] text-left text-xl md:text-[1.875rem] font-bold">
              {personName}
            </h3>
            <p className="text-[#000] text-left text-base md:text-[1.25rem] font-normal">
              {designation}
            </p>
            <div className="flex items-center mt-2">
              <Image
                src="/location.svg"
                alt="Location icon"
                width={18}
                height={18}
                className="mr-2 flex-shrink-0"
              />
              <p className="text-[#E45D25] text-left text-base md:text-[1.25rem] font-normal">
                {location}
              </p>
            </div>
          </div>

          {/* Rating Section */}
          <div className="mt-4 md:mt-6">
            <div className="text-[#000] font-bold text-base md:text-[1.25rem]">
              Rating: ({rating}/5.0)
            </div>
            <div className="flex gap-1 mt-2">{renderStars()}</div>
          </div>
        </div>

        {/* Right Section - Testimonial Text */}
        <div className="flex-1">
          <p className="text-[#000] text-justify text-sm md:text-[1.25rem] font-normal leading-relaxed">
            {testimonial}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
