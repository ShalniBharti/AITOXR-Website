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
    contentTitle: "Fleet Management Systems",
    description:
      "Monitor and manage vehicle fleets with GPS tracking, fuel consumption analytics, maintenance scheduling, driver behavior monitoring, and route optimization for cost efficiency.",
  },
  {
    contentTitle: "Warehouse Management Solutions",
    description:
      "Optimize warehouse operations with inventory tracking, automated picking systems, barcode scanning, space utilization analytics, and integrated shipping coordination.",
  },
  {
    contentTitle: "Last-Mile Delivery Optimization",
    description:
      "Enhance delivery efficiency with AI-powered route planning, real-time traffic updates, proof of delivery, and customer communication for improved satisfaction.",
  },
  {
    contentTitle: "Shipment Tracking Platforms",
    description:
      "Provide end-to-end visibility with real-time shipment tracking, automated status updates, predictive delivery times, and multi-carrier integration.",
  },
  {
    contentTitle: "Supply Chain Analytics",
    description:
      "Gain insights into supply chain performance with demand forecasting, bottleneck identification, carrier performance metrics, and cost analysis dashboards.",
  },
  {
    contentTitle: "Transportation Marketplace",
    description:
      "Connect shippers with carriers through digital freight platforms featuring automated bidding, load matching, documentation management, and payment processing.",
  },
];

const Transport = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/transport.jpg"
        imageAlt="transport Team"
        title="Transport & Logistics"
        description="Our transport and logistics solutions optimize supply chain operations with advanced technology that improves visibility, reduces costs, and enhances delivery performance. We help logistics companies navigate complex operations with intelligent automation and real-time insights."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Transport;
