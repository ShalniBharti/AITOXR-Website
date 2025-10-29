"use client";

import React, { useRef } from "react";
import HeroSection from "../components /HeroSection";
import AboutSection from "../components /AboutSection";
import Industry from "../sections/Industry";
import FaqSection from "../sections/FaqSection";
import Testimonials from "../sections/Testimonials";
import Awards from "../sections/Awards";
import Contact from "../sections/Contact";
import BlogPost from "../sections/BlogPost";
import SolutionsSection from "../components /SolutionsSection";
import WhyChooseUs from "../components /WhyChooseUs";
import ProjectSection from "../components /ProjectSection";
import ExpertWork from "../components /ExpertWork";

const DigitalMarketing: React.FC = () => {
  const AboutSectionRef = useRef<HTMLElement>(null);
  const CraftedSolutionsSectionRef = useRef<HTMLElement>(null);
  const ProjectSectionRef = useRef<HTMLElement>(null);
  const WhyChooseUsSectionRef = useRef<HTMLElement>(null);
  const ExpertWorkSectionRef = useRef<HTMLElement>(null);
  const ContactSectionRef = useRef<HTMLElement>(null);

  const heroSectionProps = {
    backgroundImage: "/app-hero.jpg",
    paragraphText1: "Engage. Convert. Grow.",
    heroSectionTextLine1: "Digital Marketing",
    paragraphText2:
      "Partner with AiToXr to amplify your brand's digital presence and drive measurable results.",
    buttonLabel: "Schedule a Call",
    logoTitle: "Companies in which we served",
    onButtonClick: () => alert("Button clicked!"),
  };

  const aboutItems = [
    {
      id: 1,
      title: "What is Digital Marketing?",
      content: "Details about our history",
    },
    {
      id: 2,
      title: "Our Expertly Crafted Solutions",
      content: "Details about our mission",
    },
    {
      id: 3,
      title: "Projects our team done",
      content: "Details about our vision",
    },
    { id: 4, title: "Why chose AItoXR?", content: "Details about our team" },
    {
      id: 5,
      title: "Companies we work for",
      content: "Details about our team",
    },
    { id: 6, title: "Schedule a call", content: "Details about our team" },
  ];

  const handleSectionChange = (id: number) => {
    if (id === 2 && CraftedSolutionsSectionRef.current) {
      CraftedSolutionsSectionRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (id === 3 && ProjectSectionRef.current) {
      ProjectSectionRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (id === 4 && WhyChooseUsSectionRef.current) {
      WhyChooseUsSectionRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (id === 5 && ExpertWorkSectionRef.current) {
      ExpertWorkSectionRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (id === 1 && AboutSectionRef.current) {
      AboutSectionRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (id === 6 && ContactSectionRef.current) {
      ContactSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const paragraphContent = `Digital Marketing encompasses all marketing efforts that use electronic devices or the internet to connect with current and prospective customers. It includes various channels such as search engines, social media, email, websites, and mobile apps to promote brands and engage audiences.
A key advantage of digital marketing is its ability to reach a global audience while targeting specific demographics with precision. Digital marketing campaigns are measurable, allowing businesses to track ROI and optimize strategies in real-time based on data-driven insights.
In terms of strategy, digital marketing typically involves Search Engine Optimization (SEO), Pay-Per-Click advertising (PPC), content marketing, social media marketing, email campaigns, and influencer partnerships. Each channel serves a unique purpose in the customer journey, from awareness to conversion.
With consumer behavior increasingly shifting online, digital marketing ensures that companies can build brand awareness, generate leads, nurture customer relationships, and drive sales through targeted, personalized, and engaging digital experiences.
`;

  const solutionItems = [
    {
      imageSrc: "/analysis.svg",
      imageAlt: "analysis",
      heading: "Search Engine Optimization (SEO)",
      description:
        "Comprehensive SEO strategies including on-page optimization, technical SEO, link building, and local SEO to improve organic search rankings.",
    },
    {
      imageSrc: "/monitor.svg",
      imageAlt: "monitor",
      heading: "Pay-Per-Click Advertising (PPC)",
      description:
        "Strategic PPC campaigns on Google Ads, Bing Ads, and social media platforms with advanced targeting, A/B testing, and conversion optimization.",
    },
    {
      imageSrc: "/data-modelling.svg",
      imageAlt: "data",
      heading: "Social Media Marketing",
      description:
        "Comprehensive social media management across platforms including content creation, community engagement, paid advertising, and influencer partnerships.",
    },
    {
      imageSrc: "/technology.svg",
      imageAlt: "technology",
      heading: "Content Marketing",
      description:
        "Strategic content creation including blog posts, videos, infographics, and whitepapers designed to attract, engage, and convert your target audience.",
    },
    {
      imageSrc: "/artificial-intelligence.svg",
      imageAlt: "ai",
      heading: "Email Marketing & Automation",
      description:
        "Personalized email campaigns with advanced segmentation, automated workflows, and performance tracking to nurture leads and drive conversions.",
    },
  ];

  const whyChooseUsItems = [
    { imageSrc: "/active.svg", label: "Data-Driven Approach" },
    { imageSrc: "/ai.png", label: "Multi-Channel Expertise" },
    { imageSrc: "/integration.svg", label: "ROI-Focused Strategies" },
    { imageSrc: "/idea.svg", label: "Creative Excellence" },
    { imageSrc: "/ownership.svg", label: "Transparent Reporting" },
  ];

  const chooseUsDescription =
    "AItoXR delivers results-driven digital marketing solutions backed by data analytics and creative excellence. Our multi-channel approach ensures maximum reach and engagement across all digital touchpoints. With transparent reporting and continuous optimization, we help businesses achieve measurable growth and sustainable competitive advantage in the digital landscape.";

  const projects = [
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "E-commerce SEO Campaign",
      description:
        "Increased organic traffic by 250% and revenue by 180% in 6 months.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Social Media Strategy",
      description:
        "Built engaged community of 500K+ followers with 15% engagement rate.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "PPC Campaign Optimization",
      description:
        "Reduced cost per acquisition by 60% while doubling conversion rates.",
      type: "project",
    },
    {
      bgImage: "/web.jpg",
      topic: "Content Marketing Program",
      description:
        "Generated 10K+ qualified leads through strategic content distribution.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Email Marketing Automation",
      description:
        "Achieved 45% open rate and 12% click-through rate with automated sequences.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Brand Awareness Campaign",
      description:
        "Increased brand mentions by 400% and website traffic by 300%.",
      type: "project",
    },
    {
      bgImage: "/web.jpg",
      topic: "Influencer Marketing",
      description:
        "Generated $500K in sales through strategic influencer partnerships.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Conversion Rate Optimization",
      description:
        "Improved website conversion rate from 1.2% to 4.8% through data-driven testing.",
      type: "project",
    },
  ];

  const faqItems = [
    {
      question:
        "How do you measure the success of digital marketing campaigns?",
      answer:
        "We track comprehensive KPIs including traffic, engagement rates, conversion rates, cost per acquisition, ROI, and customer lifetime value. Our analytics dashboard provides real-time insights into campaign performance, allowing for continuous optimization and data-driven decision making.",
    },
    {
      question:
        "What digital marketing channels do you recommend for B2B vs B2C businesses?",
      answer:
        "For B2B, we focus on LinkedIn advertising, content marketing, email nurturing, and SEO. For B2C, we emphasize social media marketing (Instagram, Facebook, TikTok), influencer partnerships, paid search, and retargeting campaigns. However, each strategy is customized based on your specific audience and business goals.",
    },
    {
      question:
        "How long does it take to see results from digital marketing efforts?",
      answer:
        "PPC and social media ads can show results within days to weeks. SEO typically takes 3-6 months for significant organic ranking improvements. Content marketing and email campaigns show progressive results over 2-4 months. We provide monthly reports tracking progress and adjusting strategies for optimal performance.",
    },
    {
      question:
        "Do you provide ongoing optimization and support after campaign launch?",
      answer:
        "Yes, digital marketing requires continuous monitoring and optimization. We provide ongoing A/B testing, performance analysis, content updates, bid adjustments, and strategic refinements. Our team conducts monthly strategy reviews and provides detailed reporting with actionable recommendations for improvement.",
    },
  ];

  return (
    <>
      <HeroSection {...heroSectionProps} />
      <AboutSection
        listItems={aboutItems}
        paragraphText={paragraphContent}
        backgroundColor="#FFFFFF"
        onSectionChange={handleSectionChange}
        ref={AboutSectionRef}
      />

      <SolutionsSection
        sectionTitle="Our Expertly Crafted Solutions"
        highlightedTitlePart="Solutions"
        items={solutionItems}
        sectionStyle={{ paddingLeft: "15%", paddingRight: "15%" }}
        ref={CraftedSolutionsSectionRef}
      />

      <ProjectSection
        title="Projects our team done"
        highlightedTitlePart="done"
        projects={projects}
        ref={ProjectSectionRef}
      />

      <WhyChooseUs
        title="Why choose AItoXR?"
        highlightedTitlePart="choose"
        description={chooseUsDescription}
        items={whyChooseUsItems}
        ref={WhyChooseUsSectionRef}
      />

      <ExpertWork ref={ExpertWorkSectionRef} />

      <Industry />

      <Testimonials />

      <FaqSection faqItems={faqItems} />

      <Awards />

      <Contact ref={ContactSectionRef} />

      <BlogPost />
    </>
  );
};

export default DigitalMarketing;
