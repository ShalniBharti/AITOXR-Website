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
    contentTitle: "Mobile Device Management",
    description:
      "Secure and manage enterprise devices with centralized control, app distribution, remote wipe capabilities, compliance enforcement, and usage analytics across all platforms.",
  },
  {
    contentTitle: "Enterprise App Development",
    description:
      "Build custom mobile solutions for field workforce, sales teams, and remote employees with offline capabilities, secure data sync, and seamless integration.",
  },
  {
    contentTitle: "BYOD Security Solutions",
    description:
      "Enable Bring Your Own Device policies with containerization, data encryption, secure access controls, and separation of personal and corporate data.",
  },
  {
    contentTitle: "Mobile Workforce Management",
    description:
      "Optimize field operations with real-time location tracking, task assignment, time tracking, expense management, and communication tools for mobile teams.",
  },
  {
    contentTitle: "Enterprise Collaboration Tools",
    description:
      "Facilitate team productivity with secure messaging, file sharing, video conferencing, project management, and document collaboration on mobile devices.",
  },
  {
    contentTitle: "IoT & Connected Devices",
    description:
      "Integrate IoT ecosystems with mobile apps for asset tracking, equipment monitoring, predictive maintenance, and real-time data visualization for enterprise operations.",
  },
];

const Enterprise = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/enterprise.jpg"
        imageAlt="enterprise Team"
        title="Enterprise Mobility"
        description="Our enterprise mobility solutions empower organizations to embrace mobile-first strategies with secure, scalable platforms that enhance productivity, collaboration, and operational efficiency. We help businesses mobilize their workforce while maintaining enterprise-grade security and control."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Enterprise;
