import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import LogoTicker from '@/components/LogoTicker';
import CompanyOverview from '@/components/CompanyOverview';
import AssetComparison from '@/components/AssetComparison';
import Capabilities from '@/components/Capabilities';
import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <LogoTicker />
      <CompanyOverview />
      <AssetComparison />
      <Capabilities />
      <Testimonials />
    </main>
  );
}

