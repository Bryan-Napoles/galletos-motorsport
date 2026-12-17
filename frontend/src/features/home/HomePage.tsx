import HeroSection from './components/HeroSection';
import BrandStrip from './components/BrandStrip';
import CategoriesSection from './components/CategoriesSection';
import SocialSection from './components/SocialSection';
import HomeProductsSection from './HomeProductsSection';

import './home.css';
import './home-sections.css';

export default function HomePage() {
  return (
    <div className="home-page">

      <HeroSection />

      <BrandStrip />

      <CategoriesSection />

      <HomeProductsSection />

      <SocialSection />

    </div>
  );
}
