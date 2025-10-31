import React, { useState, useEffect } from "react";
import BlogPostCard from "../components /BlogPostCard";

const BlogPost: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cards = [
    {
      bgImage: "/nvidia.jpg",
      topic: "Do you offer custom software development?",
    },
    {
      bgImage: "/socialMedia.jpg",
      topic: "How social media can improve your business?",
    },
    {
      bgImage: "/intel.jpg",
      topic: "How AI is transforming the tech industry?",
    },
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length);
    }, 4000);

    return () => clearInterval(slideInterval);
  }, [cards.length]);

  return (
    <section className="w-full py-8 lg:py-16 bg-[#F3F3F3] m-auto">
      <div className="w-[82%] mx-auto">
        <h2 className="text-center text-[#1E1E1E] font-bold text-3xl sm:text-3xl md:text-4xl lg:text-5xl mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          Insights
        </h2>

        <div className="mt-10 hidden xl:flex justify-center space-x-[2%] m-auto">
          <BlogPostCard
            bgImage="/nvidia.jpg"
            topic="Do you offer custom software development?"
          />
          <BlogPostCard
            bgImage="/socialMedia.jpg"
            topic="How social media can improve your business?"
          />
          <BlogPostCard
            bgImage="/intel.jpg"
            topic="How AI is transforming the tech industry?"
          />
        </div>

        <div className="flex xl:hidden justify-center">
          <div className="flex-shrink-0" key={currentIndex}>
            <BlogPostCard
              bgImage={cards[currentIndex].bgImage}
              topic={cards[currentIndex].topic}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPost;
