import { HeroSection } from "@/components/hero-section";
import { FeaturedProjects } from "@/components/featured-projects";
import { GithubActivity } from "@/components/github-activity";
import { HowItWorks } from "@/components/how-it-works";
import { ServicesSection } from "@/components/services-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { NewsletterSection } from "@/components/newsletter-section";
import { GridInfo } from "@/components/grid-info";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
        <GithubActivity />
      </section>
      <HowItWorks />
      <GridInfo />
      <ServicesSection />
      {/* <TestimonialsSection /> */}
      <NewsletterSection />
    </>
  );
}

