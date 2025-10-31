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
    contentTitle: "Online Ordering & Delivery",
    description:
      "Launch food delivery platforms with menu management, real-time order tracking, payment integration, driver dispatch, and customer feedback systems for seamless experiences.",
  },
  {
    contentTitle: "Restaurant Management Software",
    description:
      "Streamline restaurant operations with POS systems, table reservations, inventory control, staff scheduling, kitchen display systems, and sales analytics.",
  },
  {
    contentTitle: "Recipe & Menu Planning",
    description:
      "Optimize menus with cost analysis, nutritional information, seasonal ingredient suggestions, recipe scaling, and allergen tracking for informed menu decisions.",
  },
  {
    contentTitle: "Cloud Kitchen Solutions",
    description:
      "Manage multiple virtual brands with unified ordering, kitchen workflow optimization, multi-channel delivery integration, and brand-specific menu customization.",
  },
  {
    contentTitle: "Customer Loyalty Programs",
    description:
      "Build customer retention with points-based rewards, exclusive offers, birthday promotions, referral programs, and personalized marketing campaigns.",
  },
  {
    contentTitle: "Food Safety & Compliance",
    description:
      "Ensure food safety standards with temperature monitoring, expiry tracking, health inspection checklists, staff training modules, and automated compliance reporting.",
  },
];

const Food = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/food.jpg"
        imageAlt="food Team"
        title="Food and Restaurants"
        description="Our food and restaurant solutions help culinary businesses thrive with technology that enhances customer experience, optimizes kitchen operations, and drives online ordering growth. We deliver comprehensive platforms for restaurants, cloud kitchens, and food delivery services."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Food;
