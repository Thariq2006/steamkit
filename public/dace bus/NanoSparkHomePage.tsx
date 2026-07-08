import HeroSection from "@/components/sections/HeroSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import ProductsSection from "@/components/sections/ProductsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import LearningHubSection from "@/components/sections/LearningHubSection";
import WhyNanoSparkSection from "@/components/sections/WhyNanoSparkSection";
import CommunitySection from "@/components/sections/CommunitySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function NanoSparkHomePage() {
  return (
    <div className="bg-black-deep">
      <HeroSection />
      <CategoriesSection />
      <ProductsSection />
      <ProjectsSection />
      <LearningHubSection />
      <WhyNanoSparkSection />
      <CommunitySection />
      <TestimonialsSection />
    </div>
  );
}
