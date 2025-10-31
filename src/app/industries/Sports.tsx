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
    contentTitle: "Performance Analytics Platform",
    description:
      "Track athlete performance metrics in real-time with AI-powered analytics that identify patterns, predict injuries, and optimize training regimens for peak performance.",
  },
  {
    contentTitle: "Fitness App Development",
    description:
      "Build engaging fitness applications with personalized workout plans, progress tracking, nutrition guidance, and social features that keep users motivated.",
  },
  {
    contentTitle: "Sports Venue Management",
    description:
      "Streamline facility operations with integrated booking systems, equipment tracking, membership management, and automated scheduling for optimal resource utilization.",
  },
  {
    contentTitle: "Fan Engagement Solutions",
    description:
      "Create immersive fan experiences through mobile apps, AR/VR features, live streaming, interactive content, and gamification that build loyal communities.",
  },
  {
    contentTitle: "Wearable Technology Integration",
    description:
      "Connect with fitness trackers and smartwatches to collect biometric data, monitor health metrics, and provide actionable insights for improved wellness.",
  },
  {
    contentTitle: "Sports E-Commerce Platforms",
    description:
      "Develop robust online stores for sports equipment and apparel with inventory management, payment processing, and personalized product recommendations.",
  },
];

const Sports = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/sports.jpg"
        imageAlt="Sports and Fitness"
        title="Sports and Fitness"
        description="Our sports and fitness solutions empower athletes, trainers, and facilities to optimize performance, engage fans, and streamline operations. We deliver cutting-edge technology for performance tracking, training management, and community building in the dynamic sports industry."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Sports;
