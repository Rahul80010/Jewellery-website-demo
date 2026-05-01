import { Hero } from './components/Hero';
import { FeaturedCollections } from './components/FeaturedCollections';
import { BestSellers } from './components/BestSellers';
import { AboutBrand } from './components/AboutBrand';
import { Reviews } from './components/Reviews';
import { WhyChooseUs } from './components/WhyChooseUs';
import { InstagramFeed } from './components/InstagramFeed';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <FeaturedCollections />
      <BestSellers />
      <AboutBrand />
      <Reviews />
      <WhyChooseUs />
      <InstagramFeed />
      <Footer />
    </div>
  );
}