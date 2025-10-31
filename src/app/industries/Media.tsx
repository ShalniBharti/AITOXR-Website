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
    contentTitle: "Video Streaming Platforms",
    description:
      "Build scalable OTT platforms with adaptive bitrate streaming, content recommendation engines, multi-device support, and subscription management for seamless viewing experiences.",
  },
  {
    contentTitle: "Content Management Systems",
    description:
      "Manage digital assets efficiently with metadata tagging, version control, workflow automation, rights management, and multi-format transcoding for content libraries.",
  },
  {
    contentTitle: "Live Broadcasting Solutions",
    description:
      "Enable live streaming with low-latency delivery, multi-camera switching, real-time chat integration, DVR capabilities, and analytics for audience engagement.",
  },
  {
    contentTitle: "Digital Rights Management",
    description:
      "Protect premium content with robust DRM systems, watermarking, geo-blocking, token-based authentication, and piracy detection for secure distribution.",
  },
  {
    contentTitle: "Audience Analytics Platform",
    description:
      "Gain insights into viewer behavior with watch-time analytics, engagement metrics, content performance, demographic data, and personalized recommendation algorithms.",
  },
  {
    contentTitle: "Social Media Integration",
    description:
      "Amplify content reach with automated social sharing, influencer collaboration tools, user-generated content curation, and cross-platform publishing capabilities.",
  },
];

const Media = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/media.jpg"
        imageAlt="Media & Entertainment Team"
        title="Media & Entertainment"
        description="Our media and entertainment solutions help content creators, broadcasters, and streaming platforms captivate audiences with innovative technology that delivers immersive experiences, optimizes content distribution, and monetizes digital assets effectively in the evolving media landscape."
      />
      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Media;
