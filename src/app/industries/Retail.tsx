import Banner from "../products/Banner";
import Contact from "../sections/Contact";
import Benefit from "./Benefits";
import Provide from "./Provide";
import Title from "./Title";
import Why from "./Why";

const whyChooseUsItems = [
  { imageSrc: "/active.svg", label: "Unmatched AI Talent Pool" },
  { imageSrc: "/ai.png", label: "Cutting-Edge In-House AI Lab" },
  { imageSrc: "/integration.svg", label: "Sector-Specific AI Solutions" },
  { imageSrc: "/idea.svg", label: "Rapid Prototyping Capabilities" },
  { imageSrc: "/ownership.svg", label: "Full ownership & Support" },
];

const items = [
  {
    contentTitle: "Omnichannel E-Commerce Platforms",
    description:
      "Build unified shopping experiences across web, mobile, and social channels with seamless cart synchronization, personalized recommendations, and integrated inventory management.",
  },
  {
    contentTitle: "AI-Powered Product Recommendations",
    description:
      "Increase sales with machine learning algorithms that analyze customer behavior, preferences, and purchase history to deliver personalized product suggestions.",
  },
  {
    contentTitle: "Inventory Management Systems",
    description:
      "Optimize stock levels with real-time tracking, automated reordering, demand forecasting, and multi-location warehouse management for reduced costs.",
  },
  {
    contentTitle: "Customer Loyalty Programs",
    description:
      "Boost retention with customizable rewards systems, points tracking, exclusive offers, gamification, and analytics that drive repeat purchases.",
  },
  {
    contentTitle: "Visual Search & AR Try-On",
    description:
      "Enhance product discovery with image-based search, augmented reality fitting rooms, and virtual product visualization that reduce return rates.",
  },
  {
    contentTitle: "Retail Analytics Dashboard",
    description:
      "Gain actionable insights with comprehensive analytics covering sales trends, customer demographics, conversion rates, and marketing campaign performance.",
  },
];

const Retail = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/retail.jpg"
        imageAlt="E-Commerce & Retail Team"
        title="E-Commerce & Retail"
        description="Our e-commerce and retail solutions empower businesses to thrive in the digital marketplace with innovative technology that enhances customer experience, optimizes operations, and drives sales growth. We deliver scalable platforms for omnichannel retail success."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Retail;
