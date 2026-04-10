import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { StatementSection } from "@/components/StatementSection";
import BlogPostsSection from "@/components/BlogPostsSection";
import ProjectsSection from "@/components/ProjectsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StatementSection />
        <BlogPostsSection />
        <ProjectsSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
