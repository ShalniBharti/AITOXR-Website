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
    contentTitle: "Digital Banking Solutions",
    description:
      "Build secure, scalable mobile and web banking platforms with account management, fund transfers, bill payments, and investment tracking for modern customers.",
  },
  {
    contentTitle: "Fraud Detection & Prevention",
    description:
      "Deploy AI-driven fraud detection systems that analyze transaction patterns in real-time, identify anomalies, and prevent unauthorized access with advanced security.",
  },
  {
    contentTitle: "Payment Gateway Integration",
    description:
      "Integrate secure payment processing with multi-currency support, PCI compliance, tokenization, and seamless checkout experiences across all channels.",
  },
  {
    contentTitle: "Wealth Management Platforms",
    description:
      "Provide comprehensive portfolio management tools with investment analytics, robo-advisory, risk assessment, and personalized financial planning capabilities.",
  },
  {
    contentTitle: "Loan Processing Automation",
    description:
      "Streamline loan origination with automated credit scoring, document verification, approval workflows, and regulatory compliance for faster processing.",
  },
  {
    contentTitle: "Regulatory Compliance Solutions",
    description:
      "Ensure adherence to financial regulations with automated KYC/AML processes, audit trails, reporting systems, and real-time compliance monitoring.",
  },
];

const Finance = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/finance.jpg"
        imageAlt="Finance and Banking Team"
        title="Finance and Banking"
        description="Our finance and banking solutions help financial institutions accelerate digital transformation with secure, compliant, and customer-centric technology. We deliver innovative platforms for payment processing, risk management, and personalized banking experiences."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Finance;
