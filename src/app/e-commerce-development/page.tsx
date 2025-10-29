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

const EcommerceDevelopment: React.FC = () => {
  const AboutSectionRef = useRef<HTMLElement>(null);
  const CraftedSolutionsSectionRef = useRef<HTMLElement>(null);
  const ProjectSectionRef = useRef<HTMLElement>(null);
  const WhyChooseUsSectionRef = useRef<HTMLElement>(null);
  const ExpertWorkSectionRef = useRef<HTMLElement>(null);
  const ContactSectionRef = useRef<HTMLElement>(null);

  const heroSectionProps = {
    backgroundImage: "/data-hero.jpg",
    paragraphText1: "Shop. Sell. Scale.",
    heroSectionTextLine1: "E-commerce Development",
    paragraphText2:
      "Transform your retail vision into a powerful online store with AiToXr's comprehensive e-commerce solutions.",
    buttonLabel: "Schedule a Call",
    logoTitle: "Companies in which we served",
    onButtonClick: () => alert("Button clicked!"),
  };

  const aboutItems = [
    {
      id: 1,
      title: "What is E-commerce Development?",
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

  const paragraphContent = `E-commerce Development involves creating robust online platforms that enable businesses to sell products and services directly to consumers. Modern e-commerce solutions go beyond simple online catalogs, offering seamless shopping experiences, secure payment processing, inventory management, and customer engagement tools.
A key advantage of e-commerce platforms is their ability to reach global markets 24/7 while providing personalized shopping experiences. Advanced e-commerce systems integrate with various payment gateways, shipping providers, CRM systems, and marketing automation tools to create a comprehensive retail ecosystem.
In terms of technology, e-commerce development typically leverages platforms like Shopify, WooCommerce, Magento, or custom-built solutions using React, Node.js, and headless commerce architectures. Modern solutions also incorporate AI for product recommendations, chatbots for customer service, and analytics for data-driven insights.
With mobile commerce growing rapidly, e-commerce development ensures responsive design, fast loading times, secure checkout processes, and seamless integration with social media platforms. The focus is on creating user-friendly interfaces that drive conversions while providing robust backend systems for efficient order management and fulfillment.
`;

  const solutionItems = [
    {
      imageSrc: "/analysis.svg",
      imageAlt: "analysis",
      heading: "Custom E-commerce Platforms",
      description:
        "Building scalable, feature-rich e-commerce platforms from scratch using modern frameworks and technologies tailored to your business needs.",
    },
    {
      imageSrc: "/monitor.svg",
      imageAlt: "monitor",
      heading: "Multi-vendor Marketplace",
      description:
        "Developing comprehensive marketplace solutions with vendor management, commission systems, separate dashboards, and automated workflows.",
    },
    {
      imageSrc: "/data-modelling.svg",
      imageAlt: "data",
      heading: "Payment Gateway Integration",
      description:
        "Seamless integration with multiple payment gateways including Stripe, PayPal, Square, and regional payment providers for secure transactions.",
    },
    {
      imageSrc: "/technology.svg",
      imageAlt: "technology",
      heading: "Mobile Commerce Apps",
      description:
        "Native and cross-platform mobile shopping apps with features like push notifications, in-app payments, and AR product visualization.",
    },
    {
      imageSrc: "/artificial-intelligence.svg",
      imageAlt: "ai",
      heading: "Headless Commerce Solutions",
      description:
        "Implementing headless commerce architectures for omnichannel experiences, separating frontend presentation from backend commerce functionality.",
    },
  ];

  const whyChooseUsItems = [
    { imageSrc: "/active.svg", label: "Conversion Focused" },
    { imageSrc: "/ai.png", label: "Secure & Compliant" },
    { imageSrc: "/integration.svg", label: "Scalable Infrastructure" },
    { imageSrc: "/idea.svg", label: "Omnichannel Ready" },
    { imageSrc: "/ownership.svg", label: "Performance Optimized" },
  ];

  const chooseUsDescription =
    "AItoXR specializes in building high-performance e-commerce solutions that drive sales and enhance customer satisfaction. Our expertise spans custom development, platform integration, and conversion optimization. We ensure your e-commerce platform is secure, scalable, and designed to grow with your business while delivering exceptional shopping experiences across all devices.";

  const projects = [
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Fashion Retail Platform",
      description:
        "Multi-vendor marketplace handling 50K+ daily transactions with AI recommendations.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Electronics Store",
      description:
        "Custom e-commerce platform with advanced filtering and real-time inventory sync.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Subscription Box Service",
      description:
        "Recurring billing platform with personalization engine and member portal.",
      type: "project",
    },
    {
      bgImage: "/web.jpg",
      topic: "B2B Wholesale Platform",
      description:
        "Enterprise e-commerce solution with bulk ordering and custom pricing tiers.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Grocery Delivery App",
      description:
        "Real-time delivery tracking with route optimization and instant checkout.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Digital Products Store",
      description:
        "Automated digital delivery system with license management and DRM protection.",
      type: "project",
    },
    {
      bgImage: "/web.jpg",
      topic: "Handmade Crafts Marketplace",
      description:
        "Artisan marketplace with custom shipping calculators and seller analytics.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Luxury Brand Store",
      description:
        "Premium shopping experience with virtual try-on and concierge services.",
      type: "project",
    },
  ];

  const faqItems = [
    {
      question: "Which e-commerce platform do you recommend for our business?",
      answer:
        "The choice depends on your specific needs. Shopify is great for quick launches and small to medium businesses. WooCommerce offers flexibility for WordPress users. Magento suits enterprise-level operations. For unique requirements, we recommend custom headless commerce solutions using modern frameworks. We analyze your business model, budget, scalability needs, and technical requirements to recommend the best fit.",
    },
    {
      question:
        "How do you ensure security and PCI compliance for payment processing?",
      answer:
        "We implement SSL certificates, tokenization for sensitive data, secure payment gateway integrations, and follow PCI DSS standards. Our solutions include fraud detection mechanisms, secure checkout flows, encrypted data transmission, and regular security audits. We also implement two-factor authentication and comply with regional data protection regulations like GDPR.",
    },
    {
      question:
        "Can you integrate our e-commerce platform with existing inventory and ERP systems?",
      answer:
        "Yes, we specialize in integrating e-commerce platforms with various third-party systems including ERP (SAP, Oracle), inventory management systems, CRM platforms, accounting software (QuickBooks, Xero), shipping providers, and marketing automation tools. We use APIs and webhooks to ensure real-time data synchronization across all systems.",
    },
    {
      question:
        "What features do you implement to improve conversion rates and reduce cart abandonment?",
      answer:
        "We implement guest checkout options, one-click purchasing, abandoned cart recovery emails, progress indicators during checkout, multiple payment options, trust badges, product recommendations, live chat support, mobile-optimized design, fast loading speeds, transparent shipping costs, and exit-intent popups. We also conduct A/B testing to continuously optimize the conversion funnel.",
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

export default EcommerceDevelopment;
