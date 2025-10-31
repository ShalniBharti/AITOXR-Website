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
    contentTitle: "Property Listing Platforms",
    description:
      "Create dynamic real estate marketplaces with advanced search filters, virtual tours, 3D walkthroughs, and AI-powered property recommendations for buyers and renters.",
  },
  {
    contentTitle: "CRM for Real Estate Agents",
    description:
      "Manage leads, clients, and properties efficiently with automated follow-ups, pipeline tracking, document management, and integrated communication tools.",
  },
  {
    contentTitle: "Smart Property Management",
    description:
      "Streamline property operations with tenant portals, maintenance requests, rent collection, lease management, and automated reporting for landlords and managers.",
  },
  {
    contentTitle: "Virtual Property Tours",
    description:
      "Offer immersive 360-degree virtual tours, AR visualization of unfurnished spaces, and interactive floor plans that attract remote buyers globally.",
  },
  {
    contentTitle: "Investment Analytics Tools",
    description:
      "Provide data-driven insights on property values, ROI calculations, market trends, rental yields, and investment opportunities for informed decision-making.",
  },
  {
    contentTitle: "Document Management Systems",
    description:
      "Digitize and secure property transactions with e-signatures, contract management, compliance tracking, and centralized document storage for seamless closings.",
  },
];

const Estate = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/estate.jpg"
        imageAlt="Real Estate Team"
        title="Real Estate"
        description="Our real estate solutions revolutionize property management, sales, and investment with cutting-edge technology. We enable agents, developers, and property managers to enhance customer experiences, optimize operations, and make data-driven decisions in the competitive real estate market."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Estate;
