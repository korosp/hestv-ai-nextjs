import Navbar          from '@/components/layout/Navbar';
import Footer          from '@/components/layout/Footer';
import HeroSection     from '@/components/sections/HeroSection';
import StatsSection    from '@/components/sections/StatsSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import ChatSection     from '@/components/sections/ChatSection';
import HowItWorks      from '@/components/sections/HowItWorks';
import PricingSection  from '@/components/sections/PricingSection';
import Testimonials    from '@/components/sections/Testimonials';
import CTASection      from '@/components/sections/CTASection';

export default function Page() {
  return (
    <main className="relative overflow-x-hidden dark:bg-[#0b0015] bg-[#faf5ff] dark:text-white text-gray-900 transition-colors duration-300">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <ChatSection />
      <HowItWorks />
      <PricingSection />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
