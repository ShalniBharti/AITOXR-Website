"use client";

import Contact from "../sections/Contact";
import Banner from "./Banner";
import HeroSection from "./HeroSection";
import ProductCard from "./ProductCard";

const Products: React.FC = () => {
  const heroSectionProps = {
    backgroundImage: "/products-hero-image.jpg",
    heroSectionTextLine1: "OUR",
    heroSectionTextLine3: "PRODUCTS",
    paragraphText2:
      "We create the best product which this growing industry needs. Look our product and find the best for your business",
    text: "We customize products for your company. Let’s connect to know what you need and create a better product for your company.",
    buttonLabel: "Schedule a Call",
    logoTitle: "Our experts have been working alongside in-house teams",
    onButtonClick: () => alert("Button clicked!"),
  };

  const productCardProps1 = {
    imageSrc: "/insighthread.svg",
    title: "AltoInsights",
    description:
      "Empower your investment decisions with AI-driven analytics and insights designed for smarter trading.",
    bulletPoints: [
      "AI Stock Analysis",
      "Real-time Market Insights",
      "Automated Reports",
      "Portfolio Optimization",
      "Stock Dashboard",
      "AI-based Investment Suggestions",
    ],
    buttonLabel: "View Product",
    onButtonClick: () => console.log("Button clicked"),
    imageOnRight: false,
  };

  const productCardProps2 = {
    imageSrc: "/insighthread.svg",
    title: "InsightThread",
    description:
      "An AI-driven platform for team collaboration, knowledge sharing, and productivity enhancement.",
    bulletPoints: [
      "AI Knowledge Graph",
      "Smart Summaries",
      "Topic Clustering",
      "Collaborative Threads",
      "Insight Dashboard",
      "Context-Aware Recommendations",
    ],
    buttonLabel: "View Product",
    onButtonClick: () => console.log("Button clicked"),
    imageOnRight: true,
    backgroundColor: "#F3F3F3",
  };

  const productCardProps3 = {
    imageSrc: "/urcompanion.png",
    title: "UrCompanion",
    description:
      "AI-powered support, expert guidance, peer connections, and wellness courses — all in one app for your mental health journey.",
    bulletPoints: [
      "24/7 AI Companion that truly understands you",
      "Stream of UpliftFeed",
      "Wellness Courses & Workshops",
      "Peer-to-Peer Counselling",
      "Expert Counselling Support",
      "Gamified Immersive AR Therapies",
    ],
    buttonLabel: "View Product",
    onButtonClick: () => console.log("Button clicked"),
    imageOnRight: false,
  };

  return (
    <>
      <HeroSection {...heroSectionProps} />
      <ProductCard {...productCardProps1} />
      <ProductCard {...productCardProps2} />
      <ProductCard {...productCardProps3} />
      <Banner />
      <Contact />
    </>
  );
};

export default Products;
