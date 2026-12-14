import { useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { LocationSection } from './components/LocationSection';
import { PriceTable } from './components/PriceTable';
import { SupportAssistant } from './components/SupportAssistant';
import { useLiveHours } from './hooks/useLiveHours';
import { useTheme } from './hooks/useTheme';
import type { CategoryFilter } from './utils/priceFilter';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const liveStatus = useLiveHours();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Todos');

  return (
    <div className="min-h-[100dvh] bg-[#FAF7F2] text-[#1C120E] dark:bg-[#140C09] dark:text-[#F5EFE4] transition-colors duration-200">
      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        liveStatus={liveStatus}
      />

      <main>
        <Hero liveStatus={liveStatus} />
        <Highlights onSelectCategory={setActiveCategory} />
        <PriceTable
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <FaqSection />
        <LocationSection liveStatus={liveStatus} />
      </main>

      <Footer />
      <SupportAssistant liveStatus={liveStatus} />
    </div>
  );
}
