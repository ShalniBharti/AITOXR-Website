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
    contentTitle: "Travel Booking Platforms",
    description:
      "Develop comprehensive booking systems for flights, hotels, and packages with real-time availability, dynamic pricing, and multi-currency support for global travelers.",
  },
  {
    contentTitle: "Itinerary Planning Tools",
    description:
      "Create personalized travel itineraries with AI recommendations, interactive maps, activity suggestions, and collaborative planning features for memorable trips.",
  },
  {
    contentTitle: "Hotel Management Systems",
    description:
      "Streamline property operations with reservation management, housekeeping coordination, guest services, revenue optimization, and channel distribution integration.",
  },
  {
    contentTitle: "Travel Mobile Applications",
    description:
      "Build feature-rich travel apps with offline maps, real-time notifications, boarding passes, expense tracking, and local recommendations for on-the-go convenience.",
  },
  {
    contentTitle: "Tour Operator Solutions",
    description:
      "Manage tours efficiently with booking calendars, customer databases, payment processing, guide assignments, and automated confirmation emails.",
  },
  {
    contentTitle: "Travel Analytics & Insights",
    description:
      "Leverage data analytics to understand booking patterns, customer preferences, seasonal trends, and pricing optimization for increased profitability.",
  },
];

const Travel = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/travel.jpg"
        imageAlt="travel Team"
        title="Travel and Tourism"
        description="Our travel and tourism solutions help businesses deliver exceptional experiences with innovative technology that simplifies booking, enhances customer engagement, and optimizes operations. We empower travel companies to adapt to changing traveler expectations in the digital age."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Travel;
