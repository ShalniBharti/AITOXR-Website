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
    contentTitle: "Utilization Revenue Management",
    description:
      "Optimize revenue cycles through AI-driven utilization review that identifies leakages, reduces claim processing TAT, and ensures accurate billing compliance.",
  },
  {
    contentTitle: "Patient Data Analytics",
    description:
      "Transform patient data into actionable insights with advanced analytics platforms that improve care quality, predict outcomes, and enhance operational efficiency.",
  },
  {
    contentTitle: "EHR Integration & Interoperability",
    description:
      "Seamlessly integrate Electronic Health Records across systems, ensuring data consistency, HIPAA compliance, and real-time access to critical patient information.",
  },
  {
    contentTitle: "Telemedicine Solutions",
    description:
      "Enable remote patient care with secure, scalable telehealth platforms featuring appointment scheduling, video consultations, and prescription management.",
  },
  {
    contentTitle: "Medical Imaging AI",
    description:
      "Leverage AI-powered diagnostic tools for radiology and pathology that enhance accuracy, reduce reading time, and support clinical decision-making.",
  },
  {
    contentTitle: "Healthcare Workflow Automation",
    description:
      "Streamline administrative tasks, appointment scheduling, and claims processing through intelligent automation that reduces costs and improves patient satisfaction.",
  },
];

const Healthcare = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/healthcare.jpg"
        imageAlt="Healthcare Team"
        title="Healthcare"
        description="Our healthcare solutions serve organizations worldwide, empowering them to become data-driven, streamline workflows, automate billing, maintain data hygiene, and create omnichannel platforms. We tackle the challenges of managing databases in a rapidly evolving market, with a focus on affordability and effectiveness."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Healthcare;
