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
    contentTitle: "Learning Management Systems",
    description:
      "Deploy comprehensive LMS platforms with course management, assessment tools, progress tracking, and collaborative features that enhance the learning experience.",
  },
  {
    contentTitle: "AI-Powered Personalized Learning",
    description:
      "Implement adaptive learning technologies that customize content delivery based on student performance, learning styles, and pace for improved outcomes.",
  },
  {
    contentTitle: "Virtual Classroom Solutions",
    description:
      "Enable seamless remote education with interactive video conferencing, digital whiteboards, breakout rooms, and real-time collaboration tools.",
  },
  {
    contentTitle: "Student Information Systems",
    description:
      "Centralize student data management including enrollment, attendance, grades, communication, and reporting for streamlined administrative operations.",
  },
  {
    contentTitle: "Educational Content Platforms",
    description:
      "Create engaging digital content libraries with multimedia resources, interactive lessons, quizzes, and gamification elements that boost student engagement.",
  },
  {
    contentTitle: "Campus Management Solutions",
    description:
      "Integrate facility scheduling, library management, hostel administration, transportation, and fee collection into one unified system for operational efficiency.",
  },
];

const Education = () => {
  return (
    <section className="w-full">
      <Title
        imageSrc="/education.jpg"
        imageAlt="Education Team"
        title="Education"
        description="Our education solutions transform learning institutions with innovative technology that enhances student engagement, streamlines administration, and enables personalized learning. We empower schools, universities, and training centers to thrive in the digital education era."
      />

      <Why items={whyChooseUsItems} />
      <Provide title="What We Provide ?" highlight="Provide" items={items} />
      <Benefit title="Who Get Benefits ?" highlight="Benefits" />
      <Banner />
      <Contact />
    </section>
  );
};

export default Education;
