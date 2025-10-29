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

const SaasProducts: React.FC = () => {
  const AboutSectionRef = useRef<HTMLElement>(null);
  const CraftedSolutionsSectionRef = useRef<HTMLElement>(null);
  const ProjectSectionRef = useRef<HTMLElement>(null);
  const WhyChooseUsSectionRef = useRef<HTMLElement>(null);
  const ExpertWorkSectionRef = useRef<HTMLElement>(null);
  const ContactSectionRef = useRef<HTMLElement>(null);

  const heroSectionProps = {
    backgroundImage: "/vr-hero.jpg",
    paragraphText1: "Build. Launch. Scale.",
    heroSectionTextLine1: "SAAS Products",
    paragraphText2:
      "Partner with AiToXr to develop cloud-based software solutions that drive recurring revenue and scale effortlessly.",
    buttonLabel: "Schedule a Call",
    logoTitle: "Companies in which we served",
    onButtonClick: () => alert("Button clicked!"),
  };

  const aboutItems = [
    {
      id: 1,
      title: "What are SAAS Products?",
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

  const paragraphContent = `SAAS (Software as a Service) Products are cloud-based applications delivered over the internet on a subscription basis. Unlike traditional software that requires installation and maintenance, SAAS solutions are hosted, managed, and updated by the provider, offering users instant access from any device with minimal setup.
A key advantage of SAAS products is their scalability and cost-effectiveness. Businesses can start with minimal investment, pay only for what they use, and scale resources as they grow. SAAS eliminates the need for expensive infrastructure, reduces IT overhead, and ensures automatic updates with the latest features and security patches.
In terms of architecture, SAAS products are built using modern cloud-native technologies, microservices architecture, and multi-tenant databases. They leverage cloud platforms like AWS, Azure, or Google Cloud for hosting, incorporate robust API integrations, and implement subscription billing systems with automated provisioning.
With remote work becoming standard, SAAS products provide collaboration tools, real-time data synchronization, and seamless integration with other business applications. The focus is on delivering exceptional user experiences, ensuring high availability, maintaining data security, and providing analytics that help users make informed decisions.
`;

  const solutionItems = [
    {
      imageSrc: "/analysis.svg",
      imageAlt: "analysis",
      heading: "Multi-tenant Architecture",
      description:
        "Building efficient multi-tenant systems with data isolation, tenant-specific customization, and optimized resource allocation for cost-effective scaling.",
    },
    {
      imageSrc: "/monitor.svg",
      imageAlt: "monitor",
      heading: "Subscription Management",
      description:
        "Implementing comprehensive billing systems with recurring payments, tiered pricing, usage-based billing, trial management, and automated invoicing.",
    },
    {
      imageSrc: "/data-modelling.svg",
      imageAlt: "data",
      heading: "API-First Development",
      description:
        "Creating robust RESTful and GraphQL APIs for seamless integrations with third-party services, mobile apps, and custom implementations.",
    },
    {
      imageSrc: "/technology.svg",
      imageAlt: "technology",
      heading: "Cloud Infrastructure",
      description:
        "Leveraging AWS, Azure, or GCP for scalable, reliable infrastructure with auto-scaling, load balancing, and disaster recovery capabilities.",
    },
    {
      imageSrc: "/artificial-intelligence.svg",
      imageAlt: "ai",
      heading: "Security & Compliance",
      description:
        "Implementing enterprise-grade security with encryption, SSO, RBAC, audit logs, and compliance with SOC 2, GDPR, and HIPAA standards.",
    },
  ];

  const whyChooseUsItems = [
    { imageSrc: "/active.svg", label: "Cloud-Native Expertise" },
    { imageSrc: "/ai.png", label: "Scalable Architecture" },
    { imageSrc: "/integration.svg", label: "Rapid Development" },
    { imageSrc: "/idea.svg", label: "Analytics-Driven" },
    { imageSrc: "/ownership.svg", label: "Continuous Delivery" },
  ];

  const chooseUsDescription =
    "AItoXR excels in building enterprise-grade SAAS products that combine scalability, security, and exceptional user experience. Our cloud-native approach ensures your product can handle growth from startup to enterprise scale. With expertise in modern DevOps practices, we deliver continuous improvements while maintaining 99.9% uptime and robust security standards.";

  const projects = [
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Project Management Platform",
      description:
        "Collaborative workspace with real-time updates serving 100K+ active users.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "CRM Solution",
      description:
        "Customer relationship management system with AI-powered lead scoring.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "HR Management System",
      description:
        "Complete HR suite with payroll, attendance, and performance management.",
      type: "project",
    },
    {
      bgImage: "/web.jpg",
      topic: "Analytics Dashboard",
      description:
        "Business intelligence platform processing 1M+ data points daily.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Inventory Management",
      description:
        "Multi-warehouse inventory system with predictive restocking algorithms.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Learning Management System",
      description:
        "Online education platform with interactive courses and progress tracking.",
      type: "project",
    },
    {
      bgImage: "/web.jpg",
      topic: "Booking & Scheduling",
      description:
        "Appointment management system with calendar sync and automated reminders.",
      type: "project",
    },
    {
      bgImage: "/ai-ml-card.jpg",
      topic: "Marketing Automation",
      description:
        "Email campaign manager with segmentation and performance analytics.",
      type: "project",
    },
  ];

  const faqItems = [
    {
      question:
        "How do you ensure high availability and reliability for SAAS applications?",
      answer:
        "We implement redundant infrastructure across multiple availability zones, use load balancers for traffic distribution, set up automated failover systems, and maintain comprehensive monitoring with alerting. Our architecture includes database replication, CDN for static assets, and regular disaster recovery drills. We guarantee 99.9% uptime with detailed SLA agreements.",
    },
    {
      question: "What technologies do you use for SAAS product development?",
      answer:
        "We use modern tech stacks including React/Next.js for frontend, Node.js/Python/Go for backend, PostgreSQL/MongoDB for databases, and Redis for caching. Infrastructure is managed on AWS/Azure/GCP with Docker and Kubernetes for containerization. We implement CI/CD pipelines using GitHub Actions or Jenkins, and use Terraform for infrastructure as code.",
    },
    {
      question:
        "How do you handle data security and privacy compliance in SAAS products?",
      answer:
        "We implement end-to-end encryption, secure authentication with OAuth 2.0 and SSO, role-based access control, and regular security audits. Our solutions comply with GDPR, SOC 2, HIPAA, and other relevant standards. We conduct penetration testing, maintain audit logs, implement data backup strategies, and provide data portability options for users.",
    },
    {
      question:
        "Can you integrate our SAAS product with other platforms and services?",
      answer:
        "Yes, we specialize in building API-first SAAS products with comprehensive integration capabilities. We create RESTful and GraphQL APIs, implement webhooks for real-time notifications, support OAuth for third-party authentication, and build connectors for popular services like Salesforce, Slack, Google Workspace, and payment gateways. We also provide detailed API documentation and SDKs.",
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

export default SaasProducts;
